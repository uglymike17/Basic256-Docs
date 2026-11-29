---
title: "Dbclose"
sidebar_label: "Dbclose"
---

## DBClose (Instrucción)

### Formato

**dbclose**\
**dbclose** ( )\
**dbclose** [número_de_base_de_datos](./integerexpressions.md)\
**dbclose** ( [número_de_base_de_datos](./integerexpressions.md) )

### Descripción

Cierra un archivo de base de datos SQLite abierto. Las conexiones a bases de datos se numeran de 0 a 7. Si se omite el número de base de datos, se cierra la base de datos \#0.

### Ejemplo

Consulta el ejemplo de uso en la página de [DBOpen](./dbopen.md).

### Véase también

*(Consulta el [índice](./start.md).)*

### Enlaces externos

Puedes encontrar más información sobre las bases de datos en general y sobre SQLite en particular en la [página de SQLite](http://sqlite.org) y en [SQL en Wikipedia](https://es.wikipedia.org/wiki/SQL).

### Historial

|          |                                                          |
|----------|----------------------------------------------------------|
| 0.9.6y   | Nuevo en esta versión                                    |
| 0.9.9.19 | Se añadió la posibilidad de tener 8 conexiones a bases de datos |
