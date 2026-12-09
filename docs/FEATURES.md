# RAHKAR Features Guide

This document describes features that are visible in the current codebase. Functionality that is not implemented in the current interface or application logic is intentionally not presented as an existing feature.

## 1. Dashboard

The dashboard summarizes the current state of the workspace: open tasks, tasks due today, overdue items, completion percentage, active projects, ongoing goals, and daily habits. The weekly chart is based on the recorded completion dates of tasks.

## 2. Task Management

A task can include a title, description, priority, status, due date, reminder time, project, and category. Tasks can be completed, edited, archived, restored, or deleted. The task view also supports filtering the list by status.

## 3. Projects & Time Tracking

Projects organize related tasks. A project details view displays its associated tasks, and time can be recorded against a project or a task. Deleting a project does not delete its associated tasks; their project association is cleared.

## 4. Solar Hijri Calendar

The calendar uses the browser's internationalization capabilities to display Solar Hijri dates. The selected day can show due tasks and recorded events. Date inputs in forms use the year/month/day format.

## 5. Goals & Habits

Each goal can define a target value, current value, and unit. Progress changes are stored in its history. Habits keep daily records, and the application calculates the streak of tracked days.

## 6. Notes, Finance & Shopping

Notes support a title, body, and tags, and can be found through global search. The finance section records income and expenses and displays a monthly summary. The shopping list supports adding items, marking them as completed, and deleting them.

## 7. Productivity Tools

- **Pomodoro:** A focus timer with an adjustable duration.
- **Stopwatch:** Tracks elapsed time.
- **Countdown timer:** Counts down from a chosen duration.
- **Eisenhower matrix:** Organizes tasks by urgency and importance.
- **Checklists:** Create lists and manage their items.
- **Work hours:** Review time recorded for activities.

## 8. Settings & Backups

The current version supports light and dark themes, a selectable accent color, and notification settings. Application data can be exported to JSON and restored from a valid file. Restore files are limited to a maximum size of 20 MB.

## Known Limitations

- This version does not include user accounts, authentication, a backend server, or cloud synchronization.
- Data is tied to the browser profile and application origin.
- Clearing site or browser storage may delete locally stored data.
- Notifications depend on browser support and user permission; behavior may vary between environments.
- Being able to continue using the page after it has loaded does not mean the app has an installable offline cache. The current version does not define a Service Worker.
