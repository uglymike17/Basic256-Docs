---
title: "Kill"
sidebar_label: "Kill"
---

## Kill (Instrucción)

### Formato

**kill** [nombre_de_archivo](./stringexpressions.md)\
**kill** ( [nombre_de_archivo](./stringexpressions.md) )\

### Descripción

Borra del sistema el archivo indicado en [nombre_de_archivo](./stringexpressions.md).

### Permisos

Se comprueba el archivo que se borra. Un archivo de la carpeta del propio programa, o
de debajo de ella, se borra sin preguntar; uno de otro lugar del ordenador pide permiso
al usuario, y la instrucción falla con `ERROR_PERMISSION` si se deniega. Consulta
[Permisos de archivos y carpetas](./filepermissions.md).

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial
