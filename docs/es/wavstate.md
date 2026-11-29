---
title: "Wavstate"
sidebar_label: "Wavstate"
---

## WAVstate (Función)

**Obsoleta.** Las instrucciones WAV están obsoletas. Al ejecutar una se muestra un aviso: `WAVPLAY suite is obsolete. Use SOUND/SOUNDPLAY/SOUNDPLAYER instead`. Usa en su lugar [SoundState](./soundstate.md).

### Formato

**wavstate**\
**wavstate** ( )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve el estado de reproducción del archivo de audio actual cargado con [WAVplay](./wavplay.md).

|       |             |
|-------|-------------|
| Estado | Descripción |
| 0     | Detenido    |
| 1     | Reproduciéndose |
| 2     | En pausa    |

### Véase también

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Historial

|  |  |
|--|--|
| 1.1.1.3 | Nuevo en esta versión |
