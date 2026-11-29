---
title: "Function"
sidebar_label: "Function"
---

## Function (Instrucción)

### Formato

**function** nombre_de_función ( [lista_de_variables_de_la_función](./functionvariablelist.md) )\
(tab)[instrucción(es)](./programsyntax.md)\
**end function**

### Descripción

Crea una función que recibe cero o más valores, los procesa y devuelve un valor. Una función puede devolver cadenas, enteros y números de coma flotante, y los devuelve ejecutando una instrucción [Return](./return.md) con un valor, o asignando un valor al nombre de la función y dejando que se ejecute la instrucción *End Function*. Todas las variables que se usan dentro de la función son locales a ella y no cambian los valores del código que la llama.

Las variables de la función son una lista de cero o más variables separadas por comas. Los arrays y las variables pueden pasarse por referencia con la definición [Ref](./ref.md).

Las funciones pueden definirse en cualquier lugar del programa, pero no dentro de otra función, de una [Subroutine](./subroutine.md) ni de un bloque de control ([If/Then](./if.md), [Do/Until](./do.md), …).

### Ejemplo

    print double("Hello")
    print double(9)
    print triple(3)
    end

    function double(a)
       double = a + a
    end function

    function triple(b)
       return b * 3
    end function

mostrará\

    HelloHello
    18
    9

### Véase también

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historial

|          |                                                  |
|----------|--------------------------------------------------|
| 0.9.9.1  | Nuevo en esta versión                            |
| 1.99.99. | Se eliminó el tipo de la variable/función        |
