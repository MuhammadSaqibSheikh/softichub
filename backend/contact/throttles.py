from rest_framework.throttling import AnonRateThrottle


class ContactBurstThrottle(AnonRateThrottle):
    """Stops rapid-fire submissions from one client."""

    scope = "contact_burst"


class ContactHourlyThrottle(AnonRateThrottle):
    """Caps total submissions per client per hour."""

    scope = "contact_hourly"
