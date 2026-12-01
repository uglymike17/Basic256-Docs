---
title: "Print"
sidebar_label: "Print"
---

## Print (Anweisung)

### Format

**print** [Ausdruck](./expressions.md) \[ ; \]\
**?** [Ausdruck](./expressions.md) \[ ; \]\
**print** [Ausdruck](./expressions.md) ,[Ausdruck](./expressions.md)…\
**?** [Ausdruck](./expressions.md) ,[Ausdruck](./expressions.md)…

### Beschreibung

Schreibt Text in das Textfenster und hängt einen Zeilenumbruch an. Stehen mehrere Ausdrücke, durch Kommas getrennt, in einer print-Anweisung, werden sie in linksbündigen Spalten von 14 Zeichen Breite ausgegeben.

Steht am Ende der Anweisung das optionale Semikolon, wird kein Zeilenumbruch angehängt. Das Unterdrücken des Zeilenumbruchs gibt es nur bei print mit einem einzigen Ausdruck.

### Beispiel

    print "all one"
    ? "some";
    print "more"
    for t = 1 to 10
        ? t, t*2
    next t

gibt aus:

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

### Siehe auch

[?](./print.md), [Cls](./cls.md), [Print](./print.md)

### Versionsgeschichte

|       |                                                                 |
|-------|-----------------------------------------------------------------|
| 2.0.0 | Spaltenausgabe (Komma) und ‚?‘ als Abkürzung hinzugefügt        |
