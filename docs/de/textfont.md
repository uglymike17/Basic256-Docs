---
title: "TextFont"
sidebar_label: "TextFont"
---

## TextFont (Anweisung)

### Format

**textfont** [Schriftname](./stringexpressions.md)\
**textfont** [Schriftname](./stringexpressions.md), [Schriftgröße_in_Punkt](./floatexpressions.md)\
**textfont** [Schriftname](./stringexpressions.md), [Schriftgröße_in_Punkt](./floatexpressions.md), [Schriftstärke](./floatexpressions.md)\
**textfont** [Schriftname](./stringexpressions.md), [Schriftgröße_in_Punkt](./floatexpressions.md), [Schriftstärke](./floatexpressions.md), [kursiv](./booleanexpressions.md)

Jede der obigen Formen kann auch mit den Argumenten in Klammern geschrieben werden.

### Beschreibung

Legt die Schrift fest, mit der [Print](./print.md) im Textfenster schreibt. Die Argumente sind dieselben wie bei der Grafikanweisung [Font](./font.md).

Die Größe ist in Punkt (1/72 Zoll). Die Stärke reicht von 1 bis 100 – Leicht ist etwa 25, Normal 50 und Fett 75. Das vierte Argument ist wahr für kursiv. Weggelassene Argumente behalten ihre gewöhnlichen Werte.

**textfont ""** – ein leerer Name – kehrt zu der in den Einstellungen gewählten Schrift zurück, mit der das Fenster beginnt.

[Cls](./cls.md) behält die Schrift, und beim Start eines Programms kehrt die Schrift zu der aus den Einstellungen zurück.

:::warning
**textfont "monospace" funktioniert unter Windows nicht.** Die allgemeinen Familiennamen werden dort nicht aufgelöst, und stattdessen kommt eine *proportionale* Schrift zurück; `iiii` und `MMMM` werden dann unterschiedlich breit, und nichts steht untereinander. Verlange eine echte Schriftfamilie mit Namen: **"Courier New"** gibt es unter Windows und macOS, und unter Linux wird sie auf eine Schrift fester Breite abgebildet.
:::

:::note
Im normalen Textfenster ist eine Spalte ein *Zeichen*; um Spalten auszurichten oder mit [Locate](./locate.md) einen Kasten zu zeichnen, braucht man deshalb eine Schrift fester Breite. [TextScreen](./textscreen.md) beseitigt das Problem ganz – auf einem festen Bildschirm stehen die Zeichen in einem Raster, egal welche Schrift gewählt ist, und **textfont** legt dann nur Familie, Stärke und Neigung fest; die Größe wird ignoriert, weil nur eine Größe passt.
:::

### Beispiel

    textfont "Courier New", 12
    print "fixed width, so these line up:"
    print "iiii MMMM"
    print "MMMM iiii"
    print

    textfont "Times New Roman", 16, 75
    print "bold serif at 16 point"

    textfont "Courier New", 12, 50, true
    print "italic again"

    textfont ""
    print "and back to the font set in Preferences"

### Siehe auch

[Cls](./cls.md), [Font](./font.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.3     | Neu in dieser Version |
