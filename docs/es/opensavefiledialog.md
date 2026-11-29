---
title: "Opensavefiledialog"
sidebar_label: "Opensavefiledialog"
---

## OpenFileDialog (Función) y SaveFileDialog (Función)

### Formato

**openfiledialog** ( [mensaje](./stringexpressions.md), [ruta](./stringexpressions.md), [filtro](./stringexpressions.md) )\
**savefiledialog** ( [mensaje](./stringexpressions.md), [ruta](./stringexpressions.md), [filtro](./stringexpressions.md) )\
devuelve [nombre_de_archivo](./stringexpressions.md) o “” si no se eligió ningún archivo.

### Descripción

Muestra un cuadro de diálogo del sistema en el que el usuario puede elegir un archivo existente (abrir/guardar) o un nombre de archivo nuevo (guardar). La función tiene tres parámetros: 1) un mensaje que se muestra en la parte superior de la ventana del diálogo, 2) la ruta o el nombre de archivo en el que se abre el diálogo y 3) una cadena con filtros para tipos de archivo concretos.

Si la ruta es la cadena vacía ’’, se abre la carpeta actual. Los filtros se indican con el formato “nombre (\*.ext \*.ext…)”; si quieres varios filtros, sepáralos con dos puntos y coma.

#### - Ejemplo

    f = openfiledialog("",".","Images (*.png *.xpm *.jpg);;Text files (*.txt);;XML files (*.xml)")
    print f

### Permisos

Una ruta devuelta por cualquiera de estas funciones la eligió el usuario, y después
puede abrirse sin más preguntas aunque esté fuera de la carpeta del propio programa. Es
la forma limpia de que un programa trabaje con un archivo de otro lugar del ordenador.
Consulta [Permisos de archivos y carpetas](./filepermissions.md).

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Nuevo en la versión

2.0.0.6
