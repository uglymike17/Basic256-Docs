---
title: "SoundPosition"
sidebar_label: "SoundPosition"
---

## SoundPosition (Função)

### Formato

**soundposition** ( *player#* )

devolve [expressão_decimal](./floatexpressions.md)

### Descrição

Devolve a posição atual de reprodução, em segundos, de uma instância de som. *player#* é o id inteiro devolvido por [SoundPlayer](./soundplayer.md).

### Exemplo

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    print "we are " + soundposition(music) + " seconds in"

### Ver também

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
