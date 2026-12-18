# PC Emulator

A browser-based x86 PC emulation project. GitHub hosts the source; GitHub Pages can serve the web interface. Actual guest operating systems run in the browser through an emulation engine and require compatible, legally obtained installation media.

## Goals

- One browser interface for launching supported x86 guest operating systems.
- Windows guest profiles across compatible versions.
- Linux guest profiles, with **Bazzite explicitly excluded**.
- macOS guest profiles beginning with macOS 11 Big Sur and including later versions such as macOS Sequoia, subject to hardware emulation, licensing, and compatibility constraints.
- A Hackintosh/experimental category for research and compatibility testing, not a promise that every Apple OS can boot in a browser.
- User-supplied disk images; no operating-system installers, ROMs, product keys, or copyrighted system files are distributed by this project.

## Important compatibility notes

“Every Windows” and “every Linux” cannot be guaranteed. Guest support depends on CPU architecture, firmware, device emulation, memory, browser limits, and the OS version. The first milestone targets legacy x86 systems that can run in a browser-based emulator. Modern x86-64 operating systems and macOS require additional engine capabilities and may be unsupported in ordinary browsers.

macOS virtualisation and installation are subject to Apple's software licence and supported hardware requirements. This project does not bypass activation, platform security, or licensing controls. Use only media and configurations you are legally permitted to use.

## Development

Open `index.html` in a local web server. The initial UI is a project shell; the emulation runtime will be integrated in a later milestone after choosing a compatible engine and defining its supported guest matrix.

## Roadmap

1. Browser UI and OS profile catalog.
2. Engine adapter and runtime loading.
3. Virtual disk and user-provided ISO selection.
4. Keyboard/mouse capture, display scaling, reset and stop.
5. Per-engine compatibility matrix and automated browser tests.
6. GitHub Pages deployment.

## OS catalog status

The catalog in the initial UI is descriptive only. It does not imply that every listed OS is currently bootable.
