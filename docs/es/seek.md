---
title: "Seek"
sidebar_label: "Seek"
---

## Seek (Instrucción)

### Formato

**seek** *posición*\
**seek** ( *posición* )\
**seek** [número_de_archivo_abierto](./integerexpressions.md), *posición*\
**seek** ( [número_de_archivo_abierto](./integerexpressions.md), *posición* )

### Descripción

Mueve la posición de lectura/escritura de un archivo abierto a un lugar concreto (desplazamiento en bytes desde el principio del archivo). Si no se indica el número de archivo, se usa el número cero (0).

En los puertos serie, la instrucción seek no está implementada.

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|         |                                  |
|---------|----------------------------------|
| 0.9.4   | Nuevo en esta versión            |
| 1.1.4.0 | Se añadió el puerto serie        |
