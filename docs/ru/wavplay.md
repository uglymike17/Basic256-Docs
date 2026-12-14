---
title: "Wavplay"
sidebar_label: "Wavplay"
---

## WAVplay (Оператор)

**Устарело.** Операторы WAV устарели. При выполнении любого из них выводится предупреждение — `WAVPLAY suite is obsolete. Use SOUND/SOUNDPLAY/SOUNDPLAYER instead`. Используйте вместо него [SoundPlay](./soundplay.md) — см. также [Sound](./sound.md) и [SoundPlayer](./soundplayer.md).

### Формат

**wavplay** [имя_файла](./stringexpressions.md)\
**wavplay** ( [имя_файла](./stringexpressions.md) )
**wavplay**

### Описание

Воспроизводит звуковой файл асинхронно (в фоне) или заново запускает ранее остановленный или приостановленный звуковой файл.

### Примечание

Начиная с версии 1.1.1.3 добавлена поддержка нескольких дополнительных типов звуковых файлов (в том числе mp3).

### См. также

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### История

|         |                                        |
|---------|----------------------------------------|
| 0.9.4   | Новое в этой версии |
| 1.1.1.3 | Переписано для поддержки большего числа форматов. |
