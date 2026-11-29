---
title: "SoundLoad"
sidebar_label: "SoundLoad"
---

## SoundLoad (Función)

### Formato

**soundload** ( *nombre_de_archivo* )\
**soundload** ( *url* )\
**soundload** ( *frecuencia*, *duración* )\
**soundload** ( [array\[](./arrays.md)\] )

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Crea de antemano un recurso de sonido reutilizable, sin reproducirlo. El archivo se lee entero en memoria (o se descarga la URL) **una sola vez**, los bytes se guardan bajo un identificador y ese identificador se devuelve como cadena. No se reproduce nada ni se crea ninguna instancia de reproductor.

La cadena de recurso devuelta puede pasarse a [Sound](./sound.md), [SoundPlay](./soundplay.md) o [SoundPlayer](./soundplayer.md), de modo que no haya que volver a leer o descargar el mismo sonido cada vez. Es la herramienta adecuada para un efecto de sonido que se dispara una y otra vez en el bucle de un juego, o para una URL que no quieres volver a descargar. El precio es que los bytes se quedan en memoria.

- **soundload(** *nombre_de_archivo* **)**: carga desde la ruta de un archivo local.
- **soundload(** *url* **)**: carga desde una URL http, https o ftp.
- **soundload(** *frecuencia*, *duración* **)**: genera un recurso de tono (frecuencia en Hz, duración en milisegundos). También se acepta un array de parejas frecuencia/duración.

Si el archivo no se encuentra o no se puede descargar, se devuelve una cadena vacía y se provoca ERROR_SOUNDFILE.

### Ejemplo

    boing$ = soundload("bounce.mp3")
    for n = 1 to 3
        soundplay boing$    # suena directamente desde la RAM cada vez
        pause 1.0
    next n

### Véase también

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
