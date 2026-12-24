from django.contrib import admin
from .models import AppWaitlist, BrandChannel, CustomOrder, Episode, StorySubmission

admin.site.register(BrandChannel)
admin.site.register(Episode)
admin.site.register(CustomOrder)
admin.site.register(StorySubmission)
admin.site.register(AppWaitlist)
