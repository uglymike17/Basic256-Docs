---
title: "SoundID"
sidebar_label: "SoundID"
---

## SoundID (Función)

### Formato

**soundid**

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve el identificador del último sonido reproducido. Es el mismo identificador que devuelve [SoundPlayer](./soundplayer.md), pero permite obtener el de un sonido iniciado con la instrucción más sencilla [SoundPlay](./soundplay.md), para poder usarlo después con [SoundStop](./soundstop.md), [SoundLength](./soundlength.md) y las demás funciones que reciben un *reproductor#*.

### Ejemplo

    soundplay "song.mp3"
    music = soundid          # guardar el identificador de lo que acaba de empezar
    pause 2.0
    print soundposition(music)
    soundstop music

### Véase también

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
