from django.conf import settings
from rest_framework import serializers

from .choices import BUDGET_CHOICES, SERVICE_CHOICES
from .sanitizers import clean_multi_line, clean_single_line, count_links


class ContactSerializer(serializers.Serializer):
    """Server-side validation for the contact form (never trust the browser)."""

    name = serializers.CharField(min_length=2, max_length=100, trim_whitespace=True)
    email = serializers.EmailField(max_length=254)
    company = serializers.CharField(
        max_length=120, required=False, allow_blank=True, default=""
    )
    service = serializers.ChoiceField(choices=SERVICE_CHOICES)
    budget = serializers.ChoiceField(
        choices=BUDGET_CHOICES, required=False, allow_blank=True, default=""
    )
    message = serializers.CharField(min_length=10, max_length=5000)

    # Honeypot: hidden from humans in the UI, bots tend to fill it in.
    website = serializers.CharField(required=False, allow_blank=True, default="")

    def validate_name(self, value: str) -> str:
        value = clean_single_line(value)
        if len(value) < 2:
            raise serializers.ValidationError("Please enter your full name.")
        return value

    def validate_email(self, value: str) -> str:
        return clean_single_line(value).lower()

    def validate_company(self, value: str) -> str:
        return clean_single_line(value)

    def validate_message(self, value: str) -> str:
        value = clean_multi_line(value)
        if len(value) < 10:
            raise serializers.ValidationError(
                "Please tell us a little more about your project (at least 10 characters)."
            )
        if count_links(value) > settings.CONTACT_MAX_LINKS:
            raise serializers.ValidationError(
                f"Please include no more than {settings.CONTACT_MAX_LINKS} links in your message."
            )
        return value
