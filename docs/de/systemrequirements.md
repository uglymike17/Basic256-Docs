---
title: "Systemvoraussetzungen"
sidebar_label: "Systemvoraussetzungen"
---

## Systemvoraussetzungen

BASIC-256 2.1 läuft auf:

- **Windows** 7 oder neuer (64 Bit)
- **Linux** – 64 Bit x86-64 und ARM64
- **macOS** – Apple Silicon
- **Webbrowser** – eine WebAssembly-Version (WASM) läuft ohne Installation in jedem modernen Browser: [BASIC-256 online ausführen](https://uglymike17.github.io/basic256/)

Die Anforderungen sind bescheiden: Jeder Computer, auf dem eine aktuelle Version eines dieser Betriebssysteme läuft, führt BASIC-256 mühelos aus.

### Aus dem Quellcode bauen

- **Qt 6** (die 2.1-Versionen werden mit Qt 6.11 gebaut)
- **Windows:** MSVC 2022
- **GNU Flex und Bison** – um den Parser der Sprache neu zu erzeugen
- Die Browserversion verwendet zusätzlich **Emscripten**

Zur Geschichte: BASIC-256-Versionen vor 2.1 wurden mit Qt 4 gebaut, unter Windows mit MinGW.
