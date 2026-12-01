---
title: "Key"
sidebar_label: "Key"
---

## Key (Funktion)

### Format

**key**\
**key**()\
**key**([Unicode_holen](./booleanexpressions.md))

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt sofort einen ganzzahligen Wert zurück, der der gerade gedrückten Taste entspricht (wenn das Argument fehlt oder falsch ist), oder die Unicode-Nummer des Zeichens, wenn das Argument wahr ist. Wurde seit dem letzten Aufruf der Funktion **key** keine Taste gedrückt, wird die Zahl null (0) zurückgegeben.

Im Unicode-Modus liefert die Funktion key keine Tasten wie Rücktaste, Escape, Pfeiltasten, Umschalt, Alt oder die Steuerungstasten. Sie liefert Groß- und Kleinbuchstaben.

### Hinweis

    if key = 47 then print key

zeigt nicht das gewünschte Ergebnis, weil key zweimal hintereinander aufgerufen wird und jedes Mal einen anderen Wert liefert. Dieser Code tut, was du willst:

    a = key
    if a = 47 then print a

### Teilliste der Tasten

|  |  |  |  |  |  |  |  |
|----|----|----|----|----|----|----|----|
| ESC=16777216 | Leertaste=32 |  |  |  |  |  |  |
| 0=48 | 1=49 | 2=50 | 3=51 | 4=52 | 5=53 | 6=54 | 7=55 |
| 8=56 | 9=57 |  |  |  |  |  |  |
| A=65 | B=66 | C=67 | D=68 | E=69 | F=70 | G=71 | H=72 |
| I=73 | J=74 | K=75 | L=76 | M=77 | N=78 | O=79 | P=80 |
| Q=81 | R=82 | S=83 | T=84 | U=85 | V=86 | W=87 | X=88 |
| Y=89 | Z=90 |  |  |  |  |  |  |
| Pfeil nach unten=16777237 | Pfeil nach oben=16777235 | Pfeil nach links=16777234 | Pfeil nach rechts=16777236 |  |  |  |  |

[Hier geht es zur vollständigen Liste der Tastenwerte](https://doc.qt.io/qt-6/qt.html#Key-enum)

### Beispiel

    #beliebige Tasten drücken
    loop:
    pause 1
    a = key
    print a+"  "+chr(a)
    goto loop

### Beispiel

    # Unicode-Buchstaben holen, bis du Strg+X drückst
    while true
        k = key(true)
        if k <> 0 then
            print k, chr(k)
            if k = 24 then exit while
        endif
        pause .1
    end while

### Siehe auch

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Versionsgeschichte

|          |                                                   |
|----------|---------------------------------------------------|
| 2.0.0.11 | Optionales Argument für Unicode-Zeichen hinzugefügt |
