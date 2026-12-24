from django.urls import path
from . import views

urlpatterns = [
    path("brands/", views.BrandListView.as_view(), name="brand-list"),
    path("episodes/", views.EpisodeListView.as_view(), name="episode-list"),
    path("orders/", views.CustomOrderCreateView.as_view(), name="order-create"),
    path("stories/submit/", views.StorySubmissionCreateView.as_view(), name="story-submit"),
    path("waitlist/", views.AppWaitlistCreateView.as_view(), name="waitlist-create"),
    path("payments/paddle/webhook/", views.paddle_webhook, name="paddle-webhook"),
    path("payments/payfast/ipn/", views.payfast_ipn, name="payfast-ipn"),
]
