# Changelog

## Unreleased

- Validate every nested lesson field for packs, share codes, backups and disk hydration. Reject malformed packs as a whole and identify the failing lesson.
- Preserve damaged profiles instead of silently replacing them with a new profile. Restore only valid version 1 recovery files and report failed restoration.
- Keep the previous distinct disk revision when duplicate saves arrive. Reject older timestamped writes and stop if backup protection fails.
- Complete desktop writes before closing. Offer to keep the window open if the final save fails, and show save failures in Settings.
- Restrict local data access by request origin and host. Validate desktop IPC senders and compare parsed navigation origins. Deny child windows.
- Restore maximized windows after leaving Mini HUD mode.
- Stop hidden/disabled canvas effects, honor reduced motion, stop idle pointer rendering and cap canvas updates at 60 per second.
- Cache searchable lesson text and include homework, practical steps, warm-up answers and review questions.
- Keep keyboard focus inside key dialogs and restore focus on close. Respect focused controls, text input, composition and modified shortcuts.
- Reject invalid logbook dates and unsafe roster counts during backup restore. Clarify emergency recovery instructions.
- Add regression tests, run them on Windows and Linux in CI, and align local `npm ci` with the existing lockfile.

Existing version 1 backups and all 360 built-in lessons remain supported. No curriculum content or game files are changed.
