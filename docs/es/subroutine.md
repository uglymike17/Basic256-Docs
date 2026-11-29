---
title: "Subroutine"
sidebar_label: "Subroutine"
---

## Subroutine (Instrucción)

### Formato

**subroutine** nombre_de_subrutina ( [lista_de_variables_de_la_función](./functionvariablelist.md) )\
(tab)[instrucción(es)](./programsyntax.md)\
**end subroutine**

### Descripción

Crea una subrutina (o subprograma) que recibe cero o más valores y los procesa. Una subrutina no devuelve ningún valor; simplemente hace lo que quieres que haga. La ejecución de una subrutina termina y el control vuelve al programa que la “[llamó](./call.md)” cuando se ejecuta una instrucción [Return](./return.md) o cuando se llega a la instrucción *End Subroutine*. Todas las variables usadas dentro de la subrutina que no se hayan declarado antes como [Global](./global.md) son locales a la subrutina y no cambian los valores del código que la llama.

Las variables de la subrutina son una lista de cero o más variables separadas por comas. Los arrays y las variables pueden pasarse por referencia con la definición [Ref](./ref.md).

Las subrutinas pueden definirse en cualquier lugar del programa, pero no dentro de otra [Function](./function.md), de otra [Subroutine](./subroutine.md) ni de un bloque de control ([If/Then](./if.md), [Do/Until](./dountil.md), …).

### Ejemplo

    # 100 círculos al azar
    clg
    for x = 1 to 100
       call draw()
    next x
    end

    function rnd(n)
       rnd = int(rand*n)
    end function

    subroutine draw()
       color rgb(rnd(256),rnd(256),rnd(256))
       circle rnd(graphwidth), rnd(graphheight), rnd(graphwidth/10)
    end subroutine

dibuja\
![Círculos](@site/static/img/wiki/en/subroutine_circle.png)

### Véase también

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historial

|         |                        |
|---------|------------------------|
| 0.9.9.1 | Nuevo en esta versión  |
