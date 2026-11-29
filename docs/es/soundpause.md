---
title: "SoundPause"
sidebar_label: "SoundPause"
---

## SoundPause (Instrucción)

### Formato

**soundpause** *reproductor#*

### Descripción

Pone en pausa la reproducción de una instancia de sonido, donde *reproductor#* es el identificador entero que devuelve [SoundPlayer](./soundplayer.md). Se conserva la posición de reproducción; continúa desde el mismo punto con **soundplay** *reproductor#*.

No hay una instrucción "reanudar" aparte: [SoundPlay](./soundplay.md) con un *reproductor#* pone en marcha un reproductor detenido o reanuda uno en pausa.

### Ejemplo

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundpause music     # congelar la reproducción
    pause 1.0
    soundplay music      # continuar donde se quedó

### Véase también

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
