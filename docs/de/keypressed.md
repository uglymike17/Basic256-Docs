---
title: "KeyPressed"
sidebar_label: "KeyPressed"
---

## KeyPressed (Funktion)

### Format

**keypressed** ( [Ausdruck](./expressions.md) )

gibt [boolescher_Ausdruck](./booleanexpressions.md) oder [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Die Funktion KeyPressed gibt wahr oder falsch zurück, je nachdem, ob eine Taste gerade gedrückt ist, oder sie gibt die Anzahl der gerade gedrückten Tasten zurück. Anders als die Funktion [key](./key.md), die den Tastaturpuffer leert, tut KeyPressed das nicht. So lassen sich viel reaktionsschnellere Spiele und andere Anwendungen der Tastatur bauen.

Eine Liste gängiger Tastencodes findest du bei der Funktion [key](./key.md), eine vollständige Liste [hier](https://doc.qt.io/qt-6/qt.html#Key-enum).

### Beispiel

    ar_down=16777237
    ar_up=16777235
    ar_left=16777234
    ar_right=16777236

    fastgraphics
    x = 150
    y = 150
    color blue

    print "use arrows to move the ball, space to exit"

    while not keypressed(32)
       if keypressed(ar_down) then y = y + 1
       if keypressed(ar_up) then y = y - 1
       if keypressed(ar_right) then x = x + 1
       if keypressed(ar_left) then x = x - 1
       # x und y im Bereich 0-300 halten
       x = (x + 300) % 300
       y = (y + 300) % 300
       # Ball zeichnen
       clg
       circle x,y,10
       refresh
    end while

### Siehe auch

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Versionsgeschichte

|            |                |
|------------|----------------|
| 1.99.99.26 | Neu in dieser Version |
