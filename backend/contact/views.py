import logging

from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .exceptions import EmailDeliveryError, EmailNotConfiguredError
from .models import ContactSubmission
from .serializers import ContactSerializer
from .services import send_inquiry_email
from .throttles import ContactBurstThrottle, ContactHourlyThrottle

logger = logging.getLogger("contact")

SUCCESS_MESSAGE = "Thank you! Your message has been sent. We'll get back to you soon."


def _client_ip(request) -> str | None:
    # DRF resolves the IP using NUM_PROXIES when X-Forwarded-For is trusted.
    ident = ContactBurstThrottle().get_ident(request)
    return ident if ident and ident != "None" else None


class ContactView(APIView):
    """POST /api/contact/ — validate, store and email an inquiry."""

    throttle_classes = [ContactBurstThrottle, ContactHourlyThrottle]

    def post(self, request):
        serializer = ContactSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(
                {
                    "success": False,
                    "code": "validation_error",
                    "message": "Please check the highlighted fields and try again.",
                    "errors": serializer.errors,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        data = serializer.validated_data

        # Honeypot: pretend everything worked, but do nothing.
        if data.get("website"):
            logger.info("Honeypot triggered; submission discarded.")
            return Response(
                {"success": True, "message": SUCCESS_MESSAGE},
                status=status.HTTP_201_CREATED,
            )

        submission = ContactSubmission.objects.create(
            name=data["name"],
            email=data["email"],
            company=data["company"],
            service=data["service"],
            budget=data["budget"],
            message=data["message"],
            ip_address=_client_ip(request),
            user_agent=request.META.get("HTTP_USER_AGENT", "")[:300],
        )

        try:
            send_inquiry_email(submission)
        except EmailNotConfiguredError:
            submission.email_status = ContactSubmission.EmailStatus.FAILED
            submission.email_error = "Email service is not configured."
            submission.save(update_fields=["email_status", "email_error"])
            logger.warning(
                "Inquiry %s saved but NOT emailed: SMTP is not configured.", submission.pk
            )
            return Response(
                {
                    "success": False,
                    "code": "email_not_configured",
                    "message": (
                        "Our messaging service isn't available right now. "
                        "Please email us directly instead."
                    ),
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )
        except EmailDeliveryError as exc:
            submission.email_status = ContactSubmission.EmailStatus.FAILED
            submission.email_error = str(exc)[:300]
            submission.save(update_fields=["email_status", "email_error"])
            return Response(
                {
                    "success": False,
                    "code": "email_delivery_failed",
                    "message": (
                        "We couldn't deliver your message just now. "
                        "Please try again in a few minutes or email us directly."
                    ),
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        submission.email_status = ContactSubmission.EmailStatus.SENT
        submission.save(update_fields=["email_status"])
        return Response(
            {"success": True, "message": SUCCESS_MESSAGE}, status=status.HTTP_201_CREATED
        )


class HealthView(APIView):
    """GET /api/health/ — lightweight liveness probe."""

    throttle_classes: list = []

    def get(self, request):
        return Response({"status": "ok"})
