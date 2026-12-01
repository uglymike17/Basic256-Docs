---
title: "Textausgabefenster"
sidebar_label: "Textausgabefenster"
---

## Textausgabefenster

Das Textausgabefenster ist der Bereich, in den [Print](./print.md) schreibt und in dem [Input](./input.md) seine Fragen stellt. Die meiste Zeit in der Geschichte der Sprache konnte ein Programm damit genau zwei Dinge tun: ans Ende schreiben und es mit [Cls](./cls.md) leeren. Version 2.3 gibt dem Programm den Rest – wo im Bereich der Text landet, welche Farbe er hat, in welcher Schrift er gesetzt ist und, wenn das Programm es will, einen festen Zeichenbildschirm wie bei den Heimcomputern der Achtzigerjahre.

Acht neue Wörter erledigen das alles:

| Wort | Art | Was es tut |
|---------------------------------------|-----------|------------------------------------------------------------|
| [Locate](./locate.md) | Anweisung | setzt den Cursor auf eine Spalte und Zeile |
| [TextCol](./textcol.md) | Funktion | die Spalte, in die das nächste print schreibt |
| [TextRow](./textrow.md) | Funktion | die Zeile, in die das nächste print schreibt |
| [TextColor](./textcolor.md) | Anweisung | die Farbe der Zeichen und des Streifens dahinter |
| [TextBackground](./textbackground.md) | Anweisung | die Farbe des ganzen Fensters |
| [TextFont](./textfont.md) | Anweisung | Familie, Größe, Stärke und Neigung der Schrift |
| [TextScreen](./textscreen.md) | Anweisung | macht das Fenster zu einem festen Zeichenbildschirm |
| [TextChar](./textchar.md) | Funktion | liest ein Zeichen von diesem Bildschirm zurück |

### Wohin das nächste Zeichen kommt

[Locate](./locate.md) bewegt den Textcursor, sodass das nächste [Print](./print.md) seine Zeichen dorthin setzt, wo du es sagst, statt ans Ende dessen, was schon dasteht. Spalten und Zeilen werden **ab null** gezählt, in derselben Richtung wie im Grafikfenster: zuerst nach rechts, dann nach unten, mit 0, 0 links oben.

Was nach einem **locate** ausgegeben wird, *ersetzt* die Zeichen, auf denen es landet, statt sie weiterzuschieben. Dadurch kann ein Programm eine Stelle immer wieder neu schreiben – einen Punktestand, eine Uhr, einen Zähler –, ohne irgendetwas drumherum neu zu zeichnen:

    for n = 1 to 10
       locate 10, 5
       print "tick " + n + "   ";
       pause 0.2
    next n

Zeilen und Spalten, die es noch nicht gibt, werden mit Leerzeichen aufgefüllt; **locate** landet also immer dort, wo es hin sollte, auch in einem leeren Fenster. Ein einfaches [Print](./print.md) ist davon nicht betroffen: Es lässt den Cursor am Ende des Textes, wo es nichts zu ersetzen gibt.

[TextCol](./textcol.md) und [TextRow](./textrow.md) lesen die Position zurück. So kann sich ein Programm eine Stelle merken, woanders etwas ausgeben und zurückkehren:

    c = textcol
    r = textrow
    locate 0, 20
    print "a message at the foot of the window";
    locate c, r

Beide melden, wo das *Programm* gleich ausgibt, und nicht die Stelle, an die du vielleicht mit der Maus geklickt hast; `locate textcol, textrow` ist also eine Anweisung, die gar nichts tut. Eine Feinheit ist wissenswert: Alle Argumente eines [Print](./print.md) werden berechnet, bevor etwas davon das Fenster erreicht. **textcol** innerhalb eines [Print](./print.md) meldet deshalb die Position, wie sie *vor* diesem print war, und nicht, wie sie sich entlang der Zeile bewegt. Lies es in der Zeile danach, wenn du wissen willst, wo eine Zeile geendet hat.

### Farbe

[TextColor](./textcolor.md) legt die Farbe fest, in der [Print](./print.md) schreibt. Mit zwei Farben wird die zweite **hinter die Zeichen** gemalt – ein Streifen genau so breit wie der Text; mit einer Farbe wird ein vorher gesetzter Streifen wieder entfernt. [TextBackground](./textbackground.md) färbt stattdessen das **ganze Fenster**, auch die Zeilen, in die nichts ausgegeben wurde, und der Textcursor folgt der Textfarbe, damit er auf einem dunklen Hintergrund sichtbar bleibt. Mit diesem Paar lässt sich das Aussehen einer alten Konsole nachbilden:

    textcolor "white", "darkblue"     # ein blauer Streifen nur hinter den Zeichen
    textbackground "darkblue"         # das ganze Fenster ist blau

