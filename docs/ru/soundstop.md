---
title: "SoundStop"
sidebar_label: "SoundStop"
---

## SoundStop (Оператор)

### Формат

**soundstop** *номер_плеера*

### Описание

Останавливает воспроизведение экземпляра звука; *номер_плеера* — целый идентификатор, который возвращает [SoundPlayer](./soundplayer.md). В отличие от [SoundPause](./soundpause.md), позиция воспроизведения не сохраняется — при повторном воспроизведении экземпляр начинает сначала.

### Пример

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundstop music
    soundplay music      # начинает заново с самого начала

### См. также

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundWait](./soundwait.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
