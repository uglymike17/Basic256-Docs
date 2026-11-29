---
title: "Reset"
sidebar_label: "Reset"
---

## Reset (Instrucción)

### Formato

**reset**\
**reset()**\
**reset**([número_de_archivo_abierto](./integerexpressions.md))

### Descripción

Vacía un archivo abierto. Se pierden todos los datos guardados en el archivo. Si no se indica el número de archivo, se usa el número cero (0).

En los puertos serie, la instrucción reset no está implementada.

### Permisos

Reset no se comprueba. Vacía un archivo que [Open](./open.md) ya ha abierto, y el
permiso para ese archivo se decidió al abrirlo. Consulta [Permisos de archivos y carpetas](./filepermissions.md).

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|         |                                  |
|---------|----------------------------------|
| 1.1.4.0 | Se añadió el puerto serie        |
