---
title: "Writeline"
sidebar_label: "Writeline"
---

## Writeline (Instrucción)

### Formato

**writeline** [expresión_cadena](./stringexpressions.md)\
**writeline** ( [expresión_cadena](./stringexpressions.md) )\
**writeline** [número_de_archivo_abierto](./integerexpressions.md), [expresión_cadena](./stringexpressions.md)\
**writeline** ( [número_de_archivo_abierto](./integerexpressions.md), [expresión_cadena](./stringexpressions.md) )

### Descripción

Escribe la [expresión_cadena](./stringexpressions.md) seguida de un final de línea en un archivo abierto, en la posición del puntero del archivo, y lleva el puntero justo detrás de lo escrito. Si no se indica el número de archivo, se usa el número cero (0).

[Open](./open.md) pone el puntero del archivo al principio, así que escribir en un archivo que ya tiene texto lo sobrescribe desde el principio. Para añadir líneas detrás del texto que ya hay, lleva antes el puntero al final con **seek size** (consulta [Seek](./seek.md) y [Size](./size.md)). Para tirar el texto antiguo y empezar de nuevo, usa [Reset](./reset.md).

En un archivo abierto con [Open](./open.md), el final de línea es el que usa el sistema operativo: en Windows son dos caracteres, un retorno de carro y un salto de línea; en los demás, un solo salto de línea.

### Ejemplo

    open "list.txt"
    reset
    writeline "apples"
    writeline "bread"
    close

    open "list.txt"
    # sin este seek, writeline escribiría encima de "apples"
    seek size
    writeline "cheese"
    seek 0
    while not eof
       print rtrim(readline)
    end while
    close

mostrará

    apples
    bread
    cheese

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|       |                        |
|-------|------------------------|
| 0.9.4 | Nuevo en esta versión  |
