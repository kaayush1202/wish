from django.db import migrations, models

class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [migrations.CreateModel(
        name="MusicTrack",
        fields=[
            ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
            ("title", models.CharField(max_length=200)),
            ("audio_file", models.FileField(upload_to="music/")),
            ("is_active", models.BooleanField(default=True, help_text="Only active tracks appear on the website.")),
            ("order", models.PositiveIntegerField(default=0)),
        ],
        options={"ordering":["order","title"],"verbose_name":"Music track","verbose_name_plural":"Music tracks"},
    )]
