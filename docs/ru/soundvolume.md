---
title: "SoundVolume"
sidebar_label: "SoundVolume"
---

## SoundVolume (Оператор)

### Формат

**soundvolume** *номер_плеера*, *громкость*\
**soundvolume** *ресурс*, *громкость*

### Описание

Задаёт громкость отдельного звука, не затрагивая другие звуки и общую громкость [Volume](./volume.md). *громкость* — от 0 (тишина) до 10 (полная громкость); значения вне этого диапазона ограничиваются.

- **soundvolume** *номер_плеера*, *громкость* — задаёт громкость конкретного экземпляра звука; *номер_плеера* — целый идентификатор, который возвращает [SoundPlayer](./soundplayer.md).
- **soundvolume** *ресурс*, *громкость* — задаёт громкость по умолчанию для ресурса, загруженного через [SoundLoad](./soundload.md); каждое последующее воспроизведение этого ресурса начинается с этой громкостью. Если ресурс с таким дескриптором не загружен, возникает ошибка ERROR_SOUNDRESOURCE.

### Пример

    quiet$ = soundload("bounce.mp3")
    soundvolume quiet$, 3      # последующие воспроизведения этого ресурса тихие
    soundplay quiet$

    music = soundplayer("song.mp3")
    soundplay music
    soundvolume music, 8       # только этот экземпляр

### См. также

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [Volume](./volume.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
