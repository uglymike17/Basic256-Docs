---
title: "Requisitos do sistema"
sidebar_label: "Requisitos do sistema"
---

## Requisitos do sistema

O BASIC-256 2.1 funciona em:

- **Windows** 7 ou posterior (64 bits)
- **Linux** — x86-64 de 64 bits e ARM64
- **macOS** — Apple Silicon
- **Navegador web** — uma versão WebAssembly (WASM) funciona em qualquer navegador moderno, sem instalar nada: [Executar o BASIC-256 online](https://uglymike17.github.io/basic256/)

Os requisitos são modestos: qualquer computador capaz de correr uma versão atual de um destes sistemas operativos corre o BASIC-256 sem dificuldade.

### Compilar a partir do código-fonte

- **Qt 6** (as versões 2.1 são compiladas com o Qt 6.11)
- **Windows:** MSVC 2022
- **GNU Flex e Bison** — para voltar a gerar o analisador da linguagem
- A versão para o navegador usa também o **Emscripten**

Nota histórica: as versões do BASIC-256 anteriores à 2.1 eram compiladas com o Qt 4 e, no Windows, com o MinGW.
