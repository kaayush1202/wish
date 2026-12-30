document.addEventListener("DOMContentLoaded", () => {
  const layer = document.querySelector(".stars");
  if (layer) {
    for (let i = 0; i < 22; i++) {
      const star = document.createElement("span");
      star.textContent = "✦";
      Object.assign(star.style, {position:"absolute",left:`${Math.random()*100}%`,top:`${Math.random()*100}%`,fontSize:`${7+Math.random()*8}px`,color:"#fff",opacity:`${0.25+Math.random()*0.45}`,animation:`starBlink ${2+Math.random()*3}s ease-in-out infinite alternate`});
      layer.appendChild(star);
    }
    const style = document.createElement("style");
    style.textContent = "@keyframes starBlink{from{opacity:.18;transform:scale(.7)}to{opacity:.85;transform:scale(1.25)}}";
    document.head.appendChild(style);
  }

  const video = document.getElementById("memory-video"), audio = document.getElementById("site-audio");
  const playlist = document.getElementById("music-playlist"), nowPlaying = document.getElementById("music-now");
  const playButton = document.getElementById("music-play"), prevButton = document.getElementById("music-prev"), nextButton = document.getElementById("music-next");
  const data = document.getElementById("admin-music-data");
  if (!audio || !playlist || !nowPlaying || !playButton || !prevButton || !nextButton) return;

  let tracks = [];
  try { tracks = JSON.parse(data?.textContent || "[]"); } catch (_) {}
  let current = tracks.length ? 0 : -1, resumeAfterVideo = false;

  function render() {
    playlist.innerHTML = "";
    tracks.forEach((track, i) => {
      const li = document.createElement("li");
      li.textContent = track.title;
      li.classList.toggle("active", i === current);
      li.tabIndex = 0; li.setAttribute("role", "button");
      const choose = () => load(i, true);
      li.addEventListener("click", choose);
      li.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(); } });
      playlist.appendChild(li);
    });
    [playButton, prevButton, nextButton].forEach(b => b.disabled = !tracks.length);
  }
  function load(i, shouldPlay) {
    if (!tracks.length) return;
    current = (i + tracks.length) % tracks.length;
    audio.src = tracks[current].url;
    nowPlaying.textContent = tracks[current].title;
    render();
    if (shouldPlay && (!video || video.paused)) audio.play().catch(() => { nowPlaying.textContent += " · tap play to start"; });
  }
  if (tracks.length) load(0, false);
  else nowPlaying.textContent = "No soundtrack has been added by the admin yet";

  playButton.addEventListener("click", () => {
    if (!tracks.length || (video && !video.paused)) return;
    if (audio.paused) { if (!audio.src) load(0, false); audio.play().catch(() => {}); }
    else audio.pause();
  });
  prevButton.addEventListener("click", () => load(current - 1, true));
  nextButton.addEventListener("click", () => load(current + 1, true));
  audio.addEventListener("ended", () => load(current + 1, true));
  audio.addEventListener("play", () => { playButton.textContent = "Ⅱ"; });
  audio.addEventListener("pause", () => { playButton.textContent = "▶"; });

  if (video) {
    video.addEventListener("play", () => {
      resumeAfterVideo = !audio.paused && !!audio.src;
      audio.pause();
    });
    const resume = () => { if (resumeAfterVideo && !video.ended) audio.play().catch(() => {}); };
    video.addEventListener("pause", resume);
    video.addEventListener("ended", () => { if (resumeAfterVideo) audio.play().catch(() => {}); resumeAfterVideo = false; });
  }
  render();
});
