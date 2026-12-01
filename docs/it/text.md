---
title: "Text"
sidebar_label: "Text"
---

## Text (Istruzione)

### Formato

**text** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_stringa](./stringexpressions.md)\
**text** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_stringa](./stringexpressions.md) )

### Descrizione

Dipinge una stringa di testo nella finestra grafica in [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), usando il colore e il carattere correnti.

Le coordinate possono essere numeri interi o frazioni. Sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra.

### Esempio

    color grey
    rect 0,0,graphwidth,graphheight
    color red
    font "Times New Roman",18,50
    text 10,100,"This is Times New Roman"
    color darkgreen
    font "Tahoma",28,100
    text 10,200,"This is BOLD!"

disegna\
![fonttext.png](@site/static/img/wiki/en/fonttext.png)

### Vedi anche

[Font](./font.md), [Text](./text.md), [TextHeight](./textheight.md), [TextWidth](./textwidth.md), [Window](./window.md)

### Cronologia

|       |                |
|-------|----------------|
| 0.9.4 | Nuovo in questa versione |
