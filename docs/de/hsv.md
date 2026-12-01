---
title: "Hsv"
sidebar_label: "Hsv"
---

## Hsv (Funktion)

### Format

**hsv** ( [Farbton](./numericexpressions.md), [Sättigung](./numericexpressions.md), [Wert](./numericexpressions.md) )\
**hsv** ( [Farbton](./numericexpressions.md), [Sättigung](./numericexpressions.md), [Wert](./numericexpressions.md), [Alpha](./numericexpressions.md) )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt den ARGB-Wert einer Farbe zurück, die durch Farbton, Sättigung und Hellwert beschrieben wird statt dadurch, wie viel Rot, Grün und Blau sie enthält. Die zurückgegebene Zahl ist dieselbe Art Farbe, die [Rgb](./rgb.md) liefert, und kann überall verwendet werden, wo eine Farbe stehen darf: in [Color](./color.md), [Clg](./clg.md), [ImageNew](./imagenew.md) und den anderen.

- **Farbton** ist die Stelle auf dem Farbkreis, in Grad von 0 bis 360: 0 ist Rot, 60 Gelb, 120 Grün, 180 Cyan, 240 Blau, 300 Magenta, und 360 ist wieder Rot.
- **Sättigung** ist die Kräftigkeit der Farbe, von 0 bis 100: 0 ist ein Grau und 100 die reine Farbe.
- **Wert** ist die Helligkeit, von 0 bis 100: 0 ist Schwarz, egal welcher Farbton und welche Sättigung, und 100 ist so hell, wie die Farbe werden kann.
- **Alpha** ist die Deckkraft, von 0 (ganz durchsichtig) bis 100 (ganz deckend). Wird es weggelassen, gilt 100.

Alle vier dürfen Bruchzahlen sein, sodass ein Farbton in kleinen Schritten ohne Sprünge um den Kreis wandern kann. Ein Wert außerhalb seines Bereichs löst Fehler 141 aus.

HSV ist die einfachere der beiden Arten, wenn ein Programm durch Farben wandern will, statt eine zu benennen: Zählt man den Farbton von 0 bis 360, durchläuft man mit einer einzigen Zahl den ganzen Regenbogen, und ein kleinerer Hellwert macht eine Farbe dunkler, ohne zu ändern, welche Farbe es ist.

Beachte, dass Alpha hier wie die anderen drei ein Prozentwert ist und nicht 0 bis 255 wie bei [Rgb](./rgb.md): **hsv**(0, 100, 100, 50) ist dasselbe halb durchsichtige Rot wie **rgb**(255, 0, 0, 128).

### Beispiel

    # ein Farbkreis: der Farbton läuft um den Kreis, und die
    # Sättigung wächst von Grau in der Mitte bis voll am Rand
    fastgraphics
    clg black
    for r = 0 to 240 step 3
       for a = 0 to 359
          color hsv(a, r / 240 * 100, 100)
          circle 250 + r * cos(radians(a)), 250 - r * sin(radians(a)), 3
       next a
    next r
    refresh

zeichnet\
![Hsv](@site/static/img/wiki/hsv.png)

### Siehe auch

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.3.0   | Neu in dieser Version |
