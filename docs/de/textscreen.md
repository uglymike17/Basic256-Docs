---
title: "TextScreen"
sidebar_label: "TextScreen"
---

## TextScreen (Anweisung)

### Format

**textscreen** [Spalten](./integerexpressions.md), [Zeilen](./integerexpressions.md)\
**textscreen** ( [Spalten](./integerexpressions.md), [Zeilen](./integerexpressions.md) )\
**textscreen** [Spalten](./integerexpressions.md), [Zeilen](./integerexpressions.md), [quadratisch](./integerexpressions.md)\
**textscreen** ( [Spalten](./integerexpressions.md), [Zeilen](./integerexpressions.md), [quadratisch](./integerexpressions.md) )\
**textscreen**

### Beschreibung

Macht das Textausgabefenster zu einem festen Zeichenbildschirm der gewünschten Größe – der Art Bildschirm, auf dem die Heimcomputer der Achtzigerjahre schrieben.

Zuerst kommen die Spalten, dann die Zeilen, in derselben Reihenfolge wie bei [Locate](./locate.md) und im Grafikfenster: nach rechts, dann nach unten.

Auf einem festen Bildschirm **ist eine Spalte wirklich eine Spalte**. Die Zeichen stehen in einem Raster statt nach der Breite der Buchstaben; ein aus `+`, `-` und `|` gezeichneter Kasten schließt sich also, und Zahlenspalten stehen genau untereinander, egal welche Schrift im Editor gerade eingestellt ist. Genau das kann [Locate](./locate.md) im normalen Fenster nicht versprechen, und deshalb muss man dort von Hand eine Schrift fester Breite verlangen.

Der Bildschirm wird ins Fenster eingepasst und dort zentriert, sodass die Buchstaben mit der Fenstergröße wachsen und schrumpfen und ein Programm sich nicht darum kümmern muss, wie groß das Fenster ist. Die Zeichenzellen behalten die Form, die die Schrift ihnen gibt, egal wie das Fenster gezogen wird – ein Kreis bleibt ein Kreis und ein Quadrat ein Quadrat, statt mit dem Rahmen gestreckt zu werden –, und was an den Seiten oder oben und unten übrig bleibt, wird wie der übrige Bildschirm gefärbt. [TextFont](./textfont.md) wählt weiterhin Familie, Stärke und Neigung, aber **die angegebene Größe wird ignoriert**, solange ein Bildschirm gesetzt ist – denn es gibt nur eine Größe, die passt.

### Quadratische Zellen

Ein drittes Argument verlangt **quadratische Zellen**: Zellen, die so hoch wie breit sind. `true` oder jeder Wert ungleich null schaltet sie ein; `false` oder gar nichts lässt sie aus, und so beginnt ein Bildschirm.

Ohne dieses Argument hat eine Zelle die Form, die die Schrift ihr gibt – ein Zeichen breit und eine ganze Zeile hoch. Eine Zeile muss Großbuchstaben, Ober- und Unterlängen aufnehmen; bei einer Schreibmaschinenschrift wie Courier New wird die Zelle deshalb fast doppelt so hoch wie breit, genau wie in einem Terminal. Das passt zum Schreiben: Die Buchstaben eines Wortes stehen dicht beieinander, und die Zeilen haben bequem Abstand.

Zum *Zeichnen* passt es nicht. Ein Zeichen, das als Punkt, Ziegel oder Spielstein dient – `chr(9679)`, ein Buchstabe für eine Figur, eine Ziffer für eine Kachel –, ist etwa so breit wie hoch; in einer Zelle, die doppelt so hoch wie breit ist, wirken die Zeilen deshalb viel weiter auseinander als die Spalten. Mit quadratischen Zellen stimmt der Abstand: Das Zeichen darunter ist so weit entfernt wie das daneben – so waren die Rechner der Achtziger aufgebaut, deren Zelle ein Quadrat von 8 mal 8 Pixeln war.

Die Schrift wird nie gestreckt, um eine quadratische Zelle zu füllen – das würde die Buchstaben verzerren, und genau das vermeidet das Raster sorgfältig. Das Zeichen behält seine eigenen Proportionen und wird im Quadrat zentriert. Es wird nur zusammengedrückt, wenn die Schriftfamilie breiter als die Zelle ist, damit kein Zeichen ins Nachbarfeld hinüberragt.

