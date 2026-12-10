# App context (maintained by Kai)

**Purpose:** Simple static "Hello, World!" landing page.
**Data sources:** None — no Storage access, no queries.
**Key decisions:** Deliberately minimal: one static `public/index.html` (inline CSS) served by a dependency-free Node `server.js` on port 3000; no npm packages, no build step (the full React/Vite template was too heavy for the tiny app size). basic-auth.
**Iterate safely:** `server.js` answers Keboola's `POST /` check; `public/index.html` carries an inline script that tells the Keboola preview the page rendered — keep both. Startup configs in `keboola-config/` (dev and prod) both run `node server.js`.
