# Technical Architecture

## Overview

RAHKAR is a client-side application with no build step. The HTML file defines the application shell, while CSS and JavaScript files are loaded locally. The code does not depend on a framework or external package.

## File Structure

| Path | Responsibility |
|---|---|
| `index.html` | Page structure, navigation, view roots, modal container, and toast notification |
| `assets/css/rahkar.css` | Design variables, interface components, dark theme, responsive layout, and motion |
| `assets/js/core.js` | Main state, shared utilities, Solar Hijri date helpers, data validation, and storage |
| `assets/js/views.js` | Dashboard and page rendering, search, and charts |
| `assets/js/dialogs.js` | Forms, dialogs, time tools, checklists, and backup operations |
| `assets/js/controllers.js` | Event routing, interface actions, reminders, and application bootstrap |

Scripts are loaded in the HTML with the `defer` attribute and in the order shown above. The order matters: later files use functions and variables defined by earlier files. These files intentionally remain classic scripts to preserve the global-variable connections from the original single-file version. Converting them to ES Modules would require an explicit redesign of those dependencies.

## Startup Lifecycle

1. The browser loads the HTML and CSS.
2. JavaScript files execute in their declared order and register functions and event listeners.
3. The bootstrap function calculates the current Solar Hijri date.
4. The application attempts to read its state from IndexedDB; if that fails or no data is available, it tries localStorage.
5. Settings are applied and the dashboard is rendered.
6. State changes are written to local storage through the persistence function.

## Data Model

The root application state is versioned with `schema: 1` and includes:

- `settings`: theme, accent color, notification settings, and work hours
- `tasks`, `projects`, `goals`, `habits`
- `notes`, `transactions`, `purchases`, `events`
- `checklists`, `timeEntries`
- `timer`, `stopwatch`, and search history

Each collection record has a string identifier. Backup validation checks the schema version, collection array types, identifier uniqueness, and checklist-item structure.

## Storage

The IndexedDB database is named `RahkarLocalDB`, and its object store is named `appState`. The application-state record uses the key `state`. The localStorage key is `rahkar_local_state_v1`.

The `persist()` function first attempts to save a snapshot to localStorage and then queues the IndexedDB write in the persistence chain. The storage indicator in the sidebar reflects the available storage path.

## Development Notes

- Before changing the state structure, review compatibility with `validateState()` and `normalizeState()`.
- Changing storage keys or the schema may break restoration of existing user data; data migration should be designed separately.
- Escape user-provided content before rendering it as HTML.
- Do not change the script order in `index.html` without checking dependencies.
- Charts use Canvas 2D and should be redrawn after a resize.
