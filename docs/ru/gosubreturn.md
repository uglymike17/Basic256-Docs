---
title: "Gosub / Return"
sidebar_label: "Gosub / Return"
---

## Gosub / Return

### Формат

**gosub** [метка](./labelprogramsyntax.md)\
\
метка:\
[оператор(ы)](./programsyntax.md)\
**return**

### Описание

Переходит к указанной метке. Встретив оператор [Return](./return.md), программа продолжает работу со строки, следующей за Gosub. Из gosub можно вызывать другие gosub, но все переменные общие.

### Пример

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

выведет\

    HelloHello
    9

### См. также

[Goto](./goto.md), [Return](./return.md)

### Примечания

Начиная с версии 0.9.9.2 [Goto](./goto.md), [Gosub](./gosubreturn.md) и метки нельзя использовать в определениях [функций](./function.md) и [подпрограмм](./subroutine.md).
