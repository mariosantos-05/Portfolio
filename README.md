# Mario Desktop — Interactive Portfolio

Personal desktop-style portfolio of **Mario Augusto Vieira dos Santos** (Computer Engineering @ University of Brasília — UnB).

**Live site:** https://mariodesktop.vercel.app/

## Features

- **Hand-drawn Day & Night Themes:** Toggle between the sunlit sky and starry night themes using the Sun/Moon control (powered by `next-themes`).
- **Draggable Desktop Windows:** Open, stack, focus, drag, and close `About`, `Work`, `Contact`, and `Gallery` pop-up windows with `Escape` keyboard support.
- **Responsive Layout:** Adapts from a multi-window desktop experience to full-height mobile modal windows on smaller screens.
- **Projects Showcase:** Curated flagship projects (with live demos and tech tags) alongside a searchable live GitHub repositories view with offline/rate-limit fallback.
- **Digital Illustration Gallery:** Optimized WebP artworks with a keyboard-navigable (`←` / `→` / `Esc`) full-screen lightbox.

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router) + [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [`@dnd-kit/core`](https://dndkit.com/) for window dragging
- [`next-themes`](https://github.com/pacocoursey/next-themes) for light/dark theme management

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Scripts

- `npm run dev` — Start development server
- `npm run build` — Build production bundle
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run format` — Format code with Prettier
