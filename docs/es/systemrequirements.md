---
title: "Requisitos del sistema"
sidebar_label: "Requisitos del sistema"
---

## Requisitos del sistema

BASIC-256 2.1 funciona en:

- **Windows** 7 o posterior (64 bits)
- **Linux**: x86-64 de 64 bits y ARM64
- **macOS**: Apple Silicon
- **Navegador web**: una versión WebAssembly (WASM) funciona en cualquier navegador moderno sin instalar nada: [ejecuta BASIC-256 en línea](https://uglymike17.github.io/basic256/)

Los requisitos son modestos: cualquier ordenador capaz de ejecutar una versión actual de uno de estos sistemas operativos ejecutará BASIC-256 sin problemas.

### Compilar desde el código fuente

- **Qt 6** (las versiones 2.1 se compilan con Qt 6.11)
- **Windows:** MSVC 2022
- **GNU Flex y Bison**, para regenerar el analizador del lenguaje
- La versión para el navegador usa además **Emscripten**

Nota histórica: las versiones de BASIC-256 anteriores a la 2.1 se compilaban con Qt 4 y, en Windows, con MinGW.
