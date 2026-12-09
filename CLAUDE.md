# ARC Website

## Routes

- `/` — ARC overview, locally loaded MacBook model, and sample interactive demo
- `/download` — official GitHub Releases link
- `/faqs` — facts based on the ARC application repository
- `/changelog` — selected official release notes
- `/recover` — legacy route explaining ARC license-information status
- `/privacy` — permissions documented by the application README

## Product source of truth

- Use https://github.com/rishitrebant/arc as the single source of truth for feature descriptions, compatibility, permissions, releases, and licensing.
- Do not invent product claims or describe ARC as free/open source; the repository currently says license information will be added as the project approaches public release.
- Keep sample activity values clearly identified as a local demo; they do not control the macOS app.
- The `/recover` route must not imply that ARC offers paid licenses or license recovery.
- Do not make unsupported privacy/data-collection claims. Distinguish documented macOS permissions from any broader privacy policy.

## MacBook model

- Load `public/models/macbook-pro-m3-16-inch-2024.glb` locally with `@google/model-viewer`; do not embed the Sketchfab viewer or website.
- Keep visible attribution to jackbaeten, the Sketchfab model page, and CC BY 4.0.
- Lazy-load the model viewer only on wide screens when reduced motion and data-saver mode are off; retain a visible fallback for other cases, unsupported browsers, or model-load errors.

## Commands

- `npm run dev` — local development server
- `npm run build` — production build
- `npm run lint` — ESLint
