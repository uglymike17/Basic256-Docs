---
title: "Requisiti di sistema"
sidebar_label: "Requisiti di sistema"
---

## Requisiti di sistema

BASIC-256 2.1 funziona su:

- **Windows** 7 o successivo (64 bit)
- **Linux** — x86-64 a 64 bit e ARM64
- **macOS** — Apple Silicon
- **Browser web** — una versione WebAssembly (WASM) funziona in qualunque browser moderno senza installare nulla: [Esegui BASIC-256 online](https://uglymike17.github.io/basic256/)

I requisiti sono modesti: qualunque computer in grado di far girare una versione attuale di uno di questi sistemi operativi farà girare BASIC-256 senza problemi.

### Compilare dal sorgente

- **Qt 6** (le versioni 2.1 si compilano con Qt 6.11)
- **Windows:** MSVC 2022
- **GNU Flex e Bison** — per rigenerare il parser del linguaggio
- La versione per browser usa inoltre **Emscripten**

Nota storica: le versioni di BASIC-256 precedenti alla 2.1 si compilavano con Qt 4 e, su Windows, con MinGW.
