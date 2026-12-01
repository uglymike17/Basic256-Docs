---
title: "Gosub / Return"
sidebar_label: "Gosub / Return"
---

## Gosub / Return

### Formato

**gosub** [etiqueta](./labelprogramsyntax.md)\
\
etiqueta:\
[instrução(ões)](./programsyntax.md)\
**return**

### Descrição

Salta para a etiqueta indicada. Quando encontra uma instrução [Return](./return.md), o programa continua na linha a seguir ao Gosub. Um gosub pode chamar outros gosubs, mas todas as variáveis são partilhadas.

### Exemplo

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

vai mostrar

    HelloHello
    9

### Ver também

[Goto](./goto.md), [Return](./return.md)

### Notas

Desde a versão 0.9.9.2, [Goto](./goto.md), [Gosub](./gosubreturn.md) e as etiquetas não podem ser usados dentro de definições de [Function](./function.md) e [Subroutine](./subroutine.md).
