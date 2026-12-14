---
title: "SoundLength"
sidebar_label: "SoundLength"
---

## SoundLength (Функция)

### Формат

**soundlength**\
**soundlength** ( *номер_плеера* )

возвращает [дробное_выражение](./floatexpressions.md)

### Описание

Возвращает длину (продолжительность) звука в секундах.

- **soundlength** без аргумента возвращает длину последнего воспроизведённого звука.
- **soundlength(** *номер_плеера* **)** возвращает длину конкретного экземпляра звука; *номер_плеера* — целый идентификатор, который возвращает [SoundPlayer](./soundplayer.md).

Для некоторых медиафайлов продолжительность может быть неизвестна в самый момент начала воспроизведения; тогда интерпретатор немного ждёт (до двух секунд), пока медиафайл её не сообщит.

### Пример

    soundplay "song.mp3"
    print "this song is " + soundlength + " seconds long"

### См. также

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundWait](./soundwait.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
