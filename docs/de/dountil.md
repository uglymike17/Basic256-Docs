---
title: "Dountil"
sidebar_label: "Dountil"
---

## Do / Until

### Format

**do**\
[Anweisung(en)](./programsyntax.md)\
**until** *boolescher_Ausdruck*

### Beschreibung

Führt die [Anweisung(en)](./programsyntax.md) in der do-Schleife aus, solange der *boolesche Ausdruck* falsch ist. Do / Until führt die Anweisungen einmal oder öfter aus. Die Prüfung findet jeweils statt, nachdem der Code in der Schleife ausgeführt wurde.

### Beispiel

    t = 1
    do
      print t
      t = t + 1
    until t > 5

gibt aus

    1
    2
    3
    4
    5

### Siehe auch

[For / Next](./fornext.md), [While / End While](./while.md)

### Neu in Version

0.9.4g
