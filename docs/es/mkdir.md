---
title: "Mkdir"
sidebar_label: "Mkdir"
---

## MkDir (Instrucción)

### Formato

**mkdir** [expresión_cadena](./stringexpressions.md)\
**mkdir** ( [expresión_cadena](./stringexpressions.md) )

### Descripción

Crea un directorio o carpeta en el directorio de trabajo actual. Si el directorio ya existe, no se muestra ningún error.

### Permisos

Se comprueba la carpeta que se crea. Una carpeta dentro de la carpeta del propio
programa se crea sin preguntar; una carpeta en otro lugar del ordenador pide permiso al
usuario, y la instrucción falla con `ERROR_PERMISSION` si se deniega. Consulta
[Permisos de archivos y carpetas](./filepermissions.md).

No existe la instrucción `rmdir` correspondiente para volver a borrar una carpeta; usa
[System](./system.md).

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|          |                        |
|----------|------------------------|
| 2.0.0.12 | Nuevo en esta versión  |
