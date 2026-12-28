# Walimah Studio

Walimah Studio is a lightweight, static wedding invitation studio.

## Features

- Create and manage invitations in the browser
- Live mobile preview
- Sage, blush, and ivory themes
- Local browser storage
- Standalone invitation export prepared for static hosting
- Responsive design
- RSVP form with Google Sheets storage
- Paste-and-fill bulk invitation data importer
- Built-in wedding nasheed background music
- Three built-in invitation backgrounds
- Four layout typography presets
- Backgrounds and frames are selected only by desktop upload or direct URL
- Font palette controls title, subtitle, and body text colors only
- Direct Google Fonts choices for title, subtitle, and body text
- Six frame choices: none, gold classic, botanical, elegant arch, royal ornament, and gold ornament SVG
- Popular illustration styles: watercolor, botanical/floral, line art, editorial portrait, vintage/retro, art deco, and local culture
- Four invitation moods: warm-natural, modern-minimal, luxury-formal, and fun-expressive
- Code-generated HTML/CSS/SVG asset presets for backgrounds, frames, and illustrations
- Manual desktop uploads for backgrounds, frames, couple photos, and music (maximum 20 MB per asset)
- Custom color palette applied across every selected preset
- MVP dashboard: registration demo, templates, invitation status, visitor and RSVP statistics
- Invitation additions: countdown, maps, RSVP, guestbook, gallery, digital envelope
- MVP dashboards: user dashboard, admin platform overview, storage and visitor metrics
- Editorial landing page and authentication-style page inspired by OpenInvite

## Google Sheets RSVP setup

1. Create or open a Google Spreadsheet.
2. Open **Extensions > Apps Script**.
3. Copy the contents of `google-apps-script.js` into the Apps Script editor.
4. Save and deploy as **New deployment**.
5. Choose **Web app**, set **Who has access** to **Anyone**, and deploy.
6. Copy the Web App URL into **Desain > URL RSVP Google Apps Script**.

The first submission automatically creates an `RSVP` sheet with columns for time, invitation, name, attendance, guest count, and message.

## Run locally

```powershell
npx serve .
```

Open `http://localhost:3000`.

## GitHub Pages

The included workflow publishes the project root automatically when changes are pushed to `main`.

## Storage

Invitation data is stored in the browser with `localStorage`. It is not synchronized between devices or browsers.