Farben werden genau so angegeben wie bei der Grafikanweisung [Color](./color.md): als Farbkonstante, als ganzzahliger ARGB-Wert, mit der Funktion [Rgb](./rgb.md), als SVG-Farbname in einer Zeichenkette oder als Zeichenkette aus Hexadezimalziffern, die mit "\#" beginnt. `textcolor "yellow", "blue"` bedeutet also, was es sagt. Text, der schon auf dem Bildschirm steht, behält die Farbe, in der er geschrieben wurde – diese Anweisungen gelten für das, was danach ausgegeben wird, nicht für das, was schon dasteht.

Jede der beiden Anweisungen allein, ganz ohne Farbe, gibt ihren Teil des Fensters an das Farbschema zurück.

### Löschen

[Cls](./cls.md) löscht den Text und **behält** Farben und Schrift, wie es bei einer Konsole schon immer war; ein Programm kann den Bildschirm also so oft löschen, wie es will, ohne erneut angeben zu müssen, was es haben möchte. Der Cursor steht danach in der linken oberen Ecke.

All das – Farben, Schrift und Form des Bildschirms gleichermaßen – wird beim Start eines Programms zurückgesetzt, sodass ein Programm das Fenster nie in einem Zustand an das nächste weitergeben kann, in dem der Text unsichtbar oder die Form falsch ist.

### Die Schrift

[TextFont](./textfont.md) nimmt dieselben Argumente wie die Grafikanweisung [Font](./font.md): einen Familiennamen, eine Größe in Punkt, eine Stärke von 1 bis 100 (Leicht etwa 25, Normal 50, Fett 75) und einen Schalter für kursiv. Weggelassene Argumente behalten ihre gewöhnlichen Werte, und `textfont ""` kehrt zu der in den Einstellungen gewählten Schrift zurück.

:::warning
**textfont "monospace" funktioniert unter Windows nicht.** Die allgemeinen Familiennamen werden dort nicht aufgelöst, und stattdessen kommt eine *proportionale* Schrift zurück; `iiii` und `MMMM` werden dann unterschiedlich breit, und nichts steht untereinander. Verlange eine echte Schriftfamilie mit Namen – **"Courier New"** gibt es unter Windows und macOS, und unter Linux wird sie auf eine Schrift fester Breite abgebildet.
:::

Die Schrift ist hier wichtiger, als es aussieht, denn im normalen Fenster ist eine Spalte ein *Zeichen* und kein fester Abstand quer über das Fenster. Ein mit [Locate](./locate.md) gezeichneter Kasten oder damit ausgerichtete Zahlenspalten werden nur mit einer Schrift fester Breite gerade. Der feste Bildschirm beseitigt das Problem ganz.

### Ein echter Zeichenbildschirm

[TextScreen](./textscreen.md) macht das Fenster zu einem festen Bildschirm der gewünschten Größe, zuerst die Spalten, dann die Zeilen:

    textscreen 40, 25

Auf einem festen Bildschirm **ist eine Spalte wirklich eine Spalte**. Die Zeichen stehen in einem Raster statt nach der Breite der Buchstaben; ein aus `+`, `-` und `|` gezeichneter Kasten schließt sich also, und Zahlenspalten stehen genau untereinander, egal welche Schrift eingestellt ist. Der Bildschirm wird ins Fenster eingepasst und dort zentriert, sodass die Buchstaben mit der Fenstergröße wachsen und schrumpfen und ein Programm sich nicht darum kümmern muss, wie groß das Fenster ist; die Zellen behalten dabei die Form, die die Schrift ihnen gibt, egal wie das Fenster gezogen wird – ein drittes Argument, `textscreen 8, 8, true`, macht die Zellen stattdessen quadratisch, was ein Spielbrett oder ein aus Zeichen gezeichnetes Bild braucht. [TextFont](./textfont.md) wählt weiterhin Familie, Stärke und Neigung, aber die angegebene Größe wird ignoriert, weil nur eine Größe passt.

