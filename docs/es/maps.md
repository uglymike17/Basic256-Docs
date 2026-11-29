---
title: "Maps"
sidebar_label: "Maps"
---

## Maps

Los maps, también llamados diccionarios en Python, se crean con la instrucción [Map](./map.md). Pueden contener datos numéricos o cadenas. Para acceder a un elemento concreto de un map se usan corchetes con la clave de tipo cadena asociada a ese elemento.

Puedes usar el operador de [longitud de array](./arraylength.md) \[?\] o la función [Length](./length.md).

Internamente, los maps se guardan en orden alfabético. Es fácil recorrer un map con la instrucción [For Next](./fornext.md).

    map grades

    grades['bob'] = 90
    grades['mary'] = 96
    grades['jimmy'] = 76

    total = 0
    foreach name in grades
        ? name, grades[name]
        total = total + grades[name]
    next name

    ? "the class average is", total/length(grades)

muestra

    bob           90
    jimmy         76
    mary          96
    the class average is        87.3333333333

### Historial

|         |                        |
|---------|------------------------|
| 2.0.0.0 | Nuevo en esta versión  |
