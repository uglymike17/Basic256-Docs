---
title: "Size"
sidebar_label: "Size"
---

## Size (Función)

### Formato

**size**\
**size ( )**\
**size** ( [número_de_archivo_abierto](./integerexpressions.md) )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve la longitud, en bytes, de un archivo abierto. Si no se indica el número de archivo, se usa el número cero (0).

En un puerto serie, size devuelve el número de bytes recibidos que todavía no se han leído. Puede servir para dimensionar un array que guarde los datos recibidos o para asegurarse de que ha llegado un número determinado de bytes.

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|         |                                  |
|---------|----------------------------------|
| 0.9.4   | Nuevo en esta versión            |
| 1.1.4.0 | Se añadió el puerto serie        |
