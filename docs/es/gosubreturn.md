---
title: "Gosub / Return"
sidebar_label: "Gosub / Return"
---

## Gosub / Return

### Formato

**gosub** [etiqueta](./labelprogramsyntax.md)\
\
etiqueta:\
[instrucción(es)](./programsyntax.md)\
**return**

### Descripción

Salta a la etiqueta indicada. Al llegar a una instrucción [Return](./return.md), el programa continúa en la línea que sigue al Gosub. Un gosub puede llamar a otros gosubs, pero todas las variables son compartidas.

### Ejemplo

    a$ = "Hello"
    gosub double
    print a$
    b = 3
    gosub triple
    print b
    end

    double:
    a$ = a$ + a$
    return

    triple:
    b = b * 3
    return

mostrará\

    HelloHello
    9

==== Véase también ====
[Goto](./goto.md), [Return](./return.md)

### Notas

Desde la versión 0.9.9.2, [Goto](./goto.md), [Gosub](./gosubreturn.md) y las etiquetas no pueden usarse dentro de las definiciones de [Function](./function.md) y [Subroutine](./subroutine.md).
