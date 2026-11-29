---
title: "Writebyte"
sidebar_label: "Writebyte"
---

## Writebyte (Instrucción)

### Formato

**writebyte** *byte*\
**writebyte** ( *byte* )\
**writebyte** [número_de_archivo_abierto](./integerexpressions.md), *byte*\
**writebyte** ( [número_de_archivo_abierto](./integerexpressions.md), *byte* )

### Descripción

Escribe un byte (un número de 8 bits) al final de un archivo abierto. Si no se indica el número de archivo, se usa el número cero (0).\
El archivo debe abrirse con la instrucción [Openb](./open.md) para que no se haga la conversión ASCII de CR/LF.

### Ejemplo

Consulta el ejemplo de [readbyte](./readbyte.md)

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|     |     |
|-----|-----|
|     |     |
