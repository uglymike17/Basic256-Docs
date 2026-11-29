---
title: "Write"
sidebar_label: "Write"
---

## Write (Instrucción)

### Formato

**write** [expresión_cadena](./stringexpressions.md)\
**write** ( [expresión_cadena](./stringexpressions.md) )\
**write** [número_de_archivo_abierto](./integerexpressions.md), [expresión_cadena](./stringexpressions.md)\
**write** ( [número_de_archivo_abierto](./integerexpressions.md), [expresión_cadena](./stringexpressions.md) )

### Descripción

Escribe la [expresión_cadena](./stringexpressions.md) en un archivo abierto, en la posición del puntero del archivo, y lleva el puntero justo detrás de lo escrito. No se añade ningún final de línea ni ningún espacio, así que un **write** siguiente continúa en la misma línea; usa [Writeline](./writeline.md) para terminar una línea. Si no se indica el número de archivo, se usa el número cero (0).

[Open](./open.md) pone el puntero del archivo al principio, así que escribir en un archivo que ya tiene texto lo sobrescribe desde el principio. Usa antes **seek size** para añadir al final (consulta [Seek](./seek.md) y [Size](./size.md)), o [Reset](./reset.md) para vaciar el archivo.

### Ejemplo

    open "scores.txt"
    reset
    write "Ann 18 "
    write "Bob 25"
    seek 0
    print readline
    close

mostrará

    Ann 18 Bob 25

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|     |     |
|-----|-----|
|     |     |
