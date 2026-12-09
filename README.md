<!-- RAHKAR project README -->
<div align="center">
  <img src="assets/media/rahkar-banner.svg" alt="RAHKAR — Smart Life Management System" width="100%">
  <h1>RAHKAR</h1>
  <p><strong>Smart Life Management System</strong></p>
  <p>A personal workspace for managing tasks, projects, goals, habits, time, and everyday activities — featuring a Persian interface and local data storage.</p>
  <p>
    <img alt="Version 1.0.0" src="https://img.shields.io/badge/version-1.0.0-2878ff?style=for-the-badge">
    <img alt="Persian RTL" src="https://img.shields.io/badge/interface-Persian%20%7C%20RTL-1765e8?style=for-the-badge">
    <img alt="Vanilla JavaScript" src="https://img.shields.io/badge/JavaScript-Vanilla-f0c44f?style=for-the-badge&logo=javascript&logoColor=111827">
    <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-none-149b75?style=for-the-badge">
    <a href="https://github.com/TahaDev24/RAHKAR/actions/workflows/quality.yml"><img alt="Quality checks" src="https://github.com/TahaDev24/RAHKAR/actions/workflows/quality.yml/badge.svg"></a>
  </p>
  <p>
    <a href="#quick-start">Quick Start</a> ·
    <a href="#features">Features</a> ·
    <a href="docs/ARCHITECTURE.md">Architecture</a> ·
    <a href="docs/DATA-AND-PRIVACY.md">Data & Privacy</a>
  </p>
</div>

---

## Overview

**RAHKAR** is a Persian-language web application that brings several parts of everyday life into one workspace. It is built with plain HTML, CSS, and JavaScript. No framework, package installation, or backend server is required.

The interface is right-to-left, responsive across small and large screens, and supports light and dark themes. Data is stored in the browser, so each browser profile and device has its own local data.

## Features

| Area | Capabilities |
|---|---|
| Dashboard | Overview of tasks, completion progress, upcoming work, and daily habits |
| Tasks | Titles, descriptions, priorities, deadlines, categories, projects, statuses, and archiving |
| Projects | Create projects, associate tasks, view details, and track time |
| Solar Hijri calendar | Monthly and date-range views, day selection, events, and deadlines |
| Goals & habits | Goal tracking, progress values, history, and daily habit tracking |
| Notes | Create, search, edit, and delete notes |
| Finance | Track income and expenses and manage a shopping list |
| Productivity tools | Pomodoro, stopwatch, countdown timer, Eisenhower matrix, and checklists |
| Reports | Status summaries and weekly activity chart |
| Backups | Export data to JSON and restore it from a backup file |

## Quick Start

Clone or download the repository and open `index.html` in a modern browser. For more reliable browser storage behavior, running the project through a local static web server is recommended.

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. No package installation or build step is required.

## Project Structure

```text
RAHKAR/
├── index.html
├── assets/
│   ├── css/rahkar.css
│   ├── js/
│   │   ├── core.js
│   │   ├── views.js
│   │   ├── dialogs.js
│   │   └── controllers.js
│   └── media/rahkar-banner.svg
├── docs/
├── scripts/
├── tests/
├── .github/workflows/
├── CHANGELOG.md
├── CONTRIBUTING.md
└── README.md
```

## Storage & Backups

RAHKAR uses **IndexedDB** as its primary storage mechanism and **localStorage** as a fallback. Data is not sent to a user account or cloud service, and cross-device synchronization is not available.

Create JSON backups regularly from Settings and keep them somewhere safe. Restoring a backup replaces the current application data, so export the current state before starting a restore.

See the [Data, Storage & Privacy Guide](docs/DATA-AND-PRIVACY.md) for details.

## Technology

HTML5 · CSS · Vanilla JavaScript · IndexedDB · localStorage · Canvas 2D

## Quality Checks

```bash
node scripts/validate-project.mjs
```

This is a static validation check; it does not replace full interactive browser testing. See the [Testing Guide](docs/TESTING.md) for more information.

## Documentation

- [Features & Workflows](docs/FEATURES.md)
- [Architecture & Code Structure](docs/ARCHITECTURE.md)
- [Data, Storage & Privacy](docs/DATA-AND-PRIVACY.md)
- [Testing Guide](docs/TESTING.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)

## Project Information

- Product: **RAHKAR**
- Version shown in the application: **1.0.0**
- Developer: **Taha Hesaraki**

No software license file (LICENSE) has been added to the repository. Therefore, the project does not currently declare a license for using, redistributing, or modifying its code.
