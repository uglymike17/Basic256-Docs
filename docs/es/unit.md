---
title: "Unit"
sidebar_label: "Unit"
---

## Unit (Función)

### Formato

**unit** ( [vector](./arrays.md) )

devuelve un [array](./arrays.md).

### Descripción

Devuelve el mismo vector escalado a longitud uno: una dirección sin la distancia. Cada elemento del vector guardado en el [array](./arrays.md) se divide por la longitud del vector, que es lo que da **[norm](./norm.md)**.

La respuesta conserva la forma del vector recibido, y todos sus elementos son números decimales.

Es lo que necesita un programa siempre que algo deba moverse a una velocidad fija sin importar lo lejos que esté su objetivo: **unit** de la distancia entre dos puntos es un paso de exactamente uno hacia el objetivo, así que multiplicarlo por una velocidad avanza eso y nada más.

**unit** de un vector sin longitud —uno cuyos elementos son todos cero— es un error, porque no hay ninguna dirección que devolver. Donde pueda ocurrir, comprueba antes la longitud con **[norm](./norm.md)** o captura el error con [Try](./try.md).

### Ejemplo

    u = unit({3,4})
    print u[0,0]; ","; u[0,1]
    print norm(u)

    # mover ball_x, ball_y tres píxeles hacia target_x, target_y
    gap = {target_x - ball_x, target_y - ball_y}
    if norm(gap) > 0 then
       step = unit(gap)
       ball_x = ball_x + step[0,0] * 3
       ball_y = ball_y + step[0,1] * 3
    end if

mostrará

    0.6,0.8
    1.0

### Errores

| Error | Causa |
|----|----|
| 136 | El valor recibido no es un array. |
| 139 | A un elemento del vector nunca se le ha dado un valor. |
| 140 | El vector no tiene longitud, así que no tiene dirección. |

### Véase también

[Arrays](./arrays.md), [Cross](./cross.md), [Dot](./dot.md), [Norm](./norm.md), [Try](./try.md), [Operadores vectoriales](./vectoroperators.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.2     | Nuevo en esta versión  |
