---
title: "SoundLength"
sidebar_label: "SoundLength"
---

## SoundLength (Función)

### Formato

**soundlength**\
**soundlength** ( *reproductor#* )

devuelve [expresión_flotante](./floatexpressions.md)

### Descripción

Devuelve la duración en segundos de un sonido.

- **soundlength** sin argumento devuelve la duración del último sonido reproducido.
- **soundlength(** *reproductor#* **)** devuelve la duración de una instancia de sonido concreta, donde *reproductor#* es el identificador entero que devuelve [SoundPlayer](./soundplayer.md).

En algunos archivos multimedia la duración puede no estar disponible justo al empezar la reproducción; en ese caso el intérprete espera un poco (hasta dos segundos) a que el archivo la dé.

### Ejemplo

    soundplay "song.mp3"
    print "this song is " + soundlength + " seconds long"

### Véase también

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundWait](./soundwait.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
