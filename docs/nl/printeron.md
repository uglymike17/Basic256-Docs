---
title: "Printeron"
sidebar_label: "Printeron"
---

## PrinterOn (Opdracht)

### Formaat

**printeron**\
**printer on**

### Beschrijving

Zet het printen aan. Zolang het printen aan staat, tekenen de grafische opdrachten [Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [Color](./color.md), [Imgload](./imgload.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md) en [Text](./text.md) op de printerpagina en niet in het grafische deel van het scherm. Ook [Graphheight](./graphheight.md), [Graphwidth](./graphwidth.md), [TextHeight](./textheight.md) en [TextWidth](./textwidth.md) geven dan informatie over de printerpagina.

Zodra de printerpagina's klaar zijn, stuurt de opdracht [printeroff](./printeroff.md) het printdocument naar de gekozen printer of naar een PDF-bestand. De printer en zijn opties stel je in via het menu Aanpassen/Voorkeuren.

### Voorbeeld

    printer on
    font "Arial", 20, 50
    for l = 0 to 10
       text 0,l*textheight(), "line " + l
    next l
    printer off

### Zie ook

[Printercancel](./printercancel.md), [Printeroff](./printeroff.md), [Printeron](./printeron.md), [Printerpage](./printerpage.md)

### Geschiedenis

|          |                      |
|----------|----------------------|
| 0.9.9.70 | Nieuw in deze versie |
