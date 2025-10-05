# Smart Resume Analyzer - Frontend (React + Vite + Tailwind)

## Scripts

Run these from the `frontend` directory:

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Dev Notes
- API requests to `/process` are proxied to `http://localhost:5000` in dev.
- Ensure the Flask backend runs on port 5000.
- Components:
  - `src/components/Hero.jsx` — form, headline, hero visuals
  - `src/components/ParserPanels.jsx` — parsed resume and ATS score panels

## Folder Structure
```
frontend/
  ├─ index.html
  ├─ vite.config.js
  ├─ tailwind.config.js
  ├─ postcss.config.js
  └─ src/
      ├─ main.jsx
      ├─ App.jsx
      ├─ routes.jsx
      ├─ components/
      │   ├─ Hero.jsx
      │   ├─ ParserPanels.jsx
      │   └─ index.js
      └─ styles/
          └─ index.css
```

