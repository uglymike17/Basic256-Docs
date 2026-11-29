---
title: "SoundFade"
sidebar_label: "SoundFade"
---

## SoundFade (Instrucción)

### Formato

**soundfade** *reproductor#*, *volumen*, *segundos*\
**soundfade** *reproductor#*, *volumen*, *segundos*, *retraso*\
**soundfade** *recurso*, *volumen*, *segundos*, *retraso*

### Descripción

Cambia poco a poco el volumen de un sonido hasta un nuevo *volumen* objetivo a lo largo de *segundos*, con la opción de esperar *retraso* segundos antes de que empiece el fundido. Tanto *segundos* como *retraso* están en segundos y pueden tener decimales.

- *reproductor#* es el identificador entero que devuelve [SoundPlayer](./soundplayer.md).
- *recurso* es un identificador de [SoundLoad](./soundload.md); el fundido se programa y se aplica la próxima vez que se reproduzca ese recurso.
- *volumen* es el nivel objetivo, de 0 (silencio) a 10 (máximo); los valores fuera de ese intervalo se ajustan a él.

Si tanto *segundos* como *retraso* son menores que unos 25 ms, el cambio se aplica al momento, exactamente como con [SoundVolume](./soundvolume.md). Con la forma de tres argumentos, el fundido empieza sin retraso.

### Ejemplo

    music = soundplayer("song.mp3")
    soundvolume music, 0
    soundplay music
    soundfade music, 10, 3.0        # subir al máximo en 3 segundos
    # ... más tarde ...
    soundfade music, 0, 2.0, 5.0    # al cabo de 5s, bajar hasta el silencio en 2s

### Véase también

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundLoop](./soundloop.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [Volume](./volume.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
