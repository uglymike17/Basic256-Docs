---
title: "Eof"
sidebar_label: "Eof"
---

## Eof (Función)

### Formato

eof\
eof()\
eof([número_de_archivo_abierto](./integerexpressions.md))

devuelve [expresión_booleana](./booleanexpressions.md)

### Descripción

Devuelve un indicador binario (verdadero/falso) que señala si se ha leído hasta el final del archivo (EOF, End Of File). Si no se indica el número de archivo, se usa el número cero (0).

Si el número de archivo abierto es un puerto serie (abierto con [OpenSerial](./openserial.md)), EOF devuelve verdadero cuando hay datos pendientes de recibir. EOF indica que estamos al final de los datos, pero con este tipo de fuente de datos pueden llegar datos nuevos en cualquier momento. Este comportamiento es distinto del de un archivo.

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|         |                                          |
|---------|------------------------------------------|
| 0.9.4   | Nuevo en esta versión                    |
| 1.1.4.0 | Se añadió la lógica del puerto serie     |
