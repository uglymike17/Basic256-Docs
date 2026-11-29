---
title: "Freefile"
sidebar_label: "Freefile"
---

## Freefile (Función)

### Formato

**freefile**\
**freefile** ( )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

BASIC256 permite tener varios archivos abiertos a la vez. La función **freefile** devuelve un [número_de_archivo_abierto](./integerexpressions.md) libre que puedes usar en el siguiente [Open](./open.md) u [Openb](./open.md). Cuando se cierra un archivo, **freefile** devuelve ese [número_de_archivo_abierto](./integerexpressions.md) a la lista de números de archivo disponibles y puede volver a darlo.

### Ejemplo

    # copiar un archivo binario en otro
    k = 0
    source = freefile
    openb source,"file.pdf"
    dest = freefile
    openb dest,"file_copy.pdf"
    reset dest
    while not eof(source)
       writebyte dest, readbyte(source)
       k++
    end while
    close dest
    close source
    print k + " bytes copied."

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.9.17 | Nuevo en esta versión  |
