from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import exception_handler


class EmailNotConfiguredError(Exception):
    """SMTP settings are missing, so no notification can be delivered."""


class EmailDeliveryError(Exception):
    """The SMTP server rejected or failed to deliver the notification."""


def api_exception_handler(exc, context):
    """Keep every error response in the same ``{success, message, code}`` shape."""
    response = exception_handler(exc, context)
    if response is None:
        return None

    if response.status_code == status.HTTP_429_TOO_MANY_REQUESTS:
        wait = getattr(exc, "wait", None)
        payload = {
            "success": False,
            "code": "rate_limited",
            "message": "You're sending messages too quickly. Please wait a moment and try again.",
        }
        if wait:
            payload["retry_after"] = int(wait) + 1
        return Response(payload, status=response.status_code, headers=response.headers)

    detail = response.data.get("detail") if isinstance(response.data, dict) else None
    return Response(
        {
            "success": False,
            "code": "request_error",
            "message": str(detail) if detail else "The request could not be processed.",
        },
        status=response.status_code,
        headers=response.headers,
    )
