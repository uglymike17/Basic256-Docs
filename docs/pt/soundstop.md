---
title: "SoundStop"
sidebar_label: "SoundStop"
---

## SoundStop (Instrução)

### Formato

**soundstop** *player#*

### Descrição

Para a reprodução de uma instância de som, em que *player#* é o id inteiro devolvido por [SoundPlayer](./soundplayer.md). Ao contrário de [SoundPause](./soundpause.md), a posição de reprodução não é mantida — voltar a tocar a instância começa do início.

### Exemplo

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundstop music
    soundplay music      # recomeça do início

### Ver também

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundWait](./soundwait.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
