# The Meowmatory

Pixel-art pomodoro timer + daily planner widget for macOS & Windows.

## 1. Export from Figma

For **each** frame (main_default_background, start_timer, timer_in_progress, task_bar_unchecked, task_bar_checked, calendar, settings_toggle_on, settings_toggle_off):

1. Click the **frame** in the layers list (not a child layer).
2. Right sidebar → Export → PNG → **1x**.
3. Export and save with the exact name above.

Put every PNG into:

```
src/assets/
```

## 2. Install (Mac)

```bash
cd pixel-meowmatory
npm install
```

## 3. Run

Browser only (fast UI check):

```bash
npm run dev
```

Full desktop widget (Electron):

```bash
npm run dev:electron
```

## 4. Features

- Sidebar: Timer / Tasks / Calendar / Settings
- Timer: type minutes on the monitor → Start → countdown with Pixelify Sans
- Restart + Fast-forward 10% remaining time
- Tasks: 6 slots, check/uncheck, typed labels (saved)
- Calendar: type any month/year label
- Settings: , Notifications toggle, Sound toggle
- Timer end: pleasant chime + optional system notification + popup
- Window controls: − minimize, □ maximize, × close (frameless)

## 5. App icon

Replace `public/icon.png` with your own 256×256 or 512×512 PNG.  
This is the icon shown in Dock / taskbar / notifications.

## 6. Build for Mac & Windows

```bash
npm run dist
```

Outputs appear in `release/`.

## Notes

- Hit areas (sidebar buttons, window controls, monitor) are positioned in CSS for a **512×512** canvas. If your PNGs are a different size, change `.window` width/height and the `left/top` values in `App.css`.
- Font is **Pixelify Sans** (Google Fonts) at ~8–14 px.
- Timer input accepts minutes 1–1440 (24 h max).
