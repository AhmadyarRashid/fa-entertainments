from rest_framework import generics, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import AppWaitlist, BrandChannel, CustomOrder, Episode, StorySubmission
from .serializers import (
    AppWaitlistSerializer,
    BrandChannelSerializer,
    CustomOrderSerializer,
    EpisodeSerializer,
    StorySubmissionSerializer,
)


class BrandListView(generics.ListAPIView):
    queryset = BrandChannel.objects.all()
    serializer_class = BrandChannelSerializer


class EpisodeListView(generics.ListAPIView):
    serializer_class = EpisodeSerializer

    def get_queryset(self):
        qs = Episode.objects.select_related("brand").all()
        brand_slug = self.request.query_params.get("brand")
        if brand_slug:
            qs = qs.filter(brand__slug=brand_slug)
        return qs


class CustomOrderCreateView(generics.CreateAPIView):
    queryset = CustomOrder.objects.all()
    serializer_class = CustomOrderSerializer


class StorySubmissionCreateView(generics.CreateAPIView):
    queryset = StorySubmission.objects.all()
    serializer_class = StorySubmissionSerializer


class AppWaitlistCreateView(generics.CreateAPIView):
    queryset = AppWaitlist.objects.all()
    serializer_class = AppWaitlistSerializer


@api_view(["POST"])
def paddle_webhook(request):
    """
    Receives Paddle Merchant-of-Record webhooks for global USD/EUR/GBP payments.
    Verify Paddle-Signature header before marking orders paid in production.
    """
    return Response({"received": True, "gateway": "paddle"}, status=status.HTTP_200_OK)


@api_view(["POST"])
def payfast_ipn(request):
    """
    Receives PayFast Pakistan IPN callbacks for local PKR / JazzCash / Easypaisa / Raast payments.
    """
    return Response({"received": True, "gateway": "payfast"}, status=status.HTTP_200_OK)
