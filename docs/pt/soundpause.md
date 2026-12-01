---
title: "SoundPause"
sidebar_label: "SoundPause"
---

## SoundPause (Instrução)

### Formato

**soundpause** *player#*

### Descrição

Põe em pausa a reprodução de uma instância de som, em que *player#* é o id inteiro devolvido por [SoundPlayer](./soundplayer.md). A posição de reprodução é mantida; continue a partir do mesmo sítio com **soundplay** *player#*.

Não há uma instrução “continuar” à parte — [SoundPlay](./soundplay.md) com um *player#* começa um player parado ou retoma um player em pausa.

### Exemplo

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundpause music     # congelar a reprodução
    pause 1.0
    soundplay music      # continuar onde ficou

### Ver também

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
