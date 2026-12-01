---
title: "Programmsyntax"
sidebar_label: "Programmsyntax"
---

## Programmsyntax

Ein BASIC256-Programm ist eine Liste von Anweisungen, normalerweise eine pro Zeile, die von oben nach unten ausgeführt werden, bis das Programm [end](./end.md) erreicht oder über die letzte Zeile hinausläuft. Leerzeilen sind erlaubt und werden ignoriert.

Diese Seite beschreibt die Satzzeichen und Zeilenregeln der Sprache und – am nützlichsten, wenn du schon ein anderes BASIC kennst – die paar Stellen, an denen BASIC256 Dinge anders macht. Kommentare, [Maps](#maps-associative-arrays) und [Farben](#color-pen-and-brush) überraschen am ehesten. Hat ein Thema eine eigene Referenzseite, wird sie verlinkt.

## Kommentare

Ein Kommentar ist Text, den der Interpreter ignoriert. Er beginnt mit `#` oder mit [rem](./rem.md) und reicht bis zum Zeilenende.

    # diese ganze Zeile ist ein Kommentar
    rem diese auch
    print "hello"      # ein Kommentar darf hinter einer Anweisung stehen
    print "world"      : rem  ...oder so hinter einem ":"

Zwei Dinge bringen Umsteiger aus anderen BASIC-Dialekten ins Stolpern:

- **Der Apostroph `'` leitet *keinen* Kommentar ein.** In BASIC256 ist er eine zweite Art, eine Zeichenkette zu schreiben; `'abc'` ist also genau derselbe Wert wie `"abc"`. Tippst du `x = 5  ' set x` in der Erwartung eines Kommentars, wird der Text im Stil von `' set x '` als Zeichenkette gelesen und nicht ignoriert. Nimm stattdessen `#`.
- **Auch `//` ist kein Kommentar.** BASIC256 kennt nur `#` und `rem`.

## Anweisungen, Zeilen und zusammengesetzte Anweisungen

Normalerweise steht jede Anweisung in einer eigenen Zeile. Du kannst aber mehrere Anweisungen in eine Zeile schreiben, wenn du sie durch einen `:` (Doppelpunkt) trennst. Das nennt man eine *zusammengesetzte Anweisung*.

    total = 0 : for t = 1 to 10 : total = total + t : next t : print total

`?` ist eine Abkürzung für [print](./print.md), praktisch in zusammengesetzten Zeilen und bei schnellen Tests:

    ? "x is " ; x        # dasselbe wie: print "x is " ; x

Vorsicht, wenn du ein einzeiliges [if](./if.md) in eine zusammengesetzte Zeile mischst. Die einzeilige Form `if Bedingung then Anweisung` behandelt den Rest der Zeile als *then*-Teil; Anweisungen nach einem `:`, die eigentlich immer ausgeführt werden sollten, können so ins `if` hineingeraten. Im Zweifel nimm die Blockform in eigenen Zeilen:

    if score > 100 then
        print "you win"
    end if

## Sprungmarken

Eine Zeile kann mit einer *Sprungmarke* beginnen: einem Namen, auf den direkt (ohne Leerzeichen) ein Doppelpunkt folgt. Sprungmarken sind das Ziel von [goto](./goto.md), [gosub](./gosub.md) und [onerror](./onerror.md). Anders als klassische BASICs hat BASIC256 **keine Zeilennummern** – du gibst den Stellen, zu denen du springen willst, Namen. Bei Sprungmarken wird Groß- und Kleinschreibung unterschieden.

    print "before"
    gosub display
    print "after"
    end

    display:  print "in the subroutine"
    return

## Maps (assoziative Arrays) {#maps-associative-arrays}

Das ist der Unterschied, über den Programmierer aus anderen Sprachen am ehesten stolpern. In vielen Sprachen bedeutet `map` „eine Funktion auf jedes Element einer Liste anwenden“. In BASIC256 ist [map](./map.md) eine **Anweisung, die ein assoziatives Array deklariert** – ein Wörterbuch (Dictionary/Hash), dessen Elemente über einen *Zeichenketten*-Schlüssel statt über einen Zahlenindex gefunden werden.

Deklariere die Variable mit `map` und weise Elemente dann mit einem Zeichenketten-Index zu und lies sie damit:

    map ages
    ages["alice"] = 30
    ages["bob"]   = 42

    print ages["alice"]        # 30
    print length(ages)         # Anzahl der Schlüssel -> 2

Durchlaufen wird mit [for each](./foreach.md). Die Schleifenvariable bekommt jeden **Schlüssel**, und die Schlüssel werden in sortierter Reihenfolge besucht:

    for each name in ages
        print name + " is " + ages[name]
    next name

Ein Schlüssel, der nie gesetzt wurde, ist *nicht zugewiesen*; prüfe das mit [assigned](./assigned.md) oder [typeof](./typeof.md) und entferne einen Schlüssel mit `unassign`:

    if assigned(ages["carol"]) then print ages["carol"]
    unassign ages["bob"]

Halte die beiden Arten von Sammlungen auseinander: Ein gewöhnliches Array, mit [dim](./dim.md) angelegt, wird mit ganzen Zahlen ab 0 indiziert, eine `map` dagegen mit Zeichenketten. (Beide verstehen `[?]`, um nach ihrer Größe zu fragen – siehe [unten](#other-differences-at-a-glance).)

## Farbe (Stift und Pinsel) {#color-pen-and-brush}

Die Anweisung [color](./color.md) von BASIC256 kann mehr als das textbasierte `COLOR Vordergrund, Hintergrund` älterer BASICs, das aus einer kleinen festen Palette wählte. Hier setzt `color` den Grafik-**Stift** (den Umriss von Formen und die Farbe von Punkten und Linien) und den **Pinsel** (die Füllung geschlossener Formen) aus dem vollen 32-Bit-ARGB-Bereich.

- **Ein Wert setzt beide**, Stift und Pinsel, auf diese Farbe.
- **Zwei Werte setzen sie getrennt**: `color Stift, Pinsel`.

Eine Farbe kann auf sechs Arten angegeben werden:

1. als eingebaute Konstante wie `RED`, `DARKBLUE`, `WHITE` oder `CLEAR`, ohne Anführungszeichen geschrieben;
2. als ganzzahliger ARGB-Wert, wobei der gepackte Wert `((a * 256 + r) * 256 + g) * 256 + b` ist und jeder Anteil von 0 bis 255 reicht (`a` = 0 durchsichtig … 255 deckend);
3. mit der Funktion [rgb](./rgb.md) und 3 oder 4 Zahlen, z. B. `rgb(255, 160, 160)`;
4. mit der Funktion [hsv](./hsv.md) und 3 oder 4 Zahlen – Farbton 0–360, dann Sättigung, Hellwert und das optionale Alpha als Prozentwerte 0–100 –, z. B. `hsv(30, 80, 100)`;
5. als SVG-Farbname in einer Zeichenkette wie `"firebrick"` oder `"papayawhip"`;
6. als Hex-Zeichenkette, `"#rrggbb"` oder `"#aarrggbb"`, z. B. `"#fab856"`.

**Konstanten stehen ohne, SVG-Namen mit Anführungszeichen.** Nur die eingebauten
Konstanten aus Punkt 1 werden als einfache Wörter geschrieben. Ein SVG-Farbname ist
eine *Zeichenkette* und muss in doppelten Anführungszeichen stehen:

    color red            # eingebaute Konstante -- keine Anführungszeichen
    color "firebrick"    # SVG-Farbname -- Anführungszeichen nötig

Fehlende Anführungszeichen sind kein Syntaxfehler, und genau deshalb übersieht man
den Fehler leicht: `color firebrick` liest `firebrick` als *Variablennamen* statt
als Farbe, und das Programm läuft weiter, ohne die gewünschte Farbe zu setzen.

    clg
    color rgb(128, 128, 128)
    rect 0, 0, graphwidth, graphheight

    penwidth 5
    color green, red             # grüner Umriss, rote Füllung
    circle 100, 100, 50

    color "firebrick", "#fab856" # SVG-Name + Hex-Zeichenkette
    rect 150, 150, 100, 100

    color hsv(200, 60, 90)       # Farbton 200 auf dem Farbkreis: ein Himmelblau
    circle 70, 230, 40

    color "papayawhip", "clear"  # Pinsel CLEAR -> nicht gefüllt
    rect 175, 175, 100, 100

`CLEAR` ist besonders: Ein `CLEAR`-Pinsel zeichnet eine ungefüllte Form, und sind **beide**, Stift und Pinsel, auf `CLEAR` gesetzt, werden Pixel wieder durchsichtig gemacht – nützlich beim Bauen von Sprites. Mit [getcolor](./getcolor.md) und [getbrushcolor](./getbrushcolor.md) liest du die aktuellen Werte zurück.

**Veraltete Form.** Die alte Anweisung mit drei Zahlen, `color r, g, b`, ist veraltet und löst eine Compilerwarnung aus. Schreib stattdessen `color rgb(r, g, b)`.

## Weitere Unterschiede auf einen Blick {#other-differences-at-a-glance}

Für Leser, die von einem anderen BASIC kommen, die übrigen wissenswerten Punkte:

- **Keine Zeilennummern.** Der Programmablauf wird mit Sprungmarken und [goto](./goto.md)/[gosub](./gosub.md) gesteuert sowie mit strukturierten Anweisungen wie [for](./for.md) und [if](./if.md).
- **Zeichenketten-Variablen enden auf `$`** (`name$`), und bei Variablennamen wird **Groß- und Kleinschreibung unterschieden**.
- **Zeichenketten-Literale** dürfen in doppelten *oder* einfachen Anführungszeichen stehen: `"text"` und `'text'` sind dasselbe.
- **Ganzzahl-Literale** dürfen außer dezimal auch binär (`0b1110`), oktal (`0o177`) oder hexadezimal (`0xff`) geschrieben werden.
- **`?` bedeutet `print`**, und **`array[?]`** liefert die Anzahl der Elemente in einem Array oder einer Map – mit `array[?,]` für die Zeilenzahl und `array[,?]` für die Spaltenzahl eines zweidimensionalen Arrays.

## Siehe auch

[Rem](./rem.md), [Print](./print.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Map](./map.md), [Dim](./dim.md), [Color](./color.md), [Rgb](./rgb.md), [Hsv](./hsv.md), [Variablen](./variables.md)
