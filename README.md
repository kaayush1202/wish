# Happy New Year 2027 — Pyaari Sakhi

A Django website built from the photos and one video in the supplied `magical_world (2).zip`.

## What's included
- One scrolling New Year greeting page personalized for "Pyaari Sakhi ❤️".
- The supplied photos are displayed in a responsive photo wall.
- Exactly one supplied video is included, with click-to-play controls.
- No music/audio player, no proposal/confession flow, and no extra videos.
- Django project files and a small requirements file.

## Run on Windows
Open PowerShell in the folder containing `manage.py`:

```powershell
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py check
python manage.py runserver
```

Open http://127.0.0.1:8000/

## Assets
- `static/photos/` — supplied images from both photo folders in the uploaded archive.
- `static/videos/sakhi-new-year-memory.mp4` — one selected vertical clip from the uploaded archive.

The site uses the supplied photos/video locally. Google Fonts are optional; fallback fonts are defined.


## Admin music management
1. Run `python manage.py migrate`.
2. Create an admin login: `python manage.py createsuperuser`.
3. Start the server and open `http://127.0.0.1:8000/admin/`.
4. Sign in and open **Music tracks**. Add a title and audio file. Keep **Is active** checked to publish it.
5. Set **Order** to arrange the playlist.

Music is managed centrally and shown to every visitor. Browsers prevent sound autoplay before a visitor interacts with a page, so the visitor must tap the music play button once. Starting the video pauses the background music; pausing or finishing the video resumes music if it was playing beforehand.
