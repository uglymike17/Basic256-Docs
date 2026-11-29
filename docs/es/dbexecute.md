---
title: "Dbexecute"
sidebar_label: "Dbexecute"
---

## DBExecute (Instrucción)

### Formato

**dbexecute** [sentencia_sql](./stringexpressions.md)\
**dbexecute** ( [sentencia_sql](./stringexpressions.md) )\
**dbexecute** [número_de_base_de_datos](./integerexpressions.md) , [sentencia_sql](./stringexpressions.md)\
**dbexecute** ( [número_de_base_de_datos](./integerexpressions.md) , [sentencia_sql](./stringexpressions.md) )

### Descripción

Ejecuta la sentencia SQL contenida en la expresión de cadena sobre el archivo de base de datos SQLite abierto. Esta instrucción no crea un conjunto de registros.

### Ejemplo

Consulta el ejemplo de uso en la página de [DBOpen](./dbopen.md).

### Permisos

El SQL normal se pasa a la base de datos tal cual. Dos sentencias nombran un archivo
propio y se comprueban antes de ejecutarse: `ATTACH DATABASE`, que abre un segundo
archivo de base de datos, y `VACUUM INTO`, que escribe una copia de la base de datos
en un archivo nuevo. Un archivo de la carpeta del propio programa se usa sin preguntar;
uno de otro lugar pide permiso al usuario.

`ATTACH DATABASE ':memory:'` no necesita ningún archivo y siempre está permitido. Un
nombre escrito como URI `file:`, o construido con una expresión en lugar de escrito
como texto, se rechaza directamente, porque no se puede saber qué abriría antes de
que la sentencia se ejecute. Consulta [Permisos de archivos y carpetas](./filepermissions.md).

### Véase también

*(Consulta el [índice](./start.md).)*

### Enlaces externos

Puedes encontrar más información sobre las bases de datos en general y sobre SQLite en particular en la [página de SQLite](http://sqlite.org) y en [SQL en Wikipedia](https://es.wikipedia.org/wiki/SQL).

### Historial

|          |                                                          |
|----------|----------------------------------------------------------|
| 0.9.6y   | Nuevo en esta versión                                    |
| 0.9.9.19 | Se añadió la posibilidad de tener 8 conexiones a bases de datos |
