---
title: "SoundPlayer"
sidebar_label: "SoundPlayer"
---

## SoundPlayer (Функция)

### Формат

**soundplayer** ( *имя_файла* )\
**soundplayer** ( *url* )\
**soundplayer** ( *ресурс* )\
**soundplayer** ( [массив\[](./arrays.md)\] )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Создаёт экземпляр звука, **не запуская его**, и возвращает его *номер_плеера*. Этот идентификатор нужен всякий раз, когда потом надо обратиться к конкретному звуку: [SoundPlay](./soundplay.md), [SoundLength](./soundlength.md), [SoundSeek](./soundseek.md), [SoundPause](./soundpause.md) и их собратья принимают этот целый идентификатор.

В отличие от [SoundPlay](./soundplay.md) со строковым аргументом (который при каждом вызове создаёт новый экземпляр), плеер — это один экземпляр для многократного использования: запуск, пауза и остановка всегда относятся к одному и тому же звуку.

### Пример

    music = soundplayer("song.mp3")
    soundplay music         # запустить
    pause 2.0
    soundpause music        # приостановить
    pause 1.0
    soundplay music         # продолжить с места паузы
    soundwait music         # дождаться конца

### См. также

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
