"""Email notification service for incoming inquiries."""
import logging
import smtplib
from typing import Final

from django.conf import settings
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils import timezone

from .choices import BUDGET_LABELS, SERVICE_LABELS
from .exceptions import EmailDeliveryError, EmailNotConfiguredError
from .models import ContactSubmission

logger = logging.getLogger("contact")

_SMTP_BACKEND: Final = "django.core.mail.backends.smtp.EmailBackend"


def is_email_configured() -> bool:
    """True only when a notification could really be delivered.

    * The SMTP backend needs a host, a sender and (if a user is set) a password.
    * Console / file / in-memory backends are *explicit opt-ins* meant for local
      testing, so they count as configured when chosen on purpose.
    """
    if not settings.CONTACT_RECEIVER_EMAIL:
        return False

    if settings.EMAIL_BACKEND == _SMTP_BACKEND:
        if not settings.EMAIL_HOST or not settings.DEFAULT_FROM_EMAIL:
            return False
        if settings.EMAIL_HOST_USER and not settings.EMAIL_HOST_PASSWORD:
            return False
        return True

    return True


def _build_context(submission: ContactSubmission) -> dict:
    return {
        "submission": submission,
        "service_label": SERVICE_LABELS.get(submission.service, submission.service),
        "budget_label": BUDGET_LABELS.get(submission.budget, "Not specified"),
        "submitted_at": timezone.now().strftime("%d %b %Y, %H:%M UTC"),
    }


def send_inquiry_email(submission: ContactSubmission) -> None:
    """Email the full inquiry to ``CONTACT_RECEIVER_EMAIL``.

    The visitor's address is set as ``Reply-To`` so hitting *Reply* writes back to
    them. Raises :class:`EmailNotConfiguredError` or :class:`EmailDeliveryError`.
    """
    if not is_email_configured():
        raise EmailNotConfiguredError("Email settings are not configured.")

    context = _build_context(submission)
    subject = f"New inquiry from {submission.name} — {context['service_label']}"

    text_body = render_to_string("contact/email/inquiry.txt", context)
    html_body = render_to_string("contact/email/inquiry.html", context)

    message = EmailMultiAlternatives(
        subject=f"[SofticHub] {subject}",
        body=text_body,
        from_email=settings.DEFAULT_FROM_EMAIL or None,
        to=[settings.CONTACT_RECEIVER_EMAIL],
        reply_to=[submission.email],
    )
    message.attach_alternative(html_body, "text/html")

    try:
        message.send(fail_silently=False)
    except (smtplib.SMTPException, OSError, TimeoutError) as exc:
        logger.error("Could not send inquiry %s: %s", submission.pk, exc)
        raise EmailDeliveryError(str(exc)) from exc
