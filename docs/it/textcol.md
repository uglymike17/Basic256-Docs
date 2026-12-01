---
title: "TextCol"
sidebar_label: "TextCol"
---

## TextCol (Funzione)

### Formato

**textcol**\
**textcol** ( )

### Descrizione

Restituisce la colonna in cui scriverà il prossimo [Print](./print.md), contando da zero.

Riporta dove il *programma* sta per stampare, non dove potresti aver cliccato con il mouse nella finestra. È questo che rende

    locate textcol, textrow

un'istruzione che non fa assolutamente nulla: rimette il cursore esattamente dov'era già.

Letta insieme a [TextRow](./textrow.md), permette a un programma di annotare un punto, stampare altrove e tornarci:

    c = textcol
    r = textrow
    locate 0, 20
    print "a message at the foot of the window";
    locate c, r

:::note
Tutti gli argomenti di un [Print](./print.md) vengono calcolati prima che uno qualsiasi arrivi alla finestra, quindi **textcol** dentro un [Print](./print.md) riporta la posizione com'era *prima* che quel [Print](./print.md) iniziasse, non mentre avanza lungo la riga. Se vuoi sapere dove è finita una riga, leggi **textcol** nella riga successiva.
:::

### Esempio

    textfont "Courier New", 12
    cls

    locate 12, 3
    print "some text";
    print
    print "that print started at column " + textcol + " ... "

    locate 12, 3
    print "and textcol now reads " + textcol + " after locate"

### Vedi anche

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.3 | Nuovo in questa versione |
