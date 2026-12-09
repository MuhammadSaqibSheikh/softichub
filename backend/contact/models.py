from django.db import models

from .choices import BUDGET_CHOICES, SERVICE_CHOICES


class ContactSubmission(models.Model):
    """A stored copy of every valid inquiry.

    Saving the inquiry *before* attempting to email it means a message is never
    lost when SMTP is down or not yet configured.
    """

    class EmailStatus(models.TextChoices):
        PENDING = "pending", "Pending"
        SENT = "sent", "Sent"
        FAILED = "failed", "Failed"

    name = models.CharField(max_length=100)
    email = models.EmailField(max_length=254)
    company = models.CharField(max_length=120, blank=True)
    service = models.CharField(max_length=60, choices=SERVICE_CHOICES)
    budget = models.CharField(max_length=20, choices=BUDGET_CHOICES, blank=True)
    message = models.TextField(max_length=5000)

    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.CharField(max_length=300, blank=True)

    email_status = models.CharField(
        max_length=10, choices=EmailStatus.choices, default=EmailStatus.PENDING
    )
    email_error = models.CharField(max_length=300, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.name} <{self.email}> — {self.get_service_display()}"
