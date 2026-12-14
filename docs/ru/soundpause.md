---
title: "SoundPause"
sidebar_label: "SoundPause"
---

## SoundPause (Оператор)

### Формат

**soundpause** *номер_плеера*

### Описание

Приостанавливает воспроизведение экземпляра звука; *номер_плеера* — целый идентификатор, который возвращает [SoundPlayer](./soundplayer.md). Позиция воспроизведения сохраняется; продолжить с того же места можно командой **soundplay** *номер_плеера*.

Отдельного оператора «продолжить» нет — [SoundPlay](./soundplay.md) с *номером_плеера* запускает остановленный плеер или продолжает приостановленный.

### Пример

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundpause music     # приостановить воспроизведение
    pause 1.0
    soundplay music      # продолжить с того же места

### См. также

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
