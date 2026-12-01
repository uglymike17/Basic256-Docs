---
title: "Gosub / Return"
sidebar_label: "Gosub / Return"
---

## Gosub / Return

### Formato

**gosub** [etichetta](./labelprogramsyntax.md)\
\
etichetta:\
[istruzione/i](./programsyntax.md)\
**return**

### Descrizione

Salta all'etichetta indicata. Quando incontra un'istruzione [Return](./return.md), il programma continua alla riga dopo il Gosub. Un gosub può chiamare altri gosub, ma tutte le variabili sono condivise.

### Esempio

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

visualizzerà

    HelloHello
    9

### Vedi anche

[Goto](./goto.md), [Return](./return.md)

### Note

Dalla versione 0.9.9.2 [Goto](./goto.md), [Gosub](./gosubreturn.md) e le etichette non possono essere usati nelle definizioni di [Function](./function.md) e [Subroutine](./subroutine.md).