Quadratische Zellen bedeuten meist **kleinere Zeichen**, denn eine quadratische Zelle ist breiter als eine Textzelle, und es passen weniger davon nebeneinander ins Fenster: Die Breite statt der Höhe bestimmt, wie groß die Buchstaben sein können. Text auf einem quadratischen Bildschirm wirkt außerdem weit gesperrt, weil jeder Buchstabe ein eigenes Quadrat hat. Nimm sie für Spielbretter, Raster und Bilder und lass sie bei allem aus, was überwiegend aus Wörtern besteht.

Eine Ausgabe über die letzte Spalte hinaus geht am Anfang der nächsten Zeile weiter. Eine Ausgabe über die letzte Zeile hinaus schiebt den Bildschirm um eine Zeile nach oben. Ein Zeichen, das nur das letzte Feld der letzten Zeile füllt, löst das Scrollen noch nicht aus: Der Bildschirm bewegt sich, wenn das *nächste* Zeichen kommt; ein Programm, das den ganzen Bildschirm bemalt, hat also auch den ganzen Bildschirm vorzuzeigen.

:::warning
**Was oben hinausscrollt, ist weg.** Ein Bildschirm ist ein Bildschirm und keine Schriftrolle – genau wie auf den Rechnern, die hier nachgebildet werden –, es gibt also nichts, wohin man zurückscrollen könnte, und es wird kein Verlauf aufbewahrt. Ein Programm, das etwas sichtbar halten will, sollte es an eine Stelle schreiben, die nicht überscrollt wird, oder das normale Fenster verwenden.
:::

**textscreen** allein, ohne Argumente, gibt das Fenster an das normale scrollende Fenster zurück, mit allem, was vor dem Umschalten ausgegeben wurde. Auch beim Start eines Programms wird ein Bildschirm aufgegeben, sodass ein Programm dem nächsten nie ein Fenster in der falschen Form hinterlassen kann.

Alles, was du schon kennst, funktioniert weiter und bedeutet dasselbe: [Locate](./locate.md), [TextColor](./textcolor.md), [TextBackground](./textbackground.md), [Cls](./cls.md), [Input](./input.md) und [Print](./print.md) sowie Kopieren, Einfügen und Drucken über die Werkzeugleiste.

Zwei Dinge sind beim Umgang mit dem Bildschirm von Hand wissenswert:

- Ziehen mit der Maus wählt Text zum Kopieren aus, und **wer beim Ziehen Alt gedrückt hält, wählt stattdessen ein Rechteck aus** – genau das Richtige, um einen Kasten oder eine Spalte aus einem Bild herauszuheben.
- **Die Tabulatortaste geht an das Programm**, statt zum nächsten Fenster zu wechseln; ein Programm kann sie also mit [Key](./key.md) lesen und damit zwischen den Feldern eines Formulars springen, das es mit [Locate](./locate.md) gezeichnet hat.

[TextChar](./textchar.md) liest ein Zeichen vom Bildschirm zurück.

### Beispiel

    textscreen 40, 25
    textbackground rgb(0,0,60)

    textcolor rgb(255,220,0)
    locate 8, 0
    print "BASIC-256 TEXTSCREEN 40x25";

    # der Kasten schließt sich, weil eine Spalte eine Spalte ist
    textcolor rgb(0,255,128)
    locate 2, 2
    print "+----------------------------+";
    for r = 3 to 8
       locate 2, r
       print "|                            |";
    next r
    locate 2, 9
    print "+----------------------------+";

    textcolor rgb(255,255,255), rgb(128,0,0)
    locate 5, 5
    print " columns really are columns ";

    # sogar eine proportionale Schrift landet im Raster
    textfont "Segoe UI"
    textcolor rgb(120,200,255)
    locate 4, 7
    print "iiii MMMM iiii MMMM";
    textfont ""

    locate 0, 12
    textcolor rgb(200,200,200)
    print "press a key to go back to the ordinary window";
    while key = 0
    end while

    textscreen

### Beispiel – quadratische Zellen für ein Spielbrett

    # ein Schachbrett aus Punkten: mit quadratischen Zellen sind die Abstände in beide Richtungen gleich
    textscreen 8, 8, true
    textbackground rgb(30,30,60)
    ball$ = chr(9679)

    for r = 0 to 7
       for c = 0 to 7
          locate c, r
          if (r + c) % 2 = 0 then
             textcolor rgb(255,255,255)
          else
             textcolor rgb(90,90,160)
          end if
          print ball$;
       next c
    next r

    # dasselbe Brett ohne den Schalter zeigt den Unterschied: Die Zeilen liegen viel
    # weiter auseinander als die Spalten, weil eine Textzelle eine Zeile hoch ist

### Siehe auch

[Cls](./cls.md), [Input](./input.md), [Key](./key.md), [KeyPressed](./keypressed.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.3     | Neu in dieser Version |
