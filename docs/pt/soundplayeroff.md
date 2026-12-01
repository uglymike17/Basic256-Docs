---
title: "SoundPlayerOff"
sidebar_label: "SoundPlayerOff"
---

## SoundPlayerOff (Instrução)

### Formato

**soundplayeroff** *player#*\
**soundplayeroff**

### Descrição

Transforma um player criado com [SoundPlayer](./soundplayer.md) de novo num som normal: é parado e depois libertado, para ser arrumado automaticamente como qualquer som terminado, em vez de ser mantido para ser reutilizado mais tarde. *player#* é o id inteiro devolvido por [SoundPlayer](./soundplayer.md); sem argumento, é usado o último som tocado.

Use isto para libertar um player de que já não precisa sem desligar todo o sistema de som (compare com o código 3 de [SoundSystem](./soundsystem.md), que liberta tudo).

### Exemplo

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundplayeroff music     # parar e libertar este player

### Ver também

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md), [SoundSystem](./soundsystem.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
