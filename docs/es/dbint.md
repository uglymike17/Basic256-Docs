---
title: "Dbint"
sidebar_label: "Dbint"
---

## DBInt (Función)

### Formato

**dbint** ( [expresión_numérica](./numericexpressions.md) )\
**dbint** ( [número_de_base_de_datos](./integerexpressions.md) , [expresión_numérica](./numericexpressions.md) )\
**dbint** ( [número_de_base_de_datos](./integerexpressions.md) , [número_de_conjunto_de_registros](./integerexpressions.md) , [expresión_numérica](./numericexpressions.md) )\
**dbint** ( [expresión_cadena](./stringexpressions.md) )\
**dbint** ( [número_de_base_de_datos](./integerexpressions.md) , [expresión_cadena](./stringexpressions.md) )\
**dbint** ( [número_de_base_de_datos](./integerexpressions.md) , [número_de_conjunto_de_registros](./integerexpressions.md) , [expresión_cadena](./stringexpressions.md) )\
devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve un valor entero de la columna indicada, por número o por nombre, en la fila actual del conjunto de registros abierto. Si el campo es NULL, se devuelve el número entero 0. Para comprobar si es NULL puede usarse la función [DBNull](./dbnull.md).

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
| 0.9.9.22 | Se añadió el nombre o alias de la columna                |
