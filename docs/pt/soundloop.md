---
title: "SoundLoop"
sidebar_label: "SoundLoop"
---

## SoundLoop (Instrução)

### Formato

**soundloop** *player#*, *contagem*\
**soundloop** *recurso*, *contagem*\
**soundloop** *contagem*

### Descrição

Define quantas vezes um som se repete.

- **soundloop** *player#*, *contagem* — define o número de repetições de uma instância de som, em que *player#* é o id inteiro devolvido por [SoundPlayer](./soundplayer.md).
- **soundloop** *recurso*, *contagem* — define o número de repetições predefinido de um recurso carregado com [SoundLoad](./soundload.md); todas as reproduções futuras desse recurso usam esse número.
- **soundloop** *contagem* — aplica-se ao último som tocado.

Uma *contagem* de 1 toca o som uma vez (a predefinição). Uma contagem de 2 toca-o duas vezes, e assim por diante. Uma contagem de **0 repete o som indefinidamente**, até ser parado com [SoundStop](./soundstop.md).

Defina o número de repetições antes de começar a reprodução (ou num recurso antes de ser tocado).

### Exemplo

    beat = soundplayer("drum.wav")
    soundloop beat, 0        # repetir para sempre
    soundplay beat
    pause 10.0
    soundstop beat

### Ver também

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
