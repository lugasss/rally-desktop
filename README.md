# RALLY

RALLY is a neon space-arena table tennis game packaged as a Windows desktop app with Electron.

## Download

Download the latest Windows installer from [GitHub Releases](https://github.com/lugasss/rally-desktop/releases/latest).

## Run from source

Install Node.js, then run these commands from the project folder:

```powershell
npm install
npm start
```

To build the Windows installer:

```powershell
npm run dist:win
```

The installer is written to `release/`.

## Controls

- Move with the mouse or drag on the court.
- Press `Esc` or `Space` to pause or skip an instant replay.
- Use the sound button to mute game and menu audio.

The opening sequence presents Node & Pixel, followed by a 15-second animated RALLY loading screen. Player accounts use Firebase when online; guest play is available without signing in.
