# StitchOps (React)

React + Vite + React Router version of the three design mockups (Home, About, Contact).

```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

- Edit shared website copy and service options in `src/data/site.js`. Add verified email, phone and address there when available; the contact page shows service highlights until then.
- The quote form calls `src/lib/submitQuote.js`, which currently only simulates sending. Wire it to your backend / Formspree / EmailJS.
- Scroll animations: `src/components/Reveal.jsx` (fade-up) and `src/components/ScrollFill.jsx` (big statement text that fills as you scroll). Both respect `prefers-reduced-motion`.
- If you deploy to a static host, add an SPA fallback so `/about` and `/contact` serve `index.html`.
