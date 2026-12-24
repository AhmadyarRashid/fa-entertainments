from rest_framework import serializers
from .models import AppWaitlist, BrandChannel, CustomOrder, Episode, StorySubmission


class BrandChannelSerializer(serializers.ModelSerializer):
    class Meta:
        model = BrandChannel
        fields = "__all__"


class EpisodeSerializer(serializers.ModelSerializer):
    brand_name = serializers.CharField(source="brand.name", read_only=True)

    class Meta:
        model = Episode
        fields = "__all__"


class CustomOrderSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomOrder
        fields = "__all__"


class StorySubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = StorySubmission
        fields = "__all__"


class AppWaitlistSerializer(serializers.ModelSerializer):
    class Meta:
        model = AppWaitlist
        fields = "__all__"
