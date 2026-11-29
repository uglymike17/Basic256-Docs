---
title: "SoundLoop"
sidebar_label: "SoundLoop"
---

## SoundLoop (Instrucción)

### Formato

**soundloop** *reproductor#*, *veces*\
**soundloop** *recurso*, *veces*\
**soundloop** *veces*

### Descripción

Establece cuántas veces se repetirá un sonido.

- **soundloop** *reproductor#*, *veces*: fija el número de repeticiones de una instancia de sonido, donde *reproductor#* es el identificador entero que devuelve [SoundPlayer](./soundplayer.md).
- **soundloop** *recurso*, *veces*: fija el número de repeticiones por defecto de un recurso cargado con [SoundLoad](./soundload.md); todas las reproducciones futuras de ese recurso lo usan.
- **soundloop** *veces*: se aplica al último sonido reproducido.

Un valor de *veces* de 1 reproduce el sonido una vez (el valor por defecto). Un valor de 2 lo reproduce dos veces, etc. Un valor de **0 repite el sonido indefinidamente** hasta que se detenga con [SoundStop](./soundstop.md).

Fija el número de repeticiones antes de empezar la reproducción (o en un recurso antes de reproducirlo).

### Ejemplo

    beat = soundplayer("drum.wav")
    soundloop beat, 0        # repetir para siempre
    soundplay beat
    pause 10.0
    soundstop beat

### Véase también

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
