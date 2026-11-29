---
title: "Readline"
sidebar_label: "Readline"
---

## Readline (Función)

### Formato

**readline**\
**readline** ( )\
**readline** ( [número_de_archivo_abierto](./integerexpressions.md) )

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Lee y devuelve la siguiente línea de un archivo abierto, **incluido el final de línea** que la termina. Al final del archivo devuelve la cadena vacía; usa [Eof](./eof.md) para saber cuándo se ha leído todo. Si no se indica el número de archivo, se usa el número cero (0).

En un archivo abierto con [Open](./open.md), el final de línea se devuelve como un único salto de línea, chr(10), sean cuales sean los finales de línea que use el archivo. Un archivo abierto con [Openb](./open.md) devuelve el final de línea exactamente como está guardado, así que una línea de un archivo de Windows termina en chr(13) + chr(10). La última línea de un archivo no tiene final de línea si el archivo no termina con uno.

Si muestras la línea tal cual, aparece una línea vacía después. Para quedarte solo con el texto, quita el final de línea con [Rtrim](./rtrim.md), que además quita los espacios del final de la línea, o con [Replace](./replace.md).

### Ejemplo

    open "lines.txt"
    reset
    writeline "one"
    write "two"
    seek 0
    a = readline
    b = readline
    print length(a) + " " + asc(right(a, 1)) + " " + length(b)
    print "[" + rtrim(a) + "]"
    close

mostrará

    4 10 3
    [one]

La primera línea es "one" con su final de línea, cuatro caracteres; la segunda no tiene final de línea porque el archivo no termina con uno.

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|     |     |
|-----|-----|
|     |     |
