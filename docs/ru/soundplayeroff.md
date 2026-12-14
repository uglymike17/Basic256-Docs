---
title: "SoundPlayerOff"
sidebar_label: "SoundPlayerOff"
---

## SoundPlayerOff (Оператор)

### Формат

**soundplayeroff** *номер_плеера*\
**soundplayeroff**

### Описание

Превращает плеер, созданный через [SoundPlayer](./soundplayer.md), обратно в обычный звук: он останавливается и освобождается, так что убирается автоматически, как любой закончившийся звук, а не хранится для повторного использования. *номер_плеера* — целый идентификатор, который возвращает [SoundPlayer](./soundplayer.md); без аргумента используется последний воспроизведённый звук.

Используйте его, чтобы освободить ненужный плеер, не выключая всю звуковую систему (сравните с кодом 3 в [SoundSystem](./soundsystem.md), который освобождает всё).

### Пример

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundplayeroff music     # остановить и освободить этот плеер

### См. также

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md), [SoundSystem](./soundsystem.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
