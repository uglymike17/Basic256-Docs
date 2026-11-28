---
title: "Printeron"
sidebar_label: "Printeron"
---

## PrinterOn (Instruction)

### Format

**printeron**\
**printer on**

### Description

Active l’impression. Une fois l’impression activée, les commandes graphiques [Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [Color](./color.md), [Imgload](./imgload.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md) et [Text](./text.md) dessinent sur la page de l’imprimante et non dans la zone graphique de l’écran. [Graphheight](./graphheight.md), [Graphwidth](./graphwidth.md), [TextHeight](./textheight.md) et [TextWidth](./textwidth.md) donnent elles aussi des informations sur la page graphique de l’imprimante.

Une fois les pages de l’imprimante dessinées, l’instruction [printeroff](./printeroff.md) envoie le document à l’imprimante choisie ou dans un fichier PDF. Le périphérique et ses options se règlent dans le menu Édition/Préférences de l’imprimante.

### Exemple

    printer on
    font "Arial", 20, 50
    for l = 0 to 10
       text 0,l*textheight(), "ligne " + l
    next l
    printer off

### Voir Aussi

[Printercancel](./printercancel.md), [Printeroff](./printeroff.md), [Printeron](./printeron.md), [Printerpage](./printerpage.md)

### Historique

|          |                |
|----------|----------------|
| 0.9.9.70 | Nouveau dans la version |
