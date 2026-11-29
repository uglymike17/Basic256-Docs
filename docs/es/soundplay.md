---
title: "SoundPlay"
sidebar_label: "SoundPlay"
---

## SoundPlay (Instrucción)

### Formato

**soundplay** *nombre_de_archivo*\
**soundplay** *url*\
**soundplay** *recurso*\
**soundplay** *reproductor#*\
**soundplay** [array\[](./arrays.md)\]\
**soundplay** [{ frecuencia1, duración1, frecuencia2, duración2, ... }](./lists.md)

### Descripción

Crea una instancia de sonido, la pone en marcha y vuelve enseguida, sin esperar a que termine la reproducción. Acepta cuatro tipos de argumento:

1. una cadena *recurso* de [SoundLoad](./soundload.md): suena desde los bytes en memoria
2. un *nombre_de_archivo* o una *url*: el archivo se lee directamente del disco o de la red
3. un *reproductor#* de [SoundPlayer](./soundplayer.md): pone en marcha (o reanuda, si está en pausa) esa instancia existente
4. un array o una lista de parejas frecuencia/duración: reproduce tonos generados (consulta [Sound](./sound.md))

[Sound](./sound.md) es la gemela bloqueante de **soundplay**: los mismos argumentos, pero espera a que termine la reproducción antes de ejecutar la línea siguiente.

**Nota:** cada **soundplay** con un argumento de cadena crea una instancia de sonido *nueva* con un identificador nuevo. Si lo disparas en un bucle, las instancias se van acumulando, hasta 100; a partir de ahí se provoca ERROR_TOOMANYSOUNDS. Reproducir mediante un *reproductor#* de [SoundPlayer](./soundplayer.md) reutiliza en cambio la misma instancia.

### Ejemplo

    res$ = soundload("bounce.mp3")
    soundplay res$          # vuelve enseguida
    print "playing..."
    soundwait               # esperar hasta que termine

### Véase también

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
