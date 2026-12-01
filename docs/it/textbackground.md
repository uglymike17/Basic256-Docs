---
title: "TextBackground"
sidebar_label: "TextBackground"
---

## TextBackground (Istruzione)

### Formato

**textbackground** colore\
**textbackground** ( colore )\
**textbackground**

### Descrizione

Colora **tutta** la finestra di testo, invece della sola striscia dietro i caratteri.

Il colore si indica esattamente come per l'istruzione grafica [Color](./color.md): una costante di colore, un valore ARGB intero, la funzione [Rgb](./rgb.md), un nome di colore SVG in una stringa, o una stringa di cifre esadecimali che inizia con "\#".

È questo che ricrea l'aspetto di una vecchia console — bianco su verde scuro, ambra su nero, bianco su arancione. Anche le righe in cui non è stato stampato nulla vengono colorate, e il cursore di testo segue il colore del testo, così resta visibile su uno sfondo scuro.

**textbackground** da solo, senza colore, restituisce la finestra al tema.

Conviene avere chiara la differenza rispetto a [TextColor](./textcolor.md) con due argomenti:

    textcolor "white", "darkblue"     # una striscia blu solo dietro i caratteri
    textbackground "darkblue"         # tutta la finestra è blu

[Cls](./cls.md) cancella il testo e mantiene il colore, così un programma può cancellare lo schermo tutte le volte che vuole senza dover ridire che cosa desidera. La finestra torna al tema all'avvio di un programma, quindi un programma non può mai lasciarla al successivo in uno stato in cui il testo è invisibile.

### Esempio

    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    textfont "Courier New", 14
    cls

    print "BASIC-256 TERMINAL"
    print "=================="
    print
    print "the whole window is green on black,"
    print "including the rows nothing was printed to."
    print
    print "cls keeps the colours."

### Vedi anche

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.3 | Nuovo in questa versione |
