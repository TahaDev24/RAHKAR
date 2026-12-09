# Testing Guide

## Static Project Validation

Prerequisite: Node.js 18 or newer.

Run this command from the repository root:

```bash
node scripts/validate-project.mjs
```

The script checks:
- Whether required entry files and local assets exist.
- The order of JavaScript files referenced by the HTML.
- The syntax of each JavaScript file using `node --check`.
- Whether the CSS includes a reduced-motion preference.

The same validation is also run through GitHub Actions.

## Manual Browser Checks

For interactive testing, serve the project through a static web server. For example:

```bash
python -m http.server 8000
```

Then check the following:

1. The dashboard opens without Console errors.
2. Navigate between the dashboard, tasks, calendar, projects, goals, notes, finance, tools, reports, and settings.
3. Create, edit, and complete a task; reload the page and verify that its state persists.
4. Create a project and associate a task with it.
5. Check Solar Hijri dates, month navigation, and day selection.
6. Create a goal and a habit, then test progress updates and daily completion records.
7. Switch between light and dark themes and change the accent color.
8. Export the data to JSON. Only test restoration if you have a backup of the current data.
9. Check the layout at both mobile and desktop widths.
10. Use the Application/Storage panel in DevTools to inspect IndexedDB and localStorage.

## Test Scope

The current automated check is not a business-logic unit test suite or a real-browser test. A successful run only confirms JavaScript syntax and a small set of structural requirements. Interactive testing on target browsers is still required before a confident release.
