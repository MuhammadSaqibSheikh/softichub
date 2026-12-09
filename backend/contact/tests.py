import smtplib
from unittest import mock

from django.core import mail
from django.core.cache import cache
from django.test import override_settings
from rest_framework.test import APITestCase

from .models import ContactSubmission

URL = "/api/contact/"

VALID = {
    "name": "Ada Lovelace",
    "email": "ada@example.com",
    "company": "Analytical Engines Ltd",
    "service": "ai-automation",
    "budget": "5k-15k",
    "message": "We would like to automate our invoice processing with AI.",
    "website": "",
}

LOCMEM = {
    "EMAIL_BACKEND": "django.core.mail.backends.locmem.EmailBackend",
    "CONTACT_RECEIVER_EMAIL": "inbox@softichub.test",
    "DEFAULT_FROM_EMAIL": "SofticHub <no-reply@softichub.test>",
}


class ContactApiTests(APITestCase):
    def setUp(self):
        cache.clear()  # reset throttle counters between tests

    # ---- happy path -------------------------------------------------------
    @override_settings(**LOCMEM)
    def test_valid_submission_sends_email_with_reply_to(self):
        res = self.client.post(URL, VALID, format="json")
        self.assertEqual(res.status_code, 201)
        self.assertTrue(res.json()["success"])

        self.assertEqual(len(mail.outbox), 1)
        email = mail.outbox[0]
        self.assertEqual(email.to, ["inbox@softichub.test"])
        self.assertEqual(email.reply_to, ["ada@example.com"])
        for needle in ("Ada Lovelace", "ada@example.com", "Analytical Engines Ltd",
                       "AI Automation", "$5,000 – $15,000", "invoice processing"):
            self.assertIn(needle, email.body)
        self.assertEqual(email.alternatives[0].mimetype, "text/html")

        saved = ContactSubmission.objects.get()
        self.assertEqual(saved.email_status, "sent")

    @override_settings(**LOCMEM)
    def test_optional_fields_can_be_omitted(self):
        payload = {k: VALID[k] for k in ("name", "email", "service", "message")}
        res = self.client.post(URL, payload, format="json")
        self.assertEqual(res.status_code, 201)

    # ---- validation -------------------------------------------------------
    @override_settings(**LOCMEM)
    def test_missing_required_fields_returns_field_errors(self):
        res = self.client.post(URL, {}, format="json")
        self.assertEqual(res.status_code, 400)
        body = res.json()
        self.assertFalse(body["success"])
        self.assertEqual(body["code"], "validation_error")
        for field in ("name", "email", "service", "message"):
            self.assertIn(field, body["errors"])
        self.assertEqual(len(mail.outbox), 0)

    @override_settings(**LOCMEM)
    def test_invalid_email_and_service_rejected(self):
        res = self.client.post(
            URL, {**VALID, "email": "not-an-email", "service": "hacking"}, format="json"
        )
        self.assertEqual(res.status_code, 400)
        errors = res.json()["errors"]
        self.assertIn("email", errors)
        self.assertIn("service", errors)

    @override_settings(**LOCMEM)
    def test_html_is_stripped_and_header_injection_neutralised(self):
        payload = {
            **VALID,
            "name": "<script>alert(1)</script>Eve\r\nBcc: victim@example.com",
            "message": "Hello <b>team</b>, we need an AI agent for support.",
        }
        res = self.client.post(URL, payload, format="json")
        self.assertEqual(res.status_code, 201)
        saved = ContactSubmission.objects.get()
        self.assertNotIn("<", saved.name)
        self.assertNotIn("\n", saved.name)
        self.assertNotIn("<b>", saved.message)
        self.assertNotIn("\n", mail.outbox[0].subject)

    @override_settings(**LOCMEM)
    def test_too_many_links_rejected(self):
        spam = " ".join(f"http://spam{i}.example" for i in range(6)) + " buy now please"
        res = self.client.post(URL, {**VALID, "message": spam}, format="json")
        self.assertEqual(res.status_code, 400)
        self.assertIn("message", res.json()["errors"])

    # ---- spam protection --------------------------------------------------
    @override_settings(**LOCMEM)
    def test_honeypot_is_silently_discarded(self):
        res = self.client.post(URL, {**VALID, "website": "http://bot.example"}, format="json")
        self.assertEqual(res.status_code, 201)
        self.assertEqual(ContactSubmission.objects.count(), 0)
        self.assertEqual(len(mail.outbox), 0)

    @override_settings(**LOCMEM)
    def test_rate_limit_returns_429_json(self):
        statuses = [self.client.post(URL, VALID, format="json").status_code for _ in range(4)]
        self.assertEqual(statuses[:3], [201, 201, 201])
        self.assertEqual(statuses[3], 429)
        body = self.client.post(URL, VALID, format="json").json()
        self.assertEqual(body["code"], "rate_limited")
        self.assertFalse(body["success"])

    # ---- email failure handling ------------------------------------------
    @override_settings(
        EMAIL_BACKEND="django.core.mail.backends.smtp.EmailBackend",
        EMAIL_HOST="",
        EMAIL_HOST_USER="",
        EMAIL_HOST_PASSWORD="",
        DEFAULT_FROM_EMAIL="",
        CONTACT_RECEIVER_EMAIL="",
    )
    def test_unconfigured_smtp_is_reported_honestly(self):
        res = self.client.post(URL, VALID, format="json")
        self.assertEqual(res.status_code, 503)
        body = res.json()
        self.assertFalse(body["success"])
        self.assertEqual(body["code"], "email_not_configured")
        saved = ContactSubmission.objects.get()  # inquiry is not lost
        self.assertEqual(saved.email_status, "failed")

    @override_settings(**LOCMEM)
    def test_smtp_failure_is_handled_gracefully(self):
        with mock.patch(
            "contact.services.EmailMultiAlternatives.send",
            side_effect=smtplib.SMTPAuthenticationError(535, b"bad credentials"),
        ):
            res = self.client.post(URL, VALID, format="json")
        self.assertEqual(res.status_code, 503)
        self.assertEqual(res.json()["code"], "email_delivery_failed")
        self.assertNotIn("535", res.content.decode())  # no internals leaked
        self.assertEqual(ContactSubmission.objects.get().email_status, "failed")

    # ---- transport --------------------------------------------------------
    def test_cors_preflight_allows_configured_origin_only(self):
        ok = self.client.options(
            URL,
            HTTP_ORIGIN="http://localhost:3000",
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
            HTTP_ACCESS_CONTROL_REQUEST_HEADERS="content-type",
        )
        self.assertEqual(ok["Access-Control-Allow-Origin"], "http://localhost:3000")
        bad = self.client.options(
            URL,
            HTTP_ORIGIN="http://evil.example",
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
        )
        self.assertNotIn("Access-Control-Allow-Origin", bad)

    def test_get_not_allowed_and_health_ok(self):
        self.assertEqual(self.client.get(URL).status_code, 405)
        self.assertEqual(self.client.get("/api/health/").json(), {"status": "ok"})
