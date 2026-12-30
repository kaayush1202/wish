from django.db import models

class MusicTrack(models.Model):
    title = models.CharField(max_length=200)
    audio_file = models.FileField(upload_to="music/")
    is_active = models.BooleanField(default=True, help_text="Only active tracks appear on the website.")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "title"]
        verbose_name = "Music track"
        verbose_name_plural = "Music tracks"

    def __str__(self):
        return self.title
