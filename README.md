# DSx

A Nintendo DS emulator that runs entirely in your browser, with a clean, themeable interface.

**Live demo:** https://eliasachour.github.io/Project-DSX/

DSx wraps the [DeSmuME](https://github.com/TASEmulators/desmume) core, compiled to WebAssembly by [EmulatorJS](https://github.com/EmulatorJS/EmulatorJS), in a custom front end. There is nothing to install and no backend: ROMs, save states and settings stay in your browser.

## Features

- **Play in the browser**: drag an `.nds` file onto the page, or pick one from your computer.
- **Save states**: 6 slots per game, with thumbnails. Export a state to a file, import it back, or delete it.
- **Game library**: your ROMs are kept in the browser (IndexedDB), with last played time and a resume card.
- **Screen layouts**: vertical, side by side, or big top screen, with adjustable size and gap.
- **Display filters**: sharp, smooth, LCD and CRT.
- **Themes**: color palettes, a custom three-color palette, light and dark mode, and a custom wallpaper with blur and dim.
- **Controls**: remappable keyboard, gamepad support with remappable buttons, mouse or touch on the bottom screen, and optional on-screen buttons for phones and tablets.
- **Speedrun stopwatch**: millisecond timer in a window next to the screens, laps with split, total and delta against your personal best per game, CSV export, keyboard shortcuts (T start/stop, L lap, Shift+R reset).
- **Screenshots**: press I to save both screens as a PNG.
- **Playback**: pause, restart, fast-forward (x1 to x3), mute and volume, fullscreen.
- **Languages**: English and French.

## Default controls

| DS button | Key |
|---|---|
| D-pad | Arrow keys |
| A / B | X / C |
| X / Y | S / D |
| L / R | A / Z |
| Start / Select | Enter / Backspace |

| Action | Key |
|---|---|
| Pause | P |
| Quick save / quick load | F5 / F8 |
| Mute | M |
| Screenshot | I |
| Stopwatch start/stop, lap, reset | T, L, Shift+R |
| Fullscreen | F |
| Hide the bar | H |
| Help | ? |

Keys can be changed in **Settings > Keys**.

## Run locally

DSx is a static site. Build it, then serve the `dist/` folder with any web server:

```sh
python3 build_site.py
cd dist
python3 -m http.server 8000
```

Then open http://localhost:8000. The server must send `.wasm` files as `application/wasm`; most do.

## Project structure

```
src/
  index.html     page template
  partials/      HTML fragments (header, panels, dialogs, help, ...)
  css/           stylesheets
  js/            scripts (plain scripts, no bundler)
public/
  core/          DeSmuME core (WebAssembly)
  licenses/      license text
  demo.txt       small test ROM (base64)
build_site.py    assembles src/ and public/ into dist/
```

## Deployment

Pushing to `main` runs `.github/workflows/pages.yml`, which builds the site and publishes `dist/` to GitHub Pages. In the repository settings, set **Pages > Source** to **GitHub Actions**.

## ROMs

DSx does not include or distribute any commercial games. Load your own files. The bundled demo is a small homebrew test ROM.

## License and credits

Released under the **GNU GPL v2** (see [LICENSE](LICENSE)), because it embeds the DeSmuME core.

- [DeSmuME](https://github.com/TASEmulators/desmume): Nintendo DS emulator
- [EmulatorJS](https://github.com/EmulatorJS/EmulatorJS): WebAssembly build of the core

Nintendo DS is a trademark of Nintendo. This project is not affiliated with or endorsed by Nintendo.
