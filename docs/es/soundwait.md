---
title: "SoundWait"
sidebar_label: "SoundWait"
---

## SoundWait (Instrucción)

### Formato

**soundwait**\
**soundwait** *reproductor#*

### Descripción

Bloquea el programa hasta que el sonido termina de reproducirse, manteniendo viva la aplicación (y el bucle de eventos del sistema de sonido), de modo que oirás el sonido hasta el final.

- **soundwait** sin argumento espera al último sonido reproducido.
- **soundwait** *reproductor#* espera a una instancia de sonido concreta, donde *reproductor#* es el identificador entero que devuelve [SoundPlayer](./soundplayer.md).

Una alternativa que no depende del sistema de sonido es `pause soundlength`, que detiene el programa durante la duración del fragmento mientras el reproductor suena en segundo plano.

### Ejemplo

    soundplay "song.mp3"
    print "waiting for the song to finish..."
    soundwait
    print "done."

### Véase también

[Pause](./pause.md), [Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