Eine Ausgabe über die letzte Spalte hinaus geht am Anfang der nächsten Zeile weiter, eine über die letzte Zeile hinaus schiebt den Bildschirm um eine Zeile nach oben. Ein Zeichen, das nur das letzte Feld der letzten Zeile füllt, löst das Scrollen noch nicht aus – der Bildschirm bewegt sich, wenn das nächste Zeichen kommt.

:::warning
**Was oben hinausscrollt, ist weg.** Ein Bildschirm ist ein Bildschirm und keine Schriftrolle – genau wie auf den Rechnern, die hier nachgebildet werden –, es gibt also nichts, wohin man zurückscrollen könnte, und es wird kein Verlauf aufbewahrt. Ein Programm, das etwas sichtbar halten will, sollte es an eine Stelle schreiben, die nicht überscrollt wird, oder das normale Fenster verwenden.
:::

Alles andere bedeutet auf einem festen Bildschirm dasselbe wie im normalen Fenster: [Locate](./locate.md), [TextColor](./textcolor.md), [TextBackground](./textbackground.md), [Cls](./cls.md), [Input](./input.md) und [Print](./print.md) sowie Kopieren, Einfügen und Drucken über die Werkzeugleiste. Zwei Dinge beim Umgang mit dem Bildschirm von Hand sind wissenswert. **Wer beim Ziehen Alt gedrückt hält**, wählt ein Rechteck statt einer Textstrecke aus – genau das Richtige, um einen Kasten oder eine Spalte aus einem Bild herauszuheben. Und **die Tabulatortaste geht an das Programm**, statt zum nächsten Fenster zu wechseln; ein Programm kann sie also mit [Key](./key.md) lesen und damit zwischen den Feldern eines Formulars springen, das es mit [Locate](./locate.md) gezeichnet hat.

[TextChar](./textchar.md) liest ein einzelnes Zeichen vom Bildschirm zurück – `textchar(Spalte, Zeile)`, ab null gezählt wie alles hier. Das ist dieselbe Idee wie `SCREEN$` beim ZX Spectrum oder das Lesen des Bildschirmspeichers beim Commodore 64, und so findet ein Spiel heraus, was in dem Feld steht, in das es gleich zieht. Ein Feld, in das nichts ausgegeben wurde, enthält ein Leerzeichen. Eine leere Zeichenkette kommt zurück, wenn es überhaupt nichts zu lesen gibt: außerhalb des Bildschirms, im normalen scrollenden Fenster, das keine Felder hat, oder unter `--silent`, wo es gar kein Fenster gibt. Es meldet den Bildschirm so, wie er *jetzt* ist; nach einem Scrollen liefert es also, was in das Feld nachgerückt ist, und nicht, was ursprünglich dort ausgegeben wurde.

**textscreen** allein gibt das Fenster an das normale scrollende Fenster zurück, mit allem, was vor dem Umschalten ausgegeben wurde.

### Welches der beiden nehmen

Das normale Fenster passt zu Ausgaben, die wachsen: Protokolle, Listen, Antworten – alles, worin ein Leser zurückscrollen möchte. Der feste Bildschirm passt zu allem, was *angeordnet* wird: Formulare, Spielbretter, Anzeigetafeln, Spiele, Zahlentabellen, bei denen eine Spalte eine Spalte sein muss und das Programm lieber ein Feld überschreibt, als eine Zeile anzuhängen.

### Beispiel

    textscreen 40, 12
    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    cls

    locate 6, 0
    print "BASIC-256 TERMINAL 40x12";

    locate 2, 2
    print "+----------------------------+";
    for r = 3 to 6
       locate 2, r
       print "|                            |";
    next r
    locate 2, 7
    print "+----------------------------+";

    textcolor rgb(255,255,255), rgb(128,0,0)
    locate 5, 4
    print " columns really are columns ";

    textcolor rgb(200,200,200)
    locate 2, 9
    print "the square at 5,4 holds [" + textchar(5,4) + "]";
    locate 2, 10
    print "press a key for the ordinary window";
    while key = 0
    end while

    textscreen

### Siehe auch

[Cls](./cls.md), [Color](./color.md), [Font](./font.md), [Input](./input.md), [Key](./key.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Verfügbarkeit

Die Anweisungen für das Textausgabefenster gehören zum [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256) und wurden in BASIC-256 2.3 hinzugefügt.
