---
title: "TextChar"
sidebar_label: "TextChar"
---

## TextChar (Funzione)

### Formato

**textchar** ( [colonna](./integerexpressions.md), [riga](./integerexpressions.md) )

### Descrizione

Restituisce, come stringa, il singolo carattere che si trova in una casella dello schermo a caratteri. Colonne e righe si contano da zero, nello stesso verso di [Locate](./locate.md).

È così che un programma rilegge ciò che è già disegnato — utile per un gioco che deve sapere che cosa c'è nella casella in cui sta per spostarsi, ed è la stessa idea di `SCREEN$` sullo ZX Spectrum o della lettura della memoria video su un Commodore 64. Una casella in cui non è stato stampato nulla contiene uno spazio.

Viene restituita una **stringa vuota** quando non c'è nulla da leggere:

- quando la colonna o la riga è fuori dallo schermo;
- quando la finestra non è uno schermo fisso, cioè quando non è stato usato [TextScreen](./textscreen.md), perché la normale finestra a scorrimento non ha caselle da leggere;
- quando il programma viene eseguito con `--silent`, che non ha alcuna finestra.

**textchar** legge lo schermo com'è *adesso*. Dopo che lo schermo è scorso, riporta ciò che si è spostato nella casella, non ciò che vi era stato stampato all'inizio.

### Esempio

    textscreen 20, 8
    textcolor rgb(255,220,0)

    locate 4, 2
    print "HELLO";

    print
    textcolor rgb(0,255,128)
    locate 0, 4
    print "the square at 4,2 holds [" + textchar(4,2) + "]"
    print "the square at 8,2 holds [" + textchar(8,2) + "]"
    print "a square that was never printed to holds [" + textchar(0,7) + "]"
    print "off the screen gives [" + textchar(99,99) + "]"

visualizzerà

    the square at 4,2 holds [H]
    the square at 8,2 holds [O]
    a square that was never printed to holds [ ]
    off the screen gives []

Rileggere un'intera riga è un ciclo sulle colonne:

    row$ = ""
    for c = 0 to 19
       row$ = row$ + textchar(c, 2)
    next c
    print "row 2 reads: " + row$

### Vedi anche

[Chr](./chr.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.3 | Nuovo in questa versione |
