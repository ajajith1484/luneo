# Luneo Studio website (React)

A React rebuild of https://luneo.framer.website/, made with Vite, React Router, Motion and Lenis.

## Run it

    npm install
    npm run dev       # http://localhost:5201
    npm run build     # production files in dist/
    npm run preview   # serve dist/ on the same port

## Where things are

- `src/pages/`: one file per page type
- `src/components/`: navigation, footer, shared sections and animation helpers
- `src/data/`: projects, services, articles and legal text (JSON), plus `site.js` for contact details, team, FAQs and testimonials
- `src/styles.css`: all styling; colours and sizes are variables at the top
- `public/images/`, `public/videos/`: local copies of the media

## Before publishing

- The contact form and the footer email sign-up are not connected. They say so and send nothing.
- Luneo is a Framer template by Arbi Khan. Check that you have the right to use its design, photos, video and text.
- Host it with a fallback to `index.html` so that direct links such as `/studio` work.
