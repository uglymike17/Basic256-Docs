---
title: "Typeof"
sidebar_label: "Typeof"
---

## TypeOf (Función)

### Formato

**typeof** ( expresión )\
**typeof** ( variable )\
devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve un número que representa el tipo del valor recibido.

| Valores devueltos |       |                          |
|-------------------|-------|--------------------------|
| Constante         | Valor | Tipo                     |
| TYPE_UNASSIGNED   | 0     | Variable sin asignar     |
| TYPE_INT          | 1     | Entero                   |
| TYPE_FLOAT        | 2     | Número decimal           |
| TYPE_STRING       | 3     | Cadena                   |
| TYPE_ARRAY        | 4     | Variable array           |
| TYPE_REF          | 5     | Referencia a una variable |
| TYPE_MAP          | 6     | Map                      |

### Ejemplo

    print typeof(a)
    print typeof(1)
    print typeof(42.345)
    print typeof("stuff")
    dim b(99)
    print typeof(b)

Mostrará algo parecido a

    0
    1
    2
    3
    4

### Véase también

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Historial

|           |                        |
|-----------|------------------------|
| 1.99.99.8 | Nuevo en esta versión  |
| 2.0.0.0   | Se añadió Map          |
