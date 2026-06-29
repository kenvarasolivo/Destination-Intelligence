# Destination Intelligence

A personalized travel destination recommendation engine. Enter your travel preferences and get an instantly ranked list of the world's best destinations matched to your style.

---

## Features

- **Live scoring** — destinations re-rank in real time as you move sliders
- **Travel personas** — choose from five archetypes (Thrill Seeker, Culture Buff, Off-Grid, City Explorer, Luxury) that shift scoring weights automatically
- **Fine-tune controls** — independent sliders for adventure level, cultural weight, crowd tolerance, and climate preference
- **Multi-filter system** — narrow results by destination type (City, Island, Mountain, Coastal, Safari, Desert) and geographic region
- **23 curated destinations** — a hand-picked dataset spanning Asia, Europe, the Americas, Africa, and beyond
- **Featured card** — the top-ranked destination is highlighted with key stats and a full hero image

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | JavaScript (ES Modules) |
| UI | Vanilla JS — direct DOM rendering (no framework) |
| Build & Dev server | Vite 8 |
| Styling | CSS3, Google Fonts (Barlow, Playfair Display) |
| Linting | ESLint 10 |

No backend, no API keys, no environment variables — fully client-side.

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# 1. Install dependencies — REQUIRED before the first run.
#    Skipping this is the usual cause of "vite is not recognized" / npm run dev failing.
npm install

# 2. Start the dev server with HMR
npm run dev
```

Then open the URL Vite prints in the terminal — usually [http://localhost:5173](http://localhost:5173).

> **Note:** If port 5173 is already in use, Vite automatically falls back to the next free port (5174, 5175, …) and prints the actual address. Use the URL shown in your terminal, not a hardcoded one.

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build optimised production bundle to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint across the project |

## How the Scoring Works

Each destination receives a match score between 10 and 99. The `score()` function in [app.js](app.js) computes a weighted difference between the user's slider values and the destination's properties:

- **Adventure**, **culture**, **solitude**, and **climate** attributes are compared against user preferences
- The active **travel persona** applies multipliers to specific attributes (e.g. *Thrill Seeker* amplifies the adventure delta)
- **Budget** is factored in as a soft signal — lower-cost destinations get a slight boost when cost-sensitivity is high
- The final score is clamped and normalised to the 10–99 range to keep the display readable

The result is a ranked list that updates without any network round-trip.

## Project Structure

```
Destination-Intelligence/
├── index.html          # App entry point
├── app.js              # All application logic, data, and scoring
├── styles.css          # All styles and animations
├── vite.config.js      # Vite configuration
├── eslint.config.js    # ESLint configuration
└── public/
    ├── favicon.svg
    └── icons.svg
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "add my feature"`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a pull request

## License

MIT
