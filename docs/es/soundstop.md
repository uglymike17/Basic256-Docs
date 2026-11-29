---
title: "SoundStop"
sidebar_label: "SoundStop"
---

## SoundStop (Instrucción)

### Formato

**soundstop** *reproductor#*

### Descripción

Detiene la reproducción de una instancia de sonido, donde *reproductor#* es el identificador entero que devuelve [SoundPlayer](./soundplayer.md). A diferencia de [SoundPause](./soundpause.md), no se conserva la posición de reproducción: volver a reproducir la instancia empieza desde el principio.

### Ejemplo

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundstop music
    soundplay music      # vuelve a empezar desde el principio

### Véase también

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundWait](./soundwait.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
