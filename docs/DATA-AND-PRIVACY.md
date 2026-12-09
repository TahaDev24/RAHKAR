# Data, Storage & Privacy

## Where Data Is Stored

In the current version, RAHKAR uses the browser's own storage:

1. **IndexedDB** is the primary storage mechanism for application state.
2. **localStorage** is the fallback when IndexedDB is unavailable or cannot be used.

The database is named `RahkarLocalDB`, and the localStorage key is `rahkar_local_state_v1`.

## What Data Is Stored?

The local application state may include tasks, projects, goals, habit records, notes, income and expenses, shopping-list items, events, checklists, time entries, and application settings.

## Exporting & Backing Up

The Settings section can export a JSON file containing the application version, export timestamp, and saved application state. During restoration, the application validates the data structure and, after user confirmation, replaces the current state.

**Recommendation:** Export the current data before restoring a backup. Keep backup files in a secure location, just like any other personal document.

## Privacy & Security Boundaries

- This version has no user account or synchronization server, and the application code does not send data to a cloud service.
- Browser storage is not an encrypted vault. People or software with access to the device profile may also be able to access the stored data.
- Clearing site data, removing the browser profile, or switching to another browser or device may make local data unavailable or permanently remove it.
- JSON backup files are readable text. Do not publish them or commit them to the Git repository.
- Do not use this version to store highly sensitive information such as passwords, confidential banking details, or data that must not remain on a local device.
- Notifications require the relevant setting to be enabled and browser permission to be granted. A browser may deny or restrict the permission request.

## Clearing Data

The data-clearing option in application settings resets the current RAHKAR state. Use it only after creating a backup or confirming that the existing data is no longer needed.
