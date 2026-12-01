---
title: "Printeron"
sidebar_label: "Printeron"
---

## PrinterOn (Istruzione)

### Formato

**printeron**\
**printer on**

### Descrizione

Attiva la stampa. Con la stampa attiva, i comandi grafici [Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [Color](./color.md), [Imgload](./imgload.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md) e [Text](./text.md) disegnano sulla pagina della stampante e non nella finestra grafica dello schermo. Anche [Graphheight](./graphheight.md), [Graphwidth](./graphwidth.md), [TextHeight](./textheight.md) e [TextWidth](./textwidth.md) danno informazioni sulla pagina grafica della stampante.

Una volta disegnate le pagine, l'istruzione [printeroff](./printeroff.md) invia il documento alla stampante scelta o a un file PDF. Il dispositivo e le sue opzioni si configurano dal menu Modifica > Preferenze, scheda Stampa.

### Esempio

    printer on
    font "Arial", 20, 50
    for l = 0 to 10
       text 0,l*textheight(), "line " + l
    next l
    printer off

### Vedi anche

[Printercancel](./printercancel.md), [Printeroff](./printeroff.md), [Printeron](./printeron.md), [Printerpage](./printerpage.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.9.70 | Nuovo in questa versione |
