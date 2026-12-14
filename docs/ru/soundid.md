---
title: "SoundID"
sidebar_label: "SoundID"
---

## SoundID (Функция)

### Формат

**soundid**

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает идентификатор последнего воспроизведённого звука. Это тот же идентификатор, который возвращает [SoundPlayer](./soundplayer.md), но он позволяет получить идентификатор звука, запущенного более простым оператором [SoundPlay](./soundplay.md), чтобы потом обращаться к нему через [SoundStop](./soundstop.md), [SoundLength](./soundlength.md) и другие функции, принимающие *номер_плеера*.

### Пример

    soundplay "song.mp3"
    music = soundid          # запомнить идентификатор только что запущенного звука
    pause 2.0
    print soundposition(music)
    soundstop music

### См. также

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
