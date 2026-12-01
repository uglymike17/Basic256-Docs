---
title: "Print"
sidebar_label: "Print"
---

## Print (Istruzione)

### Formato

**print** [espressione](./expressions.md) \[ ; \]\
**?** [espressione](./expressions.md) \[ ; \]\
**print** [espressione](./expressions.md) ,[espressione](./expressions.md)…\
**?** [espressione](./expressions.md) ,[espressione](./expressions.md)…

### Descrizione

Scrive del testo nella finestra di testo e va a capo. Se in una stessa istruzione print ci sono più espressioni separate da virgole, vengono stampate in colonne di 14 caratteri allineate a sinistra.

Se il punto e virgola facoltativo è messo alla fine dell'istruzione, non si va a capo. Si può evitare di andare a capo solo con un print di una sola espressione.

### Esempio

    print "all one"
    ? "some";
    print "more"
    for t = 1 to 10
        ? t, t*2
    next t

visualizzerà:

    all one
    somemore
    1             2
    2             4
    3             6
    4             8
    5             10
    6             12
    7             14
    8             16
    9             18
    10            20

### Vedi anche

[?](./print.md), [Cls](./cls.md), [Print](./print.md)

### Cronologia

|       |                                                       |
|-------|-------------------------------------------------------|
| 2.0.0 | Aggiunti l’output in colonne (virgola) e la scorciatoia “?” |
