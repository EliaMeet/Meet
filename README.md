# Elia Meet — first version

A static landing page for free GitHub Pages hosting with public Jitsi Meet rooms.

## Publish on GitHub Pages
1. Create a GitHub repository (for example `elia-meet`).
2. Upload **all three files**: `index.html`, `style.css`, and `app.js` (plus this README if you like).
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose `main` and `/ (root)`, then Save.
6. Wait for the Pages deployment and open the URL GitHub provides.

## How it works
- Create Meeting generates a room name and opens the meeting.
- Join Meeting accepts a room name or a Jitsi meeting link.
- Invite link is the GitHub Pages URL with `#room=room-name`.
- Meeting audio/video is provided by the public `meet.jit.si` service inside an iframe.

## Important limitations
- This is a static website. GitHub Pages does not run a backend/server.
- Jitsi public service usage, availability, rate limits, moderation and policies may change; this is not your own meeting infrastructure.
- Rooms are not guaranteed private merely because the room name is hard to guess. Avoid sensitive conversations and use a long, unique room name.
- For larger meetings, stable calls, or production usage, a dedicated Jitsi deployment or a managed provider may be required.
