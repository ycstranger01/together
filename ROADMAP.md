# TOGETHER — Our Little Universe Roadmap

## Product direction

Keep Together simple, welcoming, and easy to run as a frontend project. Build useful features with HTML, CSS, and vanilla JavaScript, and keep personal data on the current device. Favor dependable behavior, responsive layouts, and clear code over adding infrastructure.

The current product is local-only. Local Storage does not sync between partners or devices. Do not imply that it does.

## Current status

### Phase 1 — Design system and home

**Implemented.** Midnight navy, sky-blue and purple glass surfaces, responsive desktop sidebar and mobile navigation, animated details, and the home dashboard.

### Phase 2 — Interactive features

**Implemented.** Relationship date and counter; daily question and two local answers; named mood check-ins and history; Truth or Dare; editable love letters; surprise box; photo memories; and the date idea wheel. User-entered data and saved results use Local Storage.

### Phase 3 — Stability and design polish

**In progress / next priority.** Exercise the existing flows on desktop and mobile, correct functional or layout defects, and make storage failures and empty states understandable. Keep every implemented feature available while making improvements.

- Walk through create, edit, delete, reload, empty, invalid-input, and storage-full states for every feature.
- Check narrow and wide viewports, keyboard navigation, focus visibility, readable contrast, and reduced-motion behavior.
- Keep Local Storage access behind a small shared storage interface. Handle malformed or unavailable stored data without preventing the homepage from loading.
- Keep rendering and validation logic readable and avoid repeating form, escaping, and feedback behavior.
- Add a short manual smoke-test checklist so future changes can be checked without setting up a test framework.

**Done when:** the core interactions survive reloads; validation, empty, and error states are clear; navigation and forms work by keyboard and touch; and the layout has been checked at mobile and desktop sizes.

### Phase 4 — Installable PWA

**Implemented and smoke-checked.** Added a web app manifest, local SVG and 192/512 PNG app icons, versioned service-worker app-shell cache, offline navigation fallback, and a browser-supported install prompt. A dependency-free Node smoke check covers the manifest, icon dimensions, cache install/update, and offline fallback. Android installation and airplane-mode checks still need a reachable HTTPS host and Android Chrome. User feature data remains in Local Storage and is not copied into the service worker cache.

- Add a web app manifest with the app name, theme colors, display mode, start URL, and local icon assets.
- Add a small service worker that caches the application shell and local assets for repeat visits and offline opening.
- Show an install affordance only when the browser supports installation; explain that installation varies by browser and platform.
- Version the cache and remove only old application cache entries during updates. Do not cache private user data in the service worker; feature data remains in browser Local Storage.
- Verify first visit, repeat visit, offline shell, update, and install behavior in browsers that support those flows. Serve production builds over HTTPS; localhost is suitable for development.

**Done when:** the app can be installed where supported, opens its cached shell after a repeat visit without a network connection, updates its app files cleanly, and retains the existing local feature data.

### Phase 5 — Maintainable frontend structure

- Keep the project dependency-free and build-tool-free unless a demonstrated need changes that choice.
- If `script.js` becomes hard to navigate, split it into small vanilla JavaScript modules for storage, shared UI helpers, and feature behavior. Keep a clear app entry point and avoid introducing framework abstractions.
- Document the Local Storage schema and add a simple version/migration path before changing saved-data shapes.
- Keep feature data and app-shell caching separate so a later backend adapter can be added without replacing the UI.

**Done when:** a beginner can find the entry point, storage code, and feature code quickly, and saved data has a documented versioned shape.

## Explicitly postponed

These are out of scope until the local-first product is stable and there is a clear need:

- Firebase or another backend.
- Real-time synchronization between partners or devices.
- Login, registration, and account management.
- Push notifications.
- Complex server-side functionality.

When backend work is approved later, introduce a storage/sync adapter boundary and migration plan. The current Local Storage behavior should remain understandable and useful on its own.

## Working principles

1. Preserve completed features; improve them in place.
2. Keep the interface mobile-first and consistent with the existing glassmorphism design.
3. Save locally and explain device-local behavior wherever users could mistake it for synchronization.
4. Validate inputs, provide empty states, and handle storage limits gracefully.
5. Prefer small, reviewable changes and verify each feature after changing it.
6. Add no paid APIs, backend services, or unnecessary dependencies.
