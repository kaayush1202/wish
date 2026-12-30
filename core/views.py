from django.conf import settings
from django.shortcuts import render
from django.templatetags.static import static
from .models import MusicTrack

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
VIDEO_EXTENSIONS = {".mp4", ".webm", ".ogg"}

def new_year(request):
    photo_dir = settings.BASE_DIR / "static" / "photos"
    photos = [
        static(f"photos/{path.name}")
        for path in sorted(photo_dir.iterdir())
        if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS
    ]
    video_dir = settings.BASE_DIR / "static" / "videos"
    video_path = next((p for p in sorted(video_dir.iterdir()) if p.is_file() and p.suffix.lower() in VIDEO_EXTENSIONS), None)
    video = static(f"videos/{video_path.name}") if video_path else ""
    music_tracks = [
        {"title": track.title, "url": track.audio_file.url}
        for track in MusicTrack.objects.filter(is_active=True) if track.audio_file
    ]
    return render(request, "new_year.html", {"photos": photos, "video": video, "music_tracks": music_tracks})
