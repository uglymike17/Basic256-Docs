---
title: "Hsv"
sidebar_label: "Hsv"
---

## Hsv (Función)

### Formato

**hsv** ( [tono](./numericexpressions.md), [saturación](./numericexpressions.md), [valor](./numericexpressions.md) )\
**hsv** ( [tono](./numericexpressions.md), [saturación](./numericexpressions.md), [valor](./numericexpressions.md), [alfa](./numericexpressions.md) )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve el valor ARGB de un color descrito por su tono, su saturación y su valor, en lugar de por la cantidad de rojo, verde y azul que contiene. El número que devuelve es el mismo tipo de color que da [Rgb](./rgb.md), así que puede usarse en cualquier lugar donde se use un color: en [Color](./color.md), [Clg](./clg.md), [ImageNew](./imagenew.md) y demás.

- **tono** es la posición en la rueda de colores, en grados de 0 a 360: 0 es rojo, 60 amarillo, 120 verde, 180 cian, 240 azul, 300 magenta y 360 vuelve a ser rojo.
- **saturación** es la intensidad del color, de 0 a 100: 0 es un gris y 100 es el color puro.
- **valor** es el brillo, de 0 a 100: 0 es negro sean cuales sean el tono y la saturación, y 100 es el máximo brillo del color.
- **alfa** es la opacidad, de 0 (totalmente transparente) a 100 (totalmente opaco). Si se omite, se usa 100.

Los cuatro pueden ser fracciones, así que el tono puede recorrer la rueda en pasos pequeños sin saltos. Un valor fuera de su intervalo provoca el error 141.

HSV es el más cómodo de los dos cuando un programa quiere recorrer colores en lugar de nombrar uno: contar el tono de 0 a 360 recorre todo el arco iris con un solo número, y bajar el valor oscurece un color sin cambiar qué color es.

Ten en cuenta que aquí el alfa es un porcentaje, como los otros tres, y no va de 0 a 255 como en [Rgb](./rgb.md): **hsv**(0, 100, 100, 50) es el mismo rojo semitransparente que **rgb**(255, 0, 0, 128).

### Ejemplo

    # una rueda de colores: el tono da la vuelta al círculo y la
    # saturación crece desde el gris del centro hasta el máximo en el borde
    fastgraphics
    clg black
    for r = 0 to 240 step 3
       for a = 0 to 359
          color hsv(a, r / 240 * 100, 100)
          circle 250 + r * cos(radians(a)), 250 - r * sin(radians(a)), 3
       next a
    next r
    refresh

dibuja\
![Hsv](@site/static/img/wiki/hsv.png)

### Véase también

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.3.0   | Nuevo en esta versión  |
