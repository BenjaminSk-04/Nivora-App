# Nivora: Developer Guide

## Architecture

Nivora is a thin native Android shell around a self-contained web application.

```
┌──────────────────────────────────────────────────────────┐
│ Android app (Kotlin)                                      │
│   MainActivity ── hosts a full-screen WebView             │
│     • file chooser  → camera / gallery (Scan bill)        │
│     • AndroidBridge → backup export / import (SAF)        │
│     • external links → browser / WhatsApp via Intents     │
├──────────────────────────────────────────────────────────┤
│ Web app (assets/www) — vanilla JS, no framework or bundler│
│   index.html + js/*.js feature modules                    │
│   State persisted in localStorage (versioned + migrated)  │
└──────────────────────────────────────────────────────────┘
```

### Repository layout

```
.
├── README.md
├── LICENSE
├── docs/
│   ├── DEVELOPMENT.md
│   └── app-icon-512.png
└── android/
    ├── build.gradle.kts, settings.gradle.kts, gradle.properties
    └── app/
        ├── build.gradle.kts
        └── src/main/
            ├── AndroidManifest.xml
            ├── java/com/nivora/app/MainActivity.kt
            ├── res/                      launcher icons, theme, strings
            └── assets/www/
                ├── index.html            page shell and ordered script list
                └── js/
                    ├── utils.js          formatting, dates, categories
                    ├── assets.js         logo and SVG icons
                    ├── identity.js       stable "me" key, display names
                    ├── state.js          state shape, storage, migrations
                    ├── forms.js          shared form helpers
                    ├── ui-core.js        toasts, modals, notifications
                    ├── nav.js            navigation and the views registry
                    ├── profile.js        profile and onboarding wizard
                    ├── charts.js         progress bars, pie and line charts
                    ├── dashboard.js      home screen
                    ├── expenses.js       expense list and forms, receipts
                    ├── budgets.js        budgets screen and editing
                    ├── splits.js         shared expenses and settle-up
                    ├── medicines.js      reminders, stock, caregiver, report
                    ├── insights.js       insights and past-month summary
                    ├── settings.js       settings screen
                    ├── backup.js         export and import
                    ├── smart-add.js      quick add and SMS parsing
                    ├── bills.js          bills, forecast, low-balance alerts
                    ├── scan-bill.js      camera/gallery, OCR, receipt parsing
                    ├── render.js         router and reminder loop
                    └── boot.js           startup sequence (must load last)
```

### Technology

| Layer | Technology |
|---|---|
| Native shell | Kotlin (built into AGP), AndroidX (AppCompat, Activity, Core), Android Gradle Plugin 9.5.1, Gradle 9.9.4, JDK 25 |
| Application | Vanilla JavaScript (ES2020), loaded as classic scripts |
| Styling | Tailwind CSS 3.4.17 (prebuilt in `css/app.css`), bundled Inter fonts |
| OCR | Tesseract.js 5.1.1, bundled in `assets/ocr` |
| Storage | `localStorage` with a schema version and migration chain |

### Design notes

- **Script order matters.** The modules are plain scripts that share one global
  scope, which lets them load straight from `file://` inside the WebView
  without a bundler. `nav.js` creates the `views` registry and must load
  before any file that registers a screen. `boot.js` is the only file that
  runs state-dependent code at startup and must always load last.
- **Stable identity.** The current user is stored internally under a fixed key
  rather than by display name, so renaming yourself never corrupts past
  splits or balances.
- **Versioned storage.** Changes to the stored data shape go through
  `SCHEMA_VERSION` and a `MIGRATIONS` step in `state.js`, so existing users keep
  their data across updates.

## Working on the code

All application code is in `android/app/src/main/assets/www/`. Each file begins
with a header describing what it owns.

| Task | Where |
|---|---|
| Change a screen | Its module (for example, Budgets is `budgets.js`). Each screen is a `views['/route']` function that returns HTML. |
| Add a screen | Create `js/yourfeature.js`, register `views['/yourfeature']`, add a `<script>` tag in `index.html` before `render.js`, and link it from `nav.js`. |
| Change stored data | Edit `buildSeed()` in `state.js`, bump `SCHEMA_VERSION`, and add a `MIGRATIONS` step. |
| Change branding | `assets.js` (in-app logo) and `res/mipmap-*` (launcher icon). |

## Making a change

1. Fork the repository and create a branch (`feature/short-description`).
2. Keep changes focused. Most work happens in `assets/www/js/`; native code in
   `MainActivity.kt` is intentionally small.
3. Preserve data compatibility: any change to the stored shape needs a
   `SCHEMA_VERSION` bump and a migration.
4. Test on a real device or emulator, covering onboarding, adding an expense,
   splitting a bill, scanning a bill, and backup and restore.
5. Open a pull request describing the change and how you tested it.

Please open an issue first for large features so the approach can be agreed
before you invest time.

## Adding new styles

`css/app.css` only holds classes already used. After using a new Tailwind class, rebuild it
from `android/app/src/main/assets/www`, keeping the `@font-face` rules at the top:

```sh
npx tailwindcss@3.4.17 -c ../../../../../tailwind.config.js -i ../../../../../tailwind.css -o css/app.css --minify
```
