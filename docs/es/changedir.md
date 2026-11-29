---
title: "Changedir"
sidebar_label: "Changedir"
---

## Changedir (Instrucción)

### Formato

**changedir** [expresión_cadena](./stringexpressions.md)\
**changedir** ( [expresión_cadena](./stringexpressions.md) )

### Descripción

Cambia el directorio de trabajo actual a la ruta indicada en la [expresión](./expressions.md). En todos los sistemas (Windows incluido) se usa la barra normal (/) para separar las carpetas de una ruta completa.

### Permisos

Changedir en sí no se comprueba, y **no** amplía lo que un programa puede usar.
La carpeta en la que un programa puede leer y escribir se fija cuando el programa
arranca y no sigue al directorio de trabajo. Después de un `changedir` fuera de la
carpeta del propio programa, un nombre de archivo sin ruta se buscará en el nuevo
directorio de trabajo, y usarlo pedirá permiso al usuario como cualquier otro archivo
fuera de la carpeta del programa. Consulta [Permisos de archivos y carpetas](./filepermissions.md).

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|        |                        |
|--------|------------------------|
| 0.9.6r | Nuevo en esta versión  |
