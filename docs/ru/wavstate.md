---
title: "Wavstate"
sidebar_label: "Wavstate"
---

## WAVstate (Функция)

**Устарело.** Операторы WAV устарели. При выполнении любого из них выводится предупреждение — `WAVPLAY suite is obsolete. Use SOUND/SOUNDPLAY/SOUNDPLAYER instead`. Используйте вместо него [SoundState](./soundstate.md).

### Формат

**wavstate**\
**wavstate** ( )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает состояние воспроизведения текущего звукового файла, загруженного через [WAVplay](./wavplay.md).

|       |             |
|-------|-------------|
| Состояние | Описание |
| 0     | Остановлен  |
| 1     | Играет      |
| 2     | Приостановлен |

### См. также

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### История

|         |                 |
|---------|-----------------|
| 1.1.1.3 | Новое в этой версии |
