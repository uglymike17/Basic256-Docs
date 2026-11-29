---
title: "Sound"
sidebar_label: "Sound"
---

## Sound (Instrucción)

### Formato

**sound** *frecuencia*, *duración*\
**sound** ( *frecuencia*, *duración* )\
**sound** [array\[](./arrays.md)\]\
**sound** ( [array\[](./arrays.md)\] )\
**sound** [{ frecuencia1, duración1, frecuencia2, duración2, ... }](./lists.md)\
**sound** *nombre_de_archivo*\
**sound** *url*\
**sound** *recurso*\
**sound** *reproductor#*

#### Sonidos polifónicos

**sound** [array\[,](./arrays.md)\]\
**sound** ( [array\[,](./arrays.md)\] )\
**sound** [{ { frecuencia1, duración1 }, { frecuencia2, duración2 }, ... }](./lists.md)

### Descripción

Reproduce un sonido por los altavoces del ordenador. La frecuencia se expresa en Hz y la duración en milisegundos (1000 en un segundo). También puede pasarse un array o una lista con frecuencias y duraciones. Así se eliminan los chasquidos entre sonidos cuando se reproducen varios seguidos.

Los arrays de una dimensión y las listas deben tener un número par de valores. Un array de dos dimensiones puede tener cualquier número de filas, pero debe tener dos columnas.

También puede pasarse el *nombre_de_archivo* o la *url* de un archivo multimedia, una cadena *recurso* de [SoundLoad](./soundload.md) o un *reproductor#* de [SoundPlayer](./soundplayer.md). **Sound** es la gemela bloqueante de [SoundPlay](./soundplay.md): los mismos argumentos, pero espera a que termine la reproducción antes de ejecutar la línea siguiente.

### Véase también

[Say](./say.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md), [Volume](./volume.md)

### Historial

|  |  |
|----|----|
| 0.9.5g | Se añadió el sonido en los sistemas LINUX |
| 0.9.5h | El sonido de Windows pasó a usar el dispositivo de sonido predeterminado |
| 1.99.99.55 | se añadieron las listas de dos dimensiones |
| 1.99.99.72 | se añadieron los sonidos polifónicos y el \[\] en las variables array pasa a ser obligatorio |
