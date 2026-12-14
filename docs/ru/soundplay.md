---
title: "SoundPlay"
sidebar_label: "SoundPlay"
---

## SoundPlay (Оператор)

### Формат

**soundplay** *имя_файла*\
**soundplay** *url*\
**soundplay** *ресурс*\
**soundplay** *номер_плеера*\
**soundplay** [массив\[](./arrays.md)\]\
**soundplay** [{ частота1, длительность1, частота2, длительность2, ... }](./lists.md)

### Описание

Создаёт экземпляр звука, запускает его и сразу возвращает управление, не дожидаясь окончания воспроизведения. Принимает аргументы четырёх видов:

1. строку *ресурс* от [SoundLoad](./soundload.md) — играет из байтов в памяти
2. обычное *имя_файла* или *url* — медиафайл читается прямо с диска или из сети
3. *номер_плеера* от [SoundPlayer](./soundplayer.md) — запускает (или продолжает, если он приостановлен) этот существующий экземпляр
4. массив или список пар частота/длительность — играет генерируемые тоны (см. [Sound](./sound.md))

[Sound](./sound.md) — блокирующий двойник **soundplay**: аргументы те же, но он ждёт окончания воспроизведения, прежде чем выполнится следующая строка.

**Примечание:** каждый вызов **soundplay** со строковым аргументом создаёт *новый* экземпляр звука с новым идентификатором. Если вызывать его в цикле, экземпляры будут накапливаться — до 100, после чего возникает ошибка ERROR_TOOMANYSOUNDS. Воспроизведение через *номер_плеера* от [SoundPlayer](./soundplayer.md) вместо этого повторно использует один и тот же экземпляр.

### Пример

    res$ = soundload("bounce.mp3")
    soundplay res$          # сразу возвращает управление
    print "playing..."
    soundwait               # ждать, пока звук не закончится

### См. также

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
