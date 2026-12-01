---
title: "Printeron"
sidebar_label: "Printeron"
---

## PrinterOn (Anweisung)

### Format

**printeron**\
**printer on**

### Beschreibung

Schaltet das Drucken ein. Ist das Drucken eingeschaltet, zeichnen die Grafikbefehle [Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [Color](./color.md), [Imgload](./imgload.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md) und [Text](./text.md) auf die Druckseite statt in den Grafikbereich des Bildschirms. Auch [Graphheight](./graphheight.md), [Graphwidth](./graphwidth.md), [TextHeight](./textheight.md) und [TextWidth](./textwidth.md) liefern dann Angaben zur grafischen Druckseite.

Sind die Druckseiten fertig gezeichnet, schickt die Anweisung [printeroff](./printeroff.md) das Druckdokument an den gewählten Drucker oder in eine PDF-Datei. Gerät und Geräteoptionen werden unter Bearbeiten > Einstellungen auf der Registerkarte „Drucken“ eingerichtet.

### Beispiel

    printer on
    font "Arial", 20, 50
    for l = 0 to 10
       text 0,l*textheight(), "line " + l
    next l
    printer off

### Siehe auch

[Printercancel](./printercancel.md), [Printeroff](./printeroff.md), [Printeron](./printeron.md), [Printerpage](./printerpage.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.9.70 | Neu in dieser Version |
