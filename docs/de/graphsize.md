---
title: "Graphsize"
sidebar_label: "Graphsize"
---

## Graphsize (Anweisung)

### Format

**graphsize** [Grafikbreite](./integerexpressions.md), [Grafikhöhe](./integerexpressions.md)\
**graphsize** ( [Grafikbreite](./integerexpressions.md), [Grafikhöhe](./integerexpressions.md) )\
**graphsize** [Grafikbreite](./integerexpressions.md), [Grafikhöhe](./integerexpressions.md), [Skalierung](./floatexpressions.md)\
**graphsize** ( [Grafikbreite](./integerexpressions.md), [Grafikhöhe](./integerexpressions.md), [Skalierung](./floatexpressions.md) )

### Beschreibung

Ändert die Größe des Grafikfensters und zeichnet die BASIC256-Anwendung neu.

Grafikbreite und Grafikhöhe legen die Größe der Zeichenfläche in Pixeln fest. Ist einer der beiden Werte null oder negativ, wird die Standardgröße 500 mal 500 verwendet.

Die optionale Skalierung vergrößert die Darstellung der Zeichenfläche auf dem Bildschirm, ohne ihre Größe zu ändern. Mit graphsize 200, 150, 3 zeichnet das Programm weiterhin auf einer Fläche von 200 mal 150, [Graphwidth](./graphwidth.md) gibt also 200 zurück und der Punkt 199, 149 ist immer noch die untere rechte Ecke, aber das Fenster ist 600 mal 450 groß, und jedes Pixel erscheint als Block von 3 mal 3. Auch die Mausfunktionen ([Mousex](./mousex.md), [Mousey](./mousey.md), [Clickx](./clickx.md), [Clicky](./clicky.md)) melden Positionen auf der Fläche von 200 mal 150, ein Programm muss also nie selbst durch die Skalierung teilen. Bruchzahlen sind erlaubt: 1.5 zeigt die Fläche anderthalbmal so groß, 0.5 in halber Größe. Ohne Skalierung gilt dasselbe wie mit Skalierung 1. Die Skalierung darf nicht null sein.

Eine negative Skalierung stellt die Anzeige zusätzlich auf den Kopf (um 180 Grad gedreht) und vergrößert sie um den Betrag der Zahl; -1 zeigt das Bild also gedreht in normaler Größe. Zeichenkoordinaten und Mauspositionen bleiben unverändert.

Die Skalierung wird mit dem im Menü Ansicht gewählten „Zoom des Grafikfensters“ kombiniert: Eine Skalierung von 2 bei einem Zoom von 2:1 wird viermal so groß angezeigt. Ein Programm kann die Skalierung setzen, aber den Zoom des Benutzers weder lesen noch ändern.

### Beispiel

Eine kleine Leinwand, groß angezeigt, für grobe Pixelkunst:

    graphsize 32, 32, 12
    clg white
    color red
    rect 8, 8, 16, 16
    color black
    plot 12, 13
    plot 19, 13
    line 12, 20, 19, 20
    print graphwidth + " x " + graphheight

gibt\
32 x 32\
aus und zeigt die Zeichnung von 32 mal 32 in einem Fenster von 384 mal 384 (beim Zoom 1:1 im Menü Ansicht).

Mauspositionen bleiben auf der Zeichenfläche, egal wie die Skalierung ist:

    graphsize 100, 100, 4
    clg
    color blue
    while true
        if clickb then
            circle clickx, clicky, 3
            print clickx + ", " + clicky
            clickclear
        end if
    end while

Ein Klick in die Mitte des Fensters von 400 mal 400 gibt 50, 50 aus.

Eine negative Skalierung zeigt dieselbe Zeichnung gedreht:

    graphsize 200, 100, -2
    clg
    color green
    text 10, 10, "Upside down"

### Siehe auch

[Clg](./clg.md), [FastGraphics](./fastgraphics.md), [Graphheight](./graphheight.md), [Graphsize](./graphsize.md), [Graphwidth](./graphwidth.md), [Mousex](./mousex.md), [Mousey](./mousey.md), [Refresh](./refresh.md)

### Versionsgeschichte

|       |                |
|-------|----------------|
| 0.9.3 | Neu in dieser Version |
