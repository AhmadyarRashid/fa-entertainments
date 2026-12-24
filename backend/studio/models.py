from django.db import models


class BrandChannel(models.Model):
    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=120)
    tagline = models.CharField(max_length=220)
    instagram_url = models.URLField(blank=True)
    youtube_url = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Episode(models.Model):
    brand = models.ForeignKey(
        BrandChannel, on_delete=models.CASCADE, related_name="episodes"
    )
    title = models.CharField(max_length=180)
    series_name = models.CharField(max_length=140, blank=True)
    duration_seconds = models.PositiveIntegerField(default=60)
    video_stream_url = models.URLField(blank=True)
    thumbnail_url = models.URLField(blank=True)
    summary = models.TextField(blank=True)
    moral_takeaway = models.CharField(max_length=280, blank=True)
    is_premium = models.BooleanField(default=False)
    is_kid_safe = models.BooleanField(default=True)
    published_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-published_at"]

    def __str__(self):
        return f"{self.brand.name} — {self.title}"


class CustomOrder(models.Model):
    CURRENCY_CHOICES = [("USD", "USD"), ("PKR", "PKR")]
    GATEWAY_CHOICES = [
        ("paddle", "Paddle (Global Cards / Payoneer / SWIFT)"),
        ("payfast", "PayFast Pakistan (PKR / JazzCash / Easypaisa / Raast)"),
        ("safepay", "Safepay Pakistan"),
        ("manual", "Manual Invoice"),
    ]
    STATUS_CHOICES = [
        ("new", "New Brief"),
        ("quoted", "Invoice Sent"),
        ("paid", "Paid"),
        ("in_production", "In Production"),
        ("delivered", "Delivered"),
    ]

    client_name = models.CharField(max_length=140)
    client_email = models.EmailField()
    whatsapp = models.CharField(max_length=40, blank=True)
    package_name = models.CharField(max_length=180)
    order_type = models.CharField(max_length=40, default="custom_video")
    currency = models.CharField(max_length=3, choices=CURRENCY_CHOICES, default="USD")
    payment_gateway = models.CharField(
        max_length=20, choices=GATEWAY_CHOICES, default="paddle"
    )
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="new")
    brief = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.client_name} — {self.package_name} ({self.status})"


class StorySubmission(models.Model):
    author_name = models.CharField(max_length=120, default="Anonymous")
    author_email = models.EmailField(blank=True)
    title = models.CharField(max_length=180)
    story_body = models.TextField()
    votes = models.PositiveIntegerField(default=0)
    selected_for_production = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class AppWaitlist(models.Model):
    APP_CHOICES = [
        ("miniworld-kids", "MiniWorld Kids"),
        ("hearts-daily", "Hearts Daily"),
        ("story-creator", "Fablora StoryMaker"),
    ]

    email = models.EmailField()
    app_slug = models.CharField(max_length=40, choices=APP_CHOICES)
    platform = models.CharField(max_length=30, default="ios_and_android")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("email", "app_slug")

    def __str__(self):
        return f"{self.email} -> {self.app_slug}"
