"""Input sanitisation helpers.

The API only ever stores/e-mails *plain text*. Anything that looks like markup is
stripped, control characters are removed and header-injection vectors (newlines
in single-line fields) are neutralised.
"""
import re
import unicodedata

from django.utils.html import strip_tags

_CONTROL_CHARS = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")
_WHITESPACE = re.compile(r"[ \t\r\n\f\v]+")
_URL = re.compile(r"(?:https?://|www\.)\S+", re.IGNORECASE)


def clean_single_line(value: str) -> str:
    """Plain text, one line, collapsed whitespace."""
    value = unicodedata.normalize("NFKC", value or "")
    value = strip_tags(value)
    value = _CONTROL_CHARS.sub("", value)
    return _WHITESPACE.sub(" ", value).strip()


def clean_multi_line(value: str) -> str:
    """Plain text that keeps paragraph breaks but nothing else exotic."""
    value = unicodedata.normalize("NFKC", value or "")
    value = strip_tags(value)
    value = _CONTROL_CHARS.sub("", value).replace("\r\n", "\n").replace("\r", "\n")
    lines = [re.sub(r"[ \t]+", " ", line).strip() for line in value.split("\n")]
    value = "\n".join(lines)
    return re.sub(r"\n{3,}", "\n\n", value).strip()


def count_links(value: str) -> int:
    return len(_URL.findall(value or ""))
