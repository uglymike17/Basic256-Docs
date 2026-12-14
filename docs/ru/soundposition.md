---
title: "SoundPosition"
sidebar_label: "SoundPosition"
---

## SoundPosition (Функция)

### Формат

**soundposition** ( *номер_плеера* )

возвращает [дробное_выражение](./floatexpressions.md)

### Описание

Возвращает текущую позицию воспроизведения экземпляра звука в секундах. *номер_плеера* — целый идентификатор, который возвращает [SoundPlayer](./soundplayer.md).

### Пример

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    print "we are " + soundposition(music) + " seconds in"

### См. также

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
