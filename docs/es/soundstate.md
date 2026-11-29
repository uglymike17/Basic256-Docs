---
title: "SoundState"
sidebar_label: "SoundState"
---

## SoundState (Función)

### Formato

**soundstate** ( *reproductor#* )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve el estado de reproducción de una instancia de sonido. *reproductor#* es el identificador entero que devuelve [SoundPlayer](./soundplayer.md).

| Valor | Significado |
|-------|-------------------------------|
| 0 | detenido (o terminado) |
| 1 | reproduciéndose |
| 2 | en pausa |

### Ejemplo

    music = soundplayer("song.mp3")
    soundplay music
    while soundstate(music) = 1
        pause 0.1
    endwhile
    print "playback ended"

### Véase también

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
