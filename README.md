# Stark-Inspired Portfolio Layout

This is a static HTML/CSS/JS prototype for a personal portfolio inspired by Tony Stark's Mark 85 HUD and Stark Industries UI.

Files added:
- `index.html` — main layout and content
- `css/styles.css` — visual styles, glassmorphism, animations
- `js/main.js` — boot-up sequence and micro-interactions

Quick start:

1. Open `index.html` in a browser.
2. For local development, serve with a simple HTTP server, e.g.:

```powershell
# from repository folder
python -m http.server 8000
# then open http://localhost:8000
```

Next steps:
- Replace schematic placeholders with real diagrams or interactive canvases.
- Add project detail pages and asset images.
- Hook the Uplink form to an API endpoint for messages.

Uplink configuration:
- By default the Uplink uses `localStorage` to store transmissions and display them in the terminal log.
- To send messages to a server, open `js/main.js` and set `UPLINK_ENDPOINT` to your POST endpoint URL.

Accessibility notes:
- Modal supports `Escape` to close and clicking outside to dismiss.

Add-ons included:
- Particle background effect (`canvas#particle-canvas`) for a subtle holographic field.
- Cursor glow that follows the mouse for a holographic pointer feel.
- Waveform animation under the Uplink log for transmission feedback.
- Resume download button in the topbar that downloads a placeholder resume file.
- GitHub links on all mission reports pointing to your GitHub profile.
- Social footer with GitHub and LinkedIn links.



