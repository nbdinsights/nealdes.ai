import time
from collections import defaultdict
from backend.settings import settings


# In-memory rate limiter: { ip_address: [timestamp, ...] }
_submissions: dict[str, list[float]] = defaultdict(list)


def check_rate_limit(ip: str) -> tuple[bool, int]:
    """
    Returns (allowed: bool, retry_after_seconds: int).
    Enforces settings.contact_rate_limit_per_hour submissions per IP per hour.
    """
    now = time.time()
    window = 3600  # 1 hour in seconds
    limit = settings.contact_rate_limit_per_hour

    # Purge timestamps older than the window
    _submissions[ip] = [t for t in _submissions[ip] if now - t < window]

    if len(_submissions[ip]) >= limit:
        oldest = min(_submissions[ip])
        retry_after = int(window - (now - oldest)) + 1
        return False, retry_after

    _submissions[ip].append(now)
    return True, 0
