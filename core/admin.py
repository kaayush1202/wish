from django.contrib import admin
from .models import MusicTrack

@admin.register(MusicTrack)
class MusicTrackAdmin(admin.ModelAdmin):
    list_display = ("title", "is_active", "order")
    list_editable = ("is_active", "order")
    search_fields = ("title",)
    ordering = ("order", "title")
