---
title: "SoundVolume"
sidebar_label: "SoundVolume"
---

## SoundVolume (Instrucción)

### Formato

**soundvolume** *reproductor#*, *volumen*\
**soundvolume** *recurso*, *volumen*

### Descripción

Establece el volumen de un sonido concreto, sin afectar a los demás sonidos ni al [Volume](./volume.md) general. *volumen* va de 0 (silencio) a 10 (volumen máximo); los valores fuera de ese intervalo se ajustan a él.

- **soundvolume** *reproductor#*, *volumen*: fija el volumen de una instancia de sonido concreta, donde *reproductor#* es el identificador entero que devuelve [SoundPlayer](./soundplayer.md).
- **soundvolume** *recurso*, *volumen*: fija el volumen por defecto de un recurso cargado con [SoundLoad](./soundload.md); todas las reproducciones futuras de ese recurso empiezan con ese volumen. Si no hay ningún recurso cargado con ese identificador, se provoca ERROR_SOUNDRESOURCE.

### Ejemplo

    quiet$ = soundload("bounce.mp3")
    soundvolume quiet$, 3      # las próximas reproducciones de este recurso suenan bajo
    soundplay quiet$

    music = soundplayer("song.mp3")
    soundplay music
    soundvolume music, 8       # solo esta instancia

### Véase también

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [Volume](./volume.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
