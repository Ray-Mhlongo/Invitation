# A Little Date for Mpho

A personalised, responsive virtual date invitation built from the AlwaysBeMine React and Vite template. It keeps the original animated introduction and familiar visual style while replacing the pressure-based interactions with a friendly invitation.

## Run locally

```sh
npm ci
npm run dev
```

Create a production build with `npm run build`.

## Music

The player loads `public/date-song.mp3`, loops it, and starts playback after a visitor chooses play or accepts the invitation. Browsers may block playback until a visitor interacts with the page.

## GitHub Pages

Vite is configured with `/Invitation/` as its base path. The workflow in `.github/workflows/pages.yml` builds and deploys the site when a commit reaches `main`. Enable GitHub Pages with GitHub Actions as the build and deployment source in the repository settings.
