# Contributing to RAHKAR

Bug reports, documentation improvements, and code contributions are welcome.

## Before Making Changes

- Review the current behavior in the [README](README.md) and relevant documentation.
- Keep each change focused on a clear objective.
- If the persisted data structure changes, consider backward compatibility and the restore process.
- Never commit backup files or real personal data to the repository.

## Development Setup

No dependencies need to be installed. Run the project using a static web server:

```bash
python -m http.server 8000
```

## Quality Checks

Before submitting a change, run:

```bash
node scripts/validate-project.mjs
```

Then test the affected flows in a browser and inspect the Console for errors.

## Commit Message Style

Use short, clear, descriptive commit messages. Examples:

- `feat: add recurring task support`
- `fix: preserve selected calendar date`
- `docs: clarify local backup behavior`
- `refactor: isolate calendar helpers`

## Pull Requests

Describe the change, its motivation, how it was tested, and any known limitations in your pull request. Before-and-after screenshots are helpful for user-interface changes when available.
