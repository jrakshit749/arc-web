# ARC Website

A responsive Next.js website for ARC, the native-feeling Live Activity system for macOS.

## Run locally

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Other available scripts:

```powershell
npm run lint
npm run build
npm start
```

## Pages

- `/` — ARC overview, local MacBook model, and a sample interactive demo
- `/download` — link to the latest official GitHub release
- `/faqs` — product facts based on ARC’s public repository
- `/changelog` — selected release notes with a link to the full changelog
- `/recover` — legacy route that explains ARC’s license-information status
- `/privacy` — permissions documented by ARC’s README; not a legal privacy policy

## Product information

The [ARC application repository](https://github.com/rishitrebant/arc) is the source of truth for features, compatibility, releases, permissions, and licensing. Do not describe ARC as free or open source: the repository currently says license information will be added as the project approaches public release.

The on-page activity controls are a local illustrative demo and do not control the macOS app.

## MacBook model

On eligible desktop devices, the homepage lazy-loads `public/models/macbook-pro-m3-16-inch-2024.glb` locally with `@google/model-viewer`; it does not embed the Sketchfab website. Narrow screens, reduced-motion settings, and data-saver mode use a static fallback. The model is by [jackbaeten](https://sketchfab.com/jackbaeten), from [Sketchfab](https://sketchfab.com/3d-models/macbook-pro-m3-16-inch-2024-8e34fc2b303144f78490007d91ff57c4), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Attribution is shown next to the model.
