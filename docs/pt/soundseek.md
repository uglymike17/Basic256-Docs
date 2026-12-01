---
title: "SoundSeek"
sidebar_label: "SoundSeek"
---

## SoundSeek (Instrução)

### Formato

**soundseek** *player#*, *posição*

### Descrição

Muda a posição de reprodução de uma instância de som para *posição* segundos a partir do início. *player#* é o id inteiro devolvido por [SoundPlayer](./soundplayer.md); *posição* é uma [expressão_numérica](./numericexpressions.md) em segundos (são permitidas frações).

Em alguns ficheiros multimédia, pode não ser possível mudar de posição logo no instante em que a reprodução começa; nesse caso, o interpretador espera um pouco (até dois segundos) até isso ser possível.

### Exemplo

    music = soundplayer("song.mp3")
    soundplay music
    soundseek music, 30.0    # saltar 30 segundos para a frente
    print soundposition(music)

### Ver também

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
