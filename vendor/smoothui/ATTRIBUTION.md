# SmoothUI attribution and source provenance

SmoothUI is an MIT-licensed React UI component project by Eduardo Calvo. The root MIT license is preserved verbatim at [`upstream-source/LICENSE`](upstream-source/LICENSE). Copyright in that notice is 2024 Eduardo Calvo.

- Official project: <https://github.com/educlopez/smoothui>
- Official site and documentation: <https://smoothui.dev/>
- Pinned GitHub source commit: `e43e6efe86d70cf4f4639264ba1861aabc2ea572`
- Preserved upstream package path: [`upstream-source/packages/smoothui/`](upstream-source/packages/smoothui/) (1,205 Git-tracked files; source package manifest reports version 4.1.0 and `private: true`)
- Official registry endpoint pattern: <https://smoothui.dev/r/{slug}.json>; exact fetched JSON is retained beside each extracted file under [`registry/`](registry/).
- Registry snapshot date: 2026-11-27. See [`REGISTRY_INDEX.json`](REGISTRY_INDEX.json) and [`SHA256SUMS.txt`](SHA256SUMS.txt) for per-item provenance and integrity.

The registry responses are kept exactly as returned. Extracted `files[].content` is written as-is to distinct item folders; no components were rewritten or merged. The project package source and registry installation output are both retained because they are distinct upstream artifacts.

## Scope corrections

The supplied list uses older labels for several current registry entries: Basic Accordion → `accordion`; Animated Input → `float-input`; Animated Progress Bar → `progress`; Basic Dropdown → `dropdown-menu`; Searchable Dropdown → `combobox`; Basic Modal → `dialog`; Basic Toast → `toast`; Button → `smooth-button`; Animated OTP Input → `otp-slots`. The old `ai-input` route is a compatibility shim for `morph-surface`, not an AI prompt field. The current AI prompt field is `ai-prompt-input`, which is included separately. The requested Matrix Card route returned HTTP 404 (`Package not found`) and is not fabricated or copied.

## Host compatibility

This source is preserved for reference and copy/paste into compatible projects. It is not wired into the host React 19/MUI/Vite app. SmoothUI registry items declare Tailwind styling and per-item dependencies such as Motion, Base UI, Radix UI, and Lucide; follow each raw registry manifest and the official install guide before using a selected item.
