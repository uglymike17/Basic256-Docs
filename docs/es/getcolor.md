---
title: "Getcolor"
sidebar_label: "Getcolor"
---

## GetColor (Función)

### Formato

getcolor\
getcolor()

devuelve [expresión_rgb](./rgb.md)

### Descripción

Devuelve el valor ARGB del color actual del lápiz de dibujo (el último fijado con la instrucción color). El valor ARGB se calcula con la fórmula ( (a \* 256 + r) \* 256 + g) \* 256 + b, donde alfa, rojo, verde y azul están entre 0 y 255. Un color con un alfa de 128 o más, lo que incluye todos los colores opacos, sale como un número negativo, igual que con [Rgb](./rgb.md), así que el valor puede devolverse tal cual a [Color](./color.md). Si el lápiz se ha puesto en CLEAR, se devuelve 0. Un programa empieza con un lápiz negro, -16777216.

### Ejemplo

    color red, blue
    print getcolor

mostrará

    -65536

### Véase también

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### Historial

|          |                                         |
|----------|-----------------------------------------|
| 0.9.5m   | Nuevo en esta versión                   |
| 0.9.9.28 | Pasa a devolver el valor ARGB           |
