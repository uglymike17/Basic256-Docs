---
title: "SoundPlayer"
sidebar_label: "SoundPlayer"
---

## SoundPlayer (Función)

### Formato

**soundplayer** ( *nombre_de_archivo* )\
**soundplayer** ( *url* )\
**soundplayer** ( *recurso* )\
**soundplayer** ( [array\[](./arrays.md)\] )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Construye una instancia de sonido **sin ponerla en marcha** y devuelve su *reproductor#*. Es el identificador que necesitas siempre que quieras dirigirte después a un sonido concreto: [SoundPlay](./soundplay.md), [SoundLength](./soundlength.md), [SoundSeek](./soundseek.md), [SoundPause](./soundpause.md) y compañía reciben todas este identificador entero.

A diferencia de [SoundPlay](./soundplay.md) con un argumento de cadena (que crea una instancia nueva en cada llamada), un reproductor es una única instancia reutilizable: ponerlo en marcha, pausarlo y detenerlo siempre se refiere al mismo sonido.

### Ejemplo

    music = soundplayer("song.mp3")
    soundplay music         # ponerlo en marcha
    pause 2.0
    soundpause music        # pausarlo
    pause 1.0
    soundplay music         # continuar desde donde se pausó
    soundwait music         # esperar al final

### Véase también

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
