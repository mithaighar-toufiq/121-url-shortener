# #121 URL Shortener (Intermediate)

Create short codes for long URLs, stored locally, resolved by hash routing
(`#/go/CODE`) inside this same page, with click counts.

## Features
- Random 6-character codes or a custom code (validated, uniqueness checked)
- URL validation (http/https only)
- Link list with search, copy, open, delete; empty states
- Redirect screen with cancel; click statistics per link
- Unknown-code handling

## Run
Open `index.html` in any browser (works from `file://`, fully offline).

## Tech
Vanilla HTML/CSS/JS in one file, inline SVG logo, `localStorage` only.

## Honest limits
- **Local only:** short links work only in this file/browser where the mapping
  is stored. They are not public links, have no server, and will not resolve
  for other people or devices. This is stated in the UI.
- Clearing browser site data deletes all mappings.

Built by MITHAIGHAR TOUFIQ
