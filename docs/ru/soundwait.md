---
title: "SoundWait"
sidebar_label: "SoundWait"
---

## SoundWait (Оператор)

### Формат

**soundwait**\
**soundwait** *номер_плеера*

### Описание

Приостанавливает программу до окончания звука, при этом приложение (и цикл событий звуковой системы) продолжает работать — так что звук будет слышен до конца.

- **soundwait** без аргумента ждёт последний воспроизведённый звук.
- **soundwait** *номер_плеера* ждёт конкретный экземпляр звука; *номер_плеера* — целый идентификатор, который возвращает [SoundPlayer](./soundplayer.md).

Запасной вариант, не зависящий от звуковой подсистемы, — `pause soundlength`: программа ждёт столько, сколько длится запись, пока плеер играет в фоне.

### Пример

    soundplay "song.mp3"
    print "waiting for the song to finish..."
    soundwait
    print "done."

### См. также

[Pause](./pause.md), [Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
