---
title: "SoundPosition"
sidebar_label: "SoundPosition"
---

## SoundPosition (Función)

### Formato

**soundposition** ( *reproductor#* )

devuelve [expresión_flotante](./floatexpressions.md)

### Descripción

Devuelve la posición de reproducción actual, en segundos, de una instancia de sonido. *reproductor#* es el identificador entero que devuelve [SoundPlayer](./soundplayer.md).

### Ejemplo

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    print "we are " + soundposition(music) + " seconds in"

### Véase también

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
