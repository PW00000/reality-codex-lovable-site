# Reality Codex Lovable Site (Local Build)

Polished, conversion-focused dark landing page scaffold for **The Reality Codex**, inspired by the long-form school/sales style layout.

## 1) Lovable API docs + API key location (concise)

### Docs URL
- Main Lovable API docs: **https://docs.lovable.dev/integrations/lovable-api**
- Build with URL technical guide: **https://docs.lovable.dev/integrations/build-with-url**

### Where to find/create keys in Lovable
- For external service keys (Stripe, Perplexity, ElevenLabs, etc.):
  - **Settings → Connectors → Shared connectors → [service] → Add connection**
  - or project **Cloud tab → Secrets** for secret values used in backend functions.
- Lovable Cloud docs indicate some platform keys (including a Lovable platform key) are auto-managed/internal in Cloud secrets, not typically manual user-generated API keys.
- Build with URL API itself is URL-parameter driven and does not require a separate user API key in the docs above.

## 2) Project location

`/Users/gerritdeagent/.openclaw/workspace/projects/reality-codex-lovable-site`

## 3) What was built

A Vite + React landing page with:
- Hero/VSL section
- Curriculum/modules overview
- Who it’s for / not for
- Outcomes/transformation cards
- FAQ accordion
- CTA section(s)
- Google Drive asset placeholders/blocks and embed stub

Brand/style goals implemented:
- Premium dark aesthetic
- Mystical/esoteric cues (typography, glow gradients) without gimmicks
- Clean conversion-first structure
- Mobile responsive layout

## 4) Source content used

Content and structure were adapted from workspace Reality Codex markdown assets, especially:
- `projects/reality-codex/landing-page-copy.md`
- `projects/reality-codex/course-outline.md`
- `projects/reality-codex/vsl-script.md`
- Google Drive refs found in workspace docs (`STATUS-REPORT.md`, `START-HERE.md`, `SOP-heygen-video-production.md`)

## 5) Run locally

```bash
cd /Users/gerritdeagent/.openclaw/workspace/projects/reality-codex-lovable-site
npm install
npm run dev
```

Open: `http://localhost:5173`

Build production bundle:

```bash
npm run build
npm run preview
```

## 6) Key files

- `index.html`
- `src/main.jsx`
- `src/App.jsx`
- `src/styles.css`
- `vite.config.js`
- `package.json`

## 7) Next steps to publish

### Option A — Deploy this code directly
- Push to GitHub and deploy with Vercel/Netlify.
- Replace placeholders with real checkout links + legal links + real video embeds.

### Option B — Recreate in Lovable (manual import/rebuild)
Use this project as the visual/content blueprint:
1. In Lovable, start new project and paste section-by-section copy.
2. Recreate sections/components in same order (Hero → Curriculum → Who For → Outcomes → FAQ → CTA).
3. Add Drive/video embeds using iframe blocks.
4. Put third-party secrets in **Cloud tab → Secrets** or **Settings → Connectors → Shared connectors**.
5. Publish from Lovable.

Tip: pasting one section at a time into Lovable prompts keeps output stable and closer to this design.
