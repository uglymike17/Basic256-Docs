---
title: "Dountil"
sidebar_label: "Dountil"
---

## Do / Until

### Formato

**do**\
[istruzione/i](./programsyntax.md)\
**until** *espressione_booleana*

### Descrizione

Esegue le [istruzioni](./programsyntax.md) all'interno del ciclo do finché l'*espressione_booleana* è falsa. Do / Until esegue le istruzioni una o più volte. Il test viene fatto dopo ogni esecuzione del codice del ciclo.

### Esempio

    t = 1
    do
      print t
      t = t + 1
    until t > 5

visualizzerà

    1
    2
    3
    4
    5

### Vedi anche

[For / Next](./fornext.md), [While / End While](./while.md)

### Nuovo nella versione

0.9.4g
