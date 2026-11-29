---
title: "Elementos de un map"
sidebar_label: "Elementos de un map"
---

## Elementos de un map

### Formato

**map** \[ [clave](./stringexpressions.md) \]

### Descripción

Una vez indicado con la instrucción [Map](./map.md) que una variable es un map, puedes asignar y leer valores del map usando corchetes con la clave dentro.

Las claves deben ser valores o expresiones de cadena. Si usas un entero o un número de coma flotante como clave, se convierte en cadena. Las claves distinguen mayúsculas de minúsculas: "Ann" y "ann" son dos claves distintas.

Leer una clave que no está en el map es el error 126, "Map key has not been assigned a value", igual que leer una variable a la que nunca se ha asignado nada (cómo se notifica depende de la preferencia "Tratamiento de variables sin asignar al ejecutar"). Para preguntar si una clave está, usa **in**: *clave* **in** *map* es verdadero cuando el map tiene esa clave y falso cuando no, y nunca detiene el programa. [Assigned](./assigned.md) da la misma respuesta.

### Ejemplo

    map ages
    ages["Ann"] = 12
    ages["Cy"] = 9
    if "Bob" in ages then
        print "Bob is " + ages["Bob"]
    else
        print "Bob is not in the map"
    end if
    print "Ann" in ages

muestra

    Bob is not in the map
    1

Antes de BASIC256 2.3.2, **in** y **assigned** también provocaban el error 126 con una clave que no estaba.

### Véase también

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)
