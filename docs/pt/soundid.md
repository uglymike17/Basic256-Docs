---
title: "SoundID"
sidebar_label: "SoundID"
---

## SoundID (Função)

### Formato

**soundid**

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve o id do último som tocado. É o mesmo id que [SoundPlayer](./soundplayer.md) devolve, mas permite obter o id de um som começado com a instrução mais simples [SoundPlay](./soundplay.md), para depois o poder controlar com [SoundStop](./soundstop.md), [SoundLength](./soundlength.md) e as outras funções que recebem um *player#*.

### Exemplo

    soundplay "song.mp3"
    music = soundid          # guardar o id do que acabou de começar
    pause 2.0
    print soundposition(music)
    soundstop music

### Ver também

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
