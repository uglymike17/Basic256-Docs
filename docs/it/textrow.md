---
title: "TextRow"
sidebar_label: "TextRow"
---

## TextRow (Funzione)

### Formato

**textrow**\
**textrow** ( )

### Descrizione

Restituisce la riga in cui scriverà il prossimo [Print](./print.md), contando da zero.

Come [TextCol](./textcol.md), riporta dove il *programma* sta per stampare, non dove potresti aver cliccato nella finestra, quindi

    locate textcol, textrow

lascia il cursore esattamente dov'era già.

Nella normale finestra di testo il numero di riga cresce man mano che la finestra si riempie, e una riga è una riga stampata — ciò che ottieni da un [Print](./print.md) che termina senza punto e virgola — e non una riga spezzata per stare nella larghezza. Il numero significa quindi la stessa cosa che l'a capo automatico sia attivo o no.

In una finestra fissata da [TextScreen](./textscreen.md) la riga non può mai superare l'altezza dello schermo meno uno. Quando lo schermo è pieno resta sull'ultima riga e lo schermo scorre in su sotto di essa.

### Esempio

    textfont "Courier New", 12
    cls

    print "line one"
    print "line two"
    print "the next print will go on row " + textrow

    locate 0, 10
    print "after locate 0,10 textrow is " + textrow

    # annota un punto, vai altrove e tornaci
    c = textcol
    r = textrow
    locate 0, 15
    print "away down here";
    locate c, r
    print "...back where we were"

### Vedi anche

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextScreen](./textscreen.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.3 | Nuovo in questa versione |
