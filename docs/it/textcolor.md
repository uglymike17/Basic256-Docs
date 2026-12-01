---
title: "TextColor"
sidebar_label: "TextColor"
---

## TextColor (Istruzione)

### Formato

**textcolor** colore\
**textcolor** ( colore )\
**textcolor** colore_testo, colore_sfondo\
**textcolor** ( colore_testo, colore_sfondo )\
**textcolor**

### Descrizione

Imposta il colore con cui [Print](./print.md) scrive nella finestra di testo.

I colori si indicano esattamente come per l'istruzione grafica [Color](./color.md): una costante di colore, un valore ARGB intero, la funzione [Rgb](./rgb.md), un nome di colore SVG in una stringa, o una stringa di cifre esadecimali che inizia con "\#". Così **textcolor** "yellow", "blue" si legge come suona (giallo su blu).

Con due argomenti il secondo colore viene dipinto **dietro i caratteri**, una striscia larga solo quanto il testo. Con un argomento qualunque sfondo impostato prima viene tolto, e i caratteri vengono disegnati su ciò che c'è dietro.

Per colorare *tutta* la finestra invece della striscia dietro i caratteri, usa [TextBackground](./textbackground.md).

Il testo già sullo schermo mantiene il colore con cui è stato scritto — **textcolor** si applica a ciò che viene stampato dopo, non a ciò che c'è già.

[Cls](./cls.md) cancella il testo e **mantiene** i colori, come ha sempre fatto una console, così un programma può cancellare lo schermo tutte le volte che vuole senza dover ridire che cosa desidera. Tutto torna normale all'avvio di un programma, quindi un programma non può mai lasciare la finestra al successivo in uno stato in cui il testo è invisibile.

Un programma che non chiama mai **textcolor** stampa con il normale colore del testo, che segue il tema chiaro o scuro.

**textcolor** da solo, senza alcun argomento, restituisce il colore a quel tema — nero con un tema chiaro e bianco con uno scuro — e toglie insieme qualunque sfondo. È il corrispettivo di [TextBackground](./textbackground.md) scritto da solo, ed è ciò che un programma dovrebbe usare per concludere: indicare un colore come `black` va bene solo per uno dei due temi, e sull'altro sarebbe invisibile.

### Esempio

    textcolor rgb(255,220,0), rgb(20,20,90)
    print " a yellow warning on navy "
    textcolor rgb(255,220,0)
    print "the background is cleared again by the one argument form"

    textcolor "white", "darkred"
    print " names work too "

    textcolor rgb(120,200,255)
    print "and the text already printed keeps its own colours"

    textcolor
    print "and this line is back to the theme's own colour"

### Vedi anche

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.3 | Nuovo in questa versione |
