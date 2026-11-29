---
title: "Open"
sidebar_label: "Open"
---

## Open y Openb (Instrucción)

### Formato

**open** [nombre_de_archivo](./stringexpressions.md)\
**open**([nombre_de_archivo](./stringexpressions.md))\
**open** [número_de_archivo_abierto](./integerexpressions.md), [nombre_de_archivo](./stringexpressions.md)\
**open**([número_de_archivo_abierto](./integerexpressions.md), [nombre_de_archivo](./stringexpressions.md))\
**openb** [nombre_de_archivo](./stringexpressions.md)\
**openb**([nombre_de_archivo](./stringexpressions.md))\
**openb** [número_de_archivo_abierto](./integerexpressions.md), [nombre_de_archivo](./stringexpressions.md)\
**openb**([número_de_archivo_abierto](./integerexpressions.md), [nombre_de_archivo](./stringexpressions.md))

### Descripción

Abre un archivo para leer y escribir. El [nombre_de_archivo](./stringexpressions.md) se indica como cadena y puede ser una ruta absoluta o relativa. Si no se indica el número de archivo, se usa el número cero (0).\
Openb abre el archivo en modo “binario seguro”. Esta forma de abrir se recomienda para los archivos en los que se usan las instrucciones [Readbyte](./readbyte.md) y [Writebyte](./writebyte.md) para leer y escribir.

### Nota

BASIC256 puede tener hasta 8 archivos abiertos a la vez. Los archivos se numeran de 0 a 7. Abrir un archivo con un número que ya está en uso por otro archivo abierto cierra ese archivo.

### Permisos

Se comprueba el archivo que se abre. Un archivo de la carpeta del propio programa, o
de debajo de ella, se abre sin preguntar; un archivo de otro lugar del ordenador pide
permiso al usuario, y la instrucción falla con `ERROR_PERMISSION` si se deniega. La
decisión se toma aquí y una sola vez: las instrucciones que después leen o escriben en
el archivo abierto no se vuelven a comprobar. Una ruta que viene de
[OpenFileDialog o SaveFileDialog](./opensavefiledialog.md) la eligió el usuario y se
abre sin más preguntas. Consulta [Permisos de archivos y carpetas](./filepermissions.md).

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|       |                                                  |
|-------|--------------------------------------------------|
| 0.9.? | se añadió openb para abrir archivos binarios     |
