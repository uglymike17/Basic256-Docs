---
title: "Dbcloseset"
sidebar_label: "Dbcloseset"
---

## DBCloseSet (Instrucción)

### Formato

**dbcloseset**\
**dbcloseset** ( )\
**dbcloseset** [número_de_base_de_datos](./integerexpressions.md)\
**dbcloseset** ( [número_de_base_de_datos](./integerexpressions.md) )\
**dbcloseset** [número_de_base_de_datos](./integerexpressions.md) , [número_de_conjunto_de_registros](./integerexpressions.md)\
**dbcloseset** ( [número_de_base_de_datos](./integerexpressions.md), [número_de_conjunto_de_registros](./integerexpressions.md) )

### Descripción

Cierra el conjunto de registros abierto con [DBOpenSet](./dbopenset.md).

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
