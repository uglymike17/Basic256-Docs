---
title: "SoundState"
sidebar_label: "SoundState"
---

## SoundState (Функция)

### Формат

**soundstate** ( *номер_плеера* )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает состояние воспроизведения экземпляра звука. *номер_плеера* — целый идентификатор, который возвращает [SoundPlayer](./soundplayer.md).

| Значение | Смысл |
|-------|-------------------------------|
| 0 | остановлен (или закончил играть) |
| 1 | играет |
| 2 | приостановлен |

### Пример

    music = soundplayer("song.mp3")
    soundplay music
    while soundstate(music) = 1
        pause 0.1
    endwhile
    print "playback ended"

### См. также

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
