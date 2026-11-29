---
title: "Dbnull"
sidebar_label: "Dbnull"
---

## DBNull (Función)

### Formato

**dbnull** ( [expresión_numérica](./numericexpressions.md) )\
**dbnull** ( [número_de_base_de_datos](./integerexpressions.md) , [expresión_numérica](./numericexpressions.md) )\
**dbnull** ( [número_de_base_de_datos](./integerexpressions.md) , [número_de_conjunto_de_registros](./integerexpressions.md) , [expresión_numérica](./numericexpressions.md) )\
**dbnull** ( [expresión_cadena](./stringexpressions.md) )\
**dbnull** ( [número_de_base_de_datos](./integerexpressions.md) , [expresión_cadena](./stringexpressions.md) )\
**dbnull** ( [número_de_base_de_datos](./integerexpressions.md) , [número_de_conjunto_de_registros](./integerexpressions.md) , [expresión_cadena](./stringexpressions.md) )\
devuelve [expresión_booleana](./booleanexpressions.md)

### Descripción

Devuelve [verdadero](./booleanexpressions.md) si la columna indicada, por número o por nombre, de la fila actual del conjunto de registros abierto es un valor NULL. Si el campo contiene un valor, se devuelve [falso](./booleanexpressions.md).

### Ejemplo

Consulta el ejemplo de uso en la página de [DBOpen](./dbopen.md).

### Véase también

*(Consulta el [índice](./start.md).)*

### Enlaces externos

Puedes encontrar más información sobre las bases de datos en general y sobre SQLite en particular en la [página de SQLite](http://sqlite.org) y en [SQL en Wikipedia](https://es.wikipedia.org/wiki/SQL).

### Historial

|          |                        |
|----------|------------------------|
| 0.9.9.23 | Nuevo en esta versión  |
