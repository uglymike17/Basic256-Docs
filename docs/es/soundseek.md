---
title: "SoundSeek"
sidebar_label: "SoundSeek"
---

## SoundSeek (Instrucción)

### Formato

**soundseek** *reproductor#*, *posición*

### Descripción

Lleva la posición de reproducción de una instancia de sonido a *posición* segundos desde el principio. *reproductor#* es el identificador entero que devuelve [SoundPlayer](./soundplayer.md); *posición* es una [expresión_numérica](./numericexpressions.md) en segundos (se admiten fracciones).

En algunos archivos multimedia puede no ser posible cambiar la posición justo cuando empieza la reproducción; en ese caso el intérprete espera un poco (hasta dos segundos) a que sea posible.

### Ejemplo

    music = soundplayer("song.mp3")
    soundplay music
    soundseek music, 30.0    # saltar al segundo 30
    print soundposition(music)

### Véase también

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
