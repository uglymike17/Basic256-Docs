---
title: "Norm"
sidebar_label: "Norm"
---

## Norm (Función)

### Formato

**norm** ( [vector](./arrays.md) )

devuelve [expresión_flotante](./floatexpressions.md).

### Descripción

Devuelve la longitud de un vector guardado en un [array](./arrays.md): la raíz cuadrada de la suma de los cuadrados de sus elementos, que es lo mismo que la raíz cuadrada de **v [dot](./dot.md) v**.

Sirve cualquier número de elementos, y la forma no importa: los elementos se leen en el orden en que están guardados, así que una fila, una columna o lo que devuelva [Mat Trn](./mat.md) cuentan todos como vectores.

La respuesta siempre es un número decimal, aunque salga entera, porque una raíz cuadrada no es un número entero salvo por casualidad.

**norm** da la longitud; **[unit](./unit.md)** da la dirección.

### Ejemplo

    print norm({3,4})
    print norm({2,3,6})
    print norm({0,0,0})

    # una longitud es la raíz cuadrada del producto escalar de un vector consigo mismo
    v = {1,2,3}
    print norm(v)
    print sqr(v dot v)

mostrará

    5.0
    7.0
    0.0
    3.74165738677
    3.74165738677

### Errores

| Error | Causa |
|----|----|
| 136 | El valor recibido no es un array. |
| 139 | A un elemento del vector nunca se le ha dado un valor. |

### Véase también

[Arrays](./arrays.md), [Cross](./cross.md), [Dot](./dot.md), [Sqr](./sqr.md), [Unit](./unit.md), [Operadores vectoriales](./vectoroperators.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.2     | Nuevo en esta versión  |
