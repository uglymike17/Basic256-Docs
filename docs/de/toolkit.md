---
title: "GUI-Toolkit"
sidebar_label: "GUI-Toolkit"
---

## GUI-Toolkit

`toolkit.kbs` ist ein [Modul](./modules.md), das mit BASIC-256 ausgeliefert wird. Es zeichnet Bedienelemente im klassischen Stil – Schaltflächen, Kontrollkästchen, Optionsfelder, Schieberegler, Drehfelder, Registerkarten, Gruppenrahmen, Zeichenfelder und einzeilige Textfelder – in die Grafikausgabe, sodass ein Programm eine vertraute Bedienoberfläche anbieten kann, statt den Benutzer Zahlen in [Input](./input.md) tippen zu lassen.

Du holst es mit einer einzigen Zeile in ein Programm:

    include "toolkit.kbs"

Jede Routine, die es hinzufügt, beginnt mit `tk_`, sodass der Wortschatz des Toolkits nie mit dem der Sprache, deines Programms oder eines anderen Moduls zusammenstößt (siehe [warum jeder Name ein Präfix hat](./modules.md#why-every-name-has-a-prefix)). Weil es ein Modul und kein Teil der Sprache ist, gibt es diese Namen nur in Programmen, die die Datei einbinden. `call tk_help()` gibt eine Übersicht aller Routinen im Textausgabefenster aus.

### So funktioniert es: zeichnen, dann Treffer prüfen

Das Toolkit **merkt sich nichts**. Es hat keine globalen Variablen und keine Liste der Elemente auf dem Bildschirm: Jede Routine zeichnet ein Element an der Stelle, die du angibst, in dem Zustand, den du angibst, und kehrt zurück. Dein Programm hält die Werte – ob ein Kästchen angekreuzt ist, wo ein Schieberegler steht, was ein Textfeld enthält – in eigenen Variablen und zeichnet ein Element neu, sobald sich sein Wert ändert.

Fast jedes Element gibt es deshalb als Paar:

- eine **Zeichenroutine**, mit `call` aufgerufen, die das Element malt: `tk_button`, `tk_checkbox`, `tk_slider`, …
- eine **Trefferfunktion**, die mit derselben Position und einem Mauspunkt sagt, ob dieser Punkt auf dem Element liegt: `tk_buttonhit`, `tk_checkhit`, `tk_sliderhit`, …

Ein Toolkit-Programm ist dann eine Schleife, die mit [ClickB](./clickb.md) auf einen Klick wartet, jedes Element der Reihe nach fragt, ob der Klick ([ClickX](./clickx.md), [ClickY](./clicky.md)) darauf gelandet ist, die passende Variable aktualisiert und genau dieses eine Element neu zeichnet. Weil die Trefferfunktion dieselben Argumente wie die Zeichenroutine bekommt, lohnt es sich, die Position jedes Elements in Variablen zu halten, statt die Zahlen zu wiederholen.

### Die Elemente auf einen Blick

| Zeichnen | Treffer prüfen | Element |
|------|----------|---------|
| `tk_button(x, y, w, h, caption$, state)` | `tk_buttonhit(x, y, w, h, px, py)` | Schaltfläche |
| `tk_checkbox(x, y, caption$, state)` | `tk_checkhit(x, y, caption$, px, py)` | Kontrollkästchen mit Beschriftung |
| `tk_radio(x, y, caption$, state)` | `tk_radiohit(x, y, caption$, px, py)` | Optionsfeld mit Beschriftung |
| `tk_slider(x, y, len, orient, value, maxval, bg)` | `tk_sliderhit(x, y, len, orient, px, py)` | Schieberegler |
| `tk_spinner(x, y, w, h, caption$, state)` | `tk_spinhit(x, y, w, h, px, py)` | Drehfeld mit Pfeilen nach oben/unten |
| `tk_drawtabs(x, y, w, h, captions$, active, pageh)` | `tk_tabhit(x, y, w, h, captions$, px, py)` | Registerkartenleiste und Seite |
| `tk_textfield(x, y, w, h, text$, caret, state)` | `tk_texthit(x, y, w, h, px, py)` | einzeiliges Eingabefeld |
| `tk_drawing(x, y, w, h, nx, ny, gapx, gapy, fillcol)` | `tk_drawhit(x, y, w, h, nx, ny, gapx, gapy, px, py)` | vertieftes Feld (oder Raster von Feldern) zum Hineinzeichnen |
| `tk_grouper(x, y, w, h, caption$)` | — | Gruppenrahmen oder Trennlinie |

Alle Zeichenroutinen sind Unterprogramme und werden mit `call` aufgerufen; die Trefferprüfungen sind Funktionen. Jede Routine ruft selbst [Refresh](./refresh.md) auf, das Toolkit funktioniert also bei eingeschaltetem [FastGraphics](./fastgraphics.md) – die übliche Wahl, weil der Bildschirm dann beim Neuzeichnen von Elementen nicht flackert.

### Schaltflächen

`call tk_button(x, y, w, h, caption$, state)` zeichnet eine Schaltfläche mit der linken oberen Ecke bei (*x*, *y*). Die Beschriftung wird zentriert, in der größten Schrift bis 12 Punkt, die hineinpasst.

| state | Schaltfläche |
|-------|--------|
| 0 | erhaben (normal) |
| 1 | vertieft (gedrückt gehalten) |
| 2 | Klickanimation: vertieft, kurze Pause, wieder erhaben |
| 3 | deaktiviert: erhaben, mit geprägter grauer Beschriftung |

State 2 nimmst du, wenn eine Schaltfläche angeklickt wurde – damit bekommt der Benutzer mit einem Aufruf die Rückmeldung von Drücken und Loslassen. `tk_buttonhit(x, y, w, h, px, py)` ist wahr, wenn (*px*, *py*) auf der Schaltfläche liegt.

### Kontrollkästchen und Optionsfelder

`call tk_checkbox(x, y, caption$, state)` zeichnet ein Kästchen von 13 × 13 bei (*x*, *y*) mit der Beschriftung rechts daneben; `call tk_radio(x, y, caption$, state)` zeichnet auf dieselbe Weise einen Kreis von 12 × 12. Beide kennen dieselben Zustände:

| state | Kontrollkästchen | Optionsfeld |
|-------|----------|--------------|
| 0 | nicht angekreuzt | nicht ausgewählt |
| 1 | angekreuzt | ausgewählt |
| 2 | deaktiviert, nicht angekreuzt | deaktiviert, nicht ausgewählt |
| 3 | deaktiviert, angekreuzt | deaktiviert, ausgewählt |

`tk_checkhit` und `tk_radiohit` sind wahr, wenn der Punkt auf dem Kästchen **oder auf seiner Beschriftung** liegt, wie in den meisten Desktopprogrammen; der Benutzer muss also nicht auf das kleine Quadrat zielen.

Das Toolkit gruppiert Optionsfelder nicht für dich: Eine Gruppe von Optionsfeldern ist eine Schleife in deinem Programm. Halte die Beschriftungen in einem Array und den Index des ausgewählten Feldes in einer Variable; landet ein Klick auf einem anderen Feld, zeichne das alte mit state 0 und das neue mit state 1 neu. Das [Beispiel](#example) unten tut genau das.

### Schieberegler

`call tk_slider(x, y, len, orient, value, maxval, bg)` zeichnet eine vertiefte Schiene mit einem erhabenen Schieber an der Stelle von *value*.

| Argument | Bedeutung |
|----------|---------|
| *x*, *y* | Anfang der Schiene, auf ihrer Mittellinie – das linke Ende eines waagerechten Reglers, das obere eines senkrechten |
| *len* | Länge der Schiene in Pixeln |
| *orient* | 1 = waagerecht (0 links), 0 = senkrecht (0 oben) |
| *value* | aktueller Wert, 0 bis *maxval* (Werte außerhalb werden begrenzt) |
| *maxval* | größter Wert; *len* = *maxval* + 1 ergibt einen Pixel pro Schritt |
| *bg* | Hintergrundfarbe, mit der der alte Schieber gelöscht wird |

Der Regler belegt quer zur Schiene 21 Pixel und längs *len* + 10. `tk_sliderhit(x, y, len, orient, px, py)` ist überall in diesem Bereich wahr, und `tk_sliderval(x, y, len, orient, maxval, px, py)` macht aus einer Mausposition einen Wert. Für einen Regler, der beim Ziehen der Maus folgt, prüfe [MouseB](./mouseb.md), [MouseX](./mousex.md) und [MouseY](./mousey.md) statt der Klickfunktionen.

### Drehfelder

`call tk_spinner(x, y, w, h, caption$, state)` zeichnet ein vertieftes Feld mit Pfeilschaltflächen nach oben und unten innen am rechten Rand. Das Feld zeigt *caption$*, das du selbst formatierst; dieselbe Routine dient also für Zahlen, Monate, Namen oder alles andere, durch das man schrittweise blättert.

| state | Drehfeld |
|-------|----------|
| 0 | normal |
| 1 | obere Schaltfläche gedrückt |
| 2 | untere Schaltfläche gedrückt |
| 3 | deaktiviert |

`tk_spinhit(x, y, w, h, px, py)` gibt 1 auf der oberen Schaltfläche zurück, -1 auf der unteren und 0 überall sonst – also direkt die Schrittrichtung; `value = value + tk_spinhit(x, y, w, h, clickx, clicky)` ist die ganze nötige Rechnung.

### Registerkarten

`call tk_drawtabs(x, y, w, h, captions$, active, pageh)` zeichnet bei (*x*, *y*) eine Reihe von Registerkarten, *w* breit und *h* hoch. Die Beschriftungen stehen in einer Zeichenkette, getrennt durch `|`, etwa `"General|Colours|Advanced"`, und die Karten teilen sich die Breite gleichmäßig. *active* ist der Index der ausgewählten Karte, ab 0 gezählt. Ist *pageh* größer als 0, wird unter den Karten eine erhabene Seite von *pageh* Höhe gezeichnet, die auch löscht, was die vorige Seite zeigte; bei 0 wird nur die Kartenleiste gezeichnet.

`tk_tabhit(x, y, w, h, captions$, px, py)` gibt den Index der Karte unter dem Punkt zurück oder -1. Bei einer neuen Karte zeichnest du mit dem neuen *active* neu und dann den Inhalt dieser Seite.

### Textfelder

`call tk_textfield(x, y, w, h, text$, caret, state)` zeichnet ein einzeiliges Eingabefeld, das *text$* zeigt. *caret* ist die Position der Einfügemarke als Zeichenindex, von 0 (vor dem ersten Zeichen) bis zur Länge des Textes.

| state | Textfeld |
|-------|------------|
| 0 | kein Fokus, keine Einfügemarke |
| 1 | mit Fokus, Einfügemarke sichtbar |
| 2 | mit Fokus, Einfügemarke verborgen – abwechselnd 1 und 2 lassen die Einfügemarke blinken |
| 3 | deaktiviert |

Text, der breiter als das Feld ist, wird so verschoben, dass die Einfügemarke sichtbar bleibt. Bearbeitet wird mit vier Funktionen, die dein Programm mit der Maus und den Tastencodes von [Key](./key.md) versorgt:

| Funktion | Gibt zurück |
|----------|---------|
| `tk_texthit(x, y, w, h, px, py)` | wahr, wenn der Punkt im Feld liegt – gib ihm dann den Fokus |
| `tk_textcaretat(x, y, w, h, text$, caret, px)` | den Index der Einfügemarke, der der Maus-x-Position *px* am nächsten liegt, um die Einfügemarke per Klick zu setzen |
| `tk_textedit$(text$, caret, k)` | den Text, nachdem der Tastencode *k* angewendet wurde |
| `tk_textcaret(text$, caret, k)` | die Position der Einfügemarke, nachdem der Tastencode *k* angewendet wurde |

Sie verarbeiten druckbare Zeichen (Umschalt ergibt Großbuchstaben), Rücktaste, Entf, Links, Rechts, Pos1 und Ende. Rufe `tk_textcaret` **vor** dem Speichern des Ergebnisses von `tk_textedit$` auf: Beide müssen den Text so sehen, wie er vor dem Tastendruck war.

### Zeichenfelder und Gruppenrahmen

`call tk_drawing(x, y, w, h, nx, ny, gapx, gapy, fillcol)` zeichnet einen vertieften, mit *fillcol* gefüllten Bereich, in den dein Programm zeichnen kann – eine Leinwand, eine Vorschau, ein Spielbrett. (*x*, *y*) und *w* × *h* sind das **Innere**, also der Teil, in den du zeichnest; der 2 Pixel breite vertiefte Rand kommt außen dazu. Mit *nx* und *ny* größer als 1 wird ein Raster solcher Felder gezeichnet, *gapx* und *gapy* Pixel auseinander, und `tk_drawhit` gibt den Index (Zeile × *nx* + Spalte, ab 0 gezählt) des Feldes unter einem Punkt zurück oder -1. Ein erneuter Aufruf löscht das Feld.

`call tk_grouper(x, y, w, h, caption$)` zeichnet einen geätzten Rahmen mit einer Beschriftung am oberen Rand, um zusammengehörige Elemente zu gruppieren. Mit *h* = 0 zeichnet es stattdessen eine waagerechte Trennlinie der Länge *w*, mit *w* = 0 eine senkrechte. Übergib `""` für keine Beschriftung. Ein Gruppenrahmen ist nur Schmuck und hat keine Trefferprüfung.

### Beispiel {#example}

Eine kleine Bedienoberfläche: ein Kontrollkästchen, ein Schieberegler, eine Gruppe aus drei Optionsfeldern und eine Schaltfläche, die zusammen einen Kreis in einem Zeichenfeld steuern.

    include "toolkit.kbs"

    graphsize 500, 500
    fastgraphics
    face = rgb(192,192,192)
    clg face

    # das Programm hält jeden Wert -- das Toolkit zeichnet und prüft nur Treffer
    csize = 80
    filled = 1
    colours$ = {"Red", "Green", "Blue"}
    picked = 2

    call tk_grouper(20, 20, 300, 130, "Circle")
    call tk_checkbox(40, 45, "Filled", filled)
    font "Tahoma", 9, 50
    color black
    text 40, 85, "Size"
    call tk_slider(80, 92, 201, 1, csize, 200, face)
    call tk_grouper(340, 20, 140, 130, "Colour")
    for i = 0 to 2
       call tk_radio(360, 45 + i * 30, colours$[i], i = picked)
    next i
    call tk_button(380, 440, 100, 30, "Reset", 0)
    gosub picture

    while true
       if clickb then
          px = clickx : py = clicky
          clickclear
          if tk_checkhit(40, 45, "Filled", px, py) then
             filled = 1 - filled
             call tk_checkbox(40, 45, "Filled", filled)
             gosub picture
          end if
          for i = 0 to 2
             if tk_radiohit(360, 45 + i * 30, colours$[i], px, py) then
                call tk_radio(360, 45 + picked * 30, colours$[picked], 0)
                picked = i
                call tk_radio(360, 45 + picked * 30, colours$[picked], 1)
                gosub picture
             end if
          next i
          if tk_buttonhit(380, 440, 100, 30, px, py) then
             call tk_button(380, 440, 100, 30, "Reset", 2)
             csize = 80
             call tk_slider(80, 92, 201, 1, csize, 200, face)
             gosub picture
          end if
       end if
       if mouseb then
          if tk_sliderhit(80, 92, 201, 1, mousex, mousey) then
             csize = tk_sliderval(80, 92, 201, 1, 200, mousex, mousey)
             call tk_slider(80, 92, 201, 1, csize, 200, face)
             gosub picture
          end if
       end if
       pause 0.02
    end while

    picture:
       call tk_drawing(22, 172, 456, 254, 1, 1, 0, 0, white)
       c = rgb(255 * (picked = 0), 160 * (picked = 1), 255 * (picked = 2))
       if filled then color c else color c, clear
       penwidth 3
       circle 250, 299, 10 + csize / 2
       penwidth 1
       refresh
    return
zeichnet\
![GUI-Toolkit](@site/static/img/wiki/toolkit.png)

Alles, was die Oberfläche zeigt, steckt in vier Variablen – `csize`, `filled`, `picked` und den festen Beschriftungen –, und die einzige Aufgabe der Schleife ist, eine davon zu ändern, wenn ein Klick auf ihrem Element landet, und dann dieses Element und das Bild neu zu zeichnen. `i = picked` übergibt 1 für das ausgewählte Optionsfeld und 0 für die anderen, denn ein Vergleich ist selbst eine Zahl. Klicks werden mit [ClickB](./clickb.md) gelesen und mit [ClickClear](./clickclear.md) gelöscht, während der Schieberegler [MouseB](./mouseb.md) verwendet, damit er der Maus folgt, solange die Taste gedrückt ist.

Im Ordner `Examples/GUI-Demo` gibt es für jedes Element ein kleines Programm, darunter ein Textfeld mit blinkender Einfügemarke und eine Seite mit Registerkarten, und `Examples/Demo/tk_gui_demo.kbs` fasst sie alle in einem Fenster mit Registerkarten zusammen. Beide stehen auch in der Beispielliste der Browserversion (File/Open Example).

### Hinweise

Das Toolkit setzt beim Zeichnen die aktuelle [Color](./color.md) und [Font](./font.md) – und auch `tk_checkhit`, `tk_radiohit` und `tk_textcaretat` setzen die Schrift, weil sie Text ausmessen. Setze deine eigene Farbe und Schrift neu, bevor du nach einem Toolkit-Aufruf selbst etwas zeichnest, so wie das Beispiel es vor seiner Beschriftung „Size“ und seinem Kreis tut.

Die Elemente werden im Hellgrau klassischer Desktopprogramme gezeichnet, `rgb(192,192,192)`; lösche das Fenster mit [Clg](./clg.md) in dieser Farbe, damit sie auf einem passenden Hintergrund sitzen. Beschriftungen verwenden die Schrift Tahoma.

`tk_outline(x1, y1, x2, y2)` ist eine Hilfsroutine von `tk_grouper`, die ein ungefülltes Rechteck mit 1 Pixel Linienstärke zwischen zwei Ecken zeichnet; auch ein Programm darf sie verwenden.

### Siehe auch

[Module](./modules.md), [Include](./include.md), [Call](./call.md), [ClickB](./clickb.md), [ClickClear](./clickclear.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [MouseB](./mouseb.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [Key](./key.md), [FastGraphics](./fastgraphics.md), [Refresh](./refresh.md), [Color](./color.md), [Font](./font.md)

### Verfügbarkeit

Die mitgelieferte Modulbibliothek gehört zum [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256). `toolkit.kbs` kam in BASIC-256 2.3.1 hinzu.
