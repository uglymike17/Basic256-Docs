---
title: "Gosub / Return"
sidebar_label: "Gosub / Return"
---

## Gosub / Return

### Format

**gosub** [Sprungmarke](./labelprogramsyntax.md)\
\
Sprungmarke:\
[Anweisung(en)](./programsyntax.md)\
**return**

### Beschreibung

Springt zur angegebenen Sprungmarke. Trifft das Programm auf eine [Return](./return.md)-Anweisung, macht es in der Zeile nach dem Gosub weiter. Gosubs dürfen andere Gosubs aufrufen, aber alle Variablen werden gemeinsam benutzt.

### Beispiel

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

zeigt\

    HelloHello
    9

### Siehe auch

[Goto](./goto.md), [Return](./return.md)

### Hinweise

Seit Version 0.9.9.2 können [Goto](./goto.md), [Gosub](./gosubreturn.md) und Sprungmarken nicht in den Definitionen von [Function](./function.md) und [Subroutine](./subroutine.md) verwendet werden.
