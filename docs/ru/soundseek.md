---
title: "SoundSeek"
sidebar_label: "SoundSeek"
---

## SoundSeek (Оператор)

### Формат

**soundseek** *номер_плеера*, *позиция*

### Описание

Перемещает позицию воспроизведения экземпляра звука на *позиция* секунд от начала. *номер_плеера* — целый идентификатор, который возвращает [SoundPlayer](./soundplayer.md); *позиция* — [числовое_выражение](./numericexpressions.md) в секундах (допускаются дробные).

Для некоторых медиафайлов перемотка может быть недоступна в самый момент начала воспроизведения; тогда интерпретатор немного ждёт (до двух секунд), пока она не станет доступна.

### Пример

    music = soundplayer("song.mp3")
    soundplay music
    soundseek music, 30.0    # перейти на 30 секунд вперёд
    print soundposition(music)

### См. также

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
