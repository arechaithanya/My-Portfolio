# Chaithanya Are — Portfolio

A high-end scrollytelling portfolio built with Next.js 14, Framer Motion, and HTML5 Canvas.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Canvas**: HTML5 Canvas (image sequence rendering)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add your image sequence

Place your WebP frames in the `/public/sequence/` folder.

Files must be named:
```
frame_00_delay-0.067s.webp
frame_01_delay-0.067s.webp
...
frame_88_delay-0.067s.webp
```

(89 frames total, 00–88)

> **Tip**: Use FFmpeg or a GIF-to-WebP tool to extract frames from a video/GIF.

### 3. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Customizing

- **Your info** lives in each component file under `/components/`
- **Colors** are in `app/globals.css` — change `--accent` for a different color theme
- **Frame count** — change `TOTAL_FRAMES` in `components/ScrollyCanvas.tsx`
- **Overlay text** — edit the `Overlay` function inside `ScrollyCanvas.tsx`

## Getting image frames from a video

```bash
# Extract frames from a video at ~15fps
ffmpeg -i your-video.mp4 -vf fps=15 -vcodec libwebp public/sequence/frame_%02d_delay-0.067s.webp

# Or from a GIF
ffmpeg -i animation.gif public/sequence/frame_%02d_delay-0.067s.webp
```

## Build

```bash
npm run build
npm start
```

## Deploy

Push to GitHub and deploy on **Vercel** (zero config):
1. Connect repo on vercel.com
2. Deploy — done ✓
