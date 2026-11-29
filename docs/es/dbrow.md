---
title: "Dbrow"
sidebar_label: "Dbrow"
---

## DBRow (Función)

### Formato

**dbrow**\
**dbrow** ( )\
**dbrow** ( [número_de_base_de_datos](./integerexpressions.md) )\
**dbrow** ( [número_de_base_de_datos](./integerexpressions.md) , [número_de_conjunto_de_registros](./integerexpressions.md) )

devuelve [expresión_booleana](./booleanexpressions.md)

### Descripción

Función que avanza el conjunto de registros a la fila siguiente. Devuelve verdadero si hay una fila y falso si se ha llegado al final del conjunto de registros.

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
