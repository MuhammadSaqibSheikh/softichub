"""Allowed values for the dropdown fields.

Keep the ``value`` strings in sync with ``frontend/src/config/contact.ts``.
"""

SERVICE_CHOICES = [
    ("ai-saas-product-development", "AI SaaS Product Development"),
    ("ai-automation", "AI Automation"),
    ("ai-agents-solutions", "AI Agents & Solutions"),
    ("custom-software-development", "Custom Software Development"),
    ("web-application-development", "Web Application Development"),
    ("business-process-automation", "Business Process Automation"),
    ("digital-product-development", "Digital Product Development"),
    ("other", "Other / Not sure yet"),
]

BUDGET_CHOICES = [
    ("under-5k", "Under $5,000"),
    ("5k-15k", "$5,000 – $15,000"),
    ("15k-50k", "$15,000 – $50,000"),
    ("50k-plus", "$50,000+"),
    ("not-sure", "Not sure yet"),
]

SERVICE_LABELS = dict(SERVICE_CHOICES)
BUDGET_LABELS = dict(BUDGET_CHOICES)
