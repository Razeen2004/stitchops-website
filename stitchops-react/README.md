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

## Deploy on EasyPanel

The Dockerfile builds the Vite app with Node and serves only the generated site through Nginx. SPA routing, asset caching and a `/healthz` endpoint are included.

1. Create an **App** service and connect your Git repository or upload the source.
2. For the full repository, leave **Build Path** at the repository root (`.`). The root Dockerfile builds `stitchops-react` automatically. Deploying just the app folder also works with its own Dockerfile.
3. Select the **Dockerfile** builder with file path `Dockerfile` (relative to Build Path).
4. Add your domain with target/container port **80** and deploy. No custom start command or persistent volume is required.

Build and run locally from this folder:

```sh
docker build -t stitchops-website .
docker run --rm -p 8080:80 stitchops-website
```

Visit `http://localhost:8080`, `/about`, `/contact` and `/healthz` to check the container. HTTPS is handled by EasyPanel's domain proxy.

The quote form remains a demo until a real submission backend is connected.
