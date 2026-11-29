---
title: "Assigned"
sidebar_label: "Assigned"
---

## Assigned (Instrucción)

### Formato

**assigned**([Variable](./variables.md))\
**assigned**([Variable_array\[i](./arrayelements.md)\])\
**assigned**([Variable_array\[fila, col](./arrayelements.md)\])\
**assigned**([Variable_map\[clave](./mapelements.md)\])

devuelve [expresión_booleana](./booleanexpressions.md)

### Descripción

Devuelve verdadero si a esta variable, elemento de array o elemento de map se le ha asignado un valor, y falso si no se le ha asignado o si [Unassign](./unassign.md) lo ha borrado. Nunca detiene el programa, así que es la forma de comprobar una variable antes de leerla. En un map indica si la clave está en el map, igual que [*clave* in *map*](./mapelements.md). Un elemento de un array creado con [Dim](./dim.md) está asignado, porque DIM lo rellena con 0.

### Ejemplo

    a = 5
    print assigned(a)
    print assigned(b)
    dim c(3)
    print assigned(c[1])
    unassign c[1]
    print assigned(c[1])
    map ages
    ages["Ann"] = 12
    print assigned(ages["Ann"])
    print assigned(ages["Bob"])

muestra

    1
    0
    1
    0
    1
    0

### Véase también

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.0.0.0 | Nuevo en esta versión  |
| 2.3.2   | Una clave que no está en el map devuelve falso en lugar de provocar el error 126, "Map key has not been assigned a value" |
