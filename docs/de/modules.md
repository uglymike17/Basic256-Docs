---
title: "Module"
sidebar_label: "Module"
---

## Module

Ein **Modul** ist eine gewöhnliche BASIC-256-Quelldatei (`.kbs`) mit Funktionen und Unterprogrammen, die du mit der Anweisung [Include](./include.md) in ein Programm holst. Statt dieselben Hilfsroutinen in jedes Programm zu kopieren, bewahrst du sie in einer Datei auf und bindest sie ein:

    include "math.kbs"

Das `include` geschieht **beim Übersetzen** – wenn du auf Ausführen drückst, wird der Text des Moduls in dein Programm eingefügt, bevor es läuft, genau so, als hättest du ihn selbst getippt. Alles, was das Modul definiert (Funktionen, Unterprogramme und alle Variablen, die es setzt), steht dem Rest deines Programms zur Verfügung.

### Wo Module gesucht werden

Schreibst du `include "math.kbs"`, sucht BASIC-256 die Datei an drei Stellen, in dieser Reihenfolge:

1. Unter dem Pfad genau so, wie er geschrieben ist (relativ zum Programm oder als absoluter Pfad).
2. Neben dem BASIC-256-Programm (im Ordner der ausführbaren Datei).
3. Im mitgelieferten Ordner **Modules**, der mit BASIC-256 ausgeliefert wird.

Wegen des dritten Schritts können die mit BASIC-256 gelieferten Module – `math.kbs`, `turtle.kbs` und `toolkit.kbs` – von jedem Programm aus mit ihrem bloßen Namen eingebunden werden, egal wo das Programm gespeichert ist. Eigene Moduldateien kannst du in diesen Ordner legen oder neben deinem Programm aufbewahren und mit einem relativen Pfad einbinden.

Eine `include`-Anweisung muss allein in ihrer Zeile stehen, und Programme dürfen Includes bis zu zehn Ebenen tief verschachteln.

### Warum jeder Name ein Präfix hat {#why-every-name-has-a-prefix}

Jede Funktion und jedes Unterprogramm in einem mitgelieferten Modul beginnt mit zwei Buchstaben und einem Unterstrich, die das Modul nennen, aus dem es stammt:

| Präfix | Modul | Beispiel |
|--------|--------|---------|
| `ma_` | `math.kbs` | `ma_clamp(x, 0, 255)` |
| `tu_` | `turtle.kbs` | `call tu_forward(100)` |
| `tk_` | `toolkit.kbs` | `call tk_button(10, 10, 80, 24, "OK", 0)` |

Der Grund ist, dass ein eingebundenes Modul keinen eigenen Namensraum hat. Sein Text wird in dein Programm eingefügt, seine Routinen und deine stehen also alle in **einer gemeinsamen Liste von Namen** – und in BASIC-256 enthält diese Liste auch deine Variablen, denn eine Funktion und eine Variable können sich keinen Namen teilen. Ohne Präfix nimmt dir jede Routine, die ein Modul hinzufügt, einen Namen weg:

- ein Programm, das ein Modul mit einem `max` einbindet, könnte kein eigenes `max` schreiben und `max` auch nicht als Variable verwenden;
- zwei Module, die beide eine Routine `help` oder `reset` haben wollten, könnten nie im selben Programm eingebunden werden;
- jedes neue Modul, das mit BASIC-256 ausgeliefert wird, könnte Programme kaputt machen, die schon einen seiner Namen verwenden.

Ein Präfix löst alle drei Probleme auf einmal. Namen wie `ma_max` oder `tu_reset` tauchen kaum zufällig in einem Programm auf, die Module können nicht miteinander zusammenstoßen, und neue Module – jedes mit seinen eigenen zwei Buchstaben – können später hinzukommen, ohne die Namen der alten anzutasten. Außerdem wird ein Programm leichter lesbar: `ma_lerp` sagt dir auf einen Blick, dass die Routine nicht zur Sprache gehört und aus welchem `include` sie stammt.

Wenn du eigene Module schreibst, halte dich an dieselbe Regel: Wähle ein kurzes Präfix, das kein mitgeliefertes Modul verwendet, und setze es vor jede Routine und jede globale Variable, die das Modul definiert.

### Ein Modul fragen, was es enthält

Jedes mitgelieferte Modul hat eine Hilfe-Routine, die seinen Inhalt im [Textausgabefenster](./textoutputwindow.md) ausgibt:

    include "math.kbs"
    call ma_help()

| Modul | Hilfe-Routine |
|--------|--------------|
| `math.kbs` | `call ma_help()` |
| `turtle.kbs` | `call tu_help()` |
| `toolkit.kbs` | `call tk_help()` |

### Das Mathematik-Modul

`math.kbs` fügt gängige mathematische Hilfsfunktionen hinzu, die auf den eingebauten Funktionen der Sprache aufbauen ([Abs](./abs.md), [Atan](./atan.md), [Sqr](./sqr.md), [Rand](./rand.md) und die anderen). Wer es einbindet, kann alle seine Funktionen benutzen:

    include "math.kbs"

    print ma_hypot(3, 4)            # 5.0 -- Länge der Hypotenuse
    print ma_clamp(15, 0, 10)       # 10  -- auf einen Bereich begrenzen
    print ma_randint(1, 6)          # ein zufälliger Würfelwurf, 1 bis 6
    print ma_map(5, 0, 10, 0, 100)  # 50.0 -- von 0..10 auf 0..100 umrechnen

**Hilfsfunktionen für Arrays**

| Funktion | Zweck |
|-----------------------------|-----------------------------------------------|
| `ma_sumarr(a)` | Summe aller Elemente des Arrays *a* |
| `ma_avgarr(a)` | arithmetisches Mittel des Arrays *a* |
| `ma_minarr(a)` | kleinstes Element des Arrays *a* |
| `ma_maxarr(a)` | größtes Element des Arrays *a* |

**Hilfsfunktionen für Einzelwerte**

| Funktion | Zweck |
|-----------------------------|-----------------------------------------------|
| `ma_min(a, b)`, `ma_max(a, b)` | der kleinere / größere von zwei Werten |
| `ma_hypot(a, b)` | Länge der Hypotenuse, `sqrt(a*a + b*b)` |
| `ma_dist(x1, y1, x2, y2)` | Abstand zwischen den Punkten (*x1*, *y1*) und (*x2*, *y2*) |
| `ma_clamp(x, lo, hi)` | *x* auf den Bereich *lo* .. *hi* begrenzt |
| `ma_wrap(x, lo, hi)` | *x* zyklisch in *lo* <= *x* < *hi* umgebrochen, z. B. `ma_wrap(angle, 0, 2 * pi)` |
| `ma_lerp(a, b, t)` | lineare Interpolation: *a* bei *t* = 0, *b* bei *t* = 1 |
| `ma_map(x, a1, a2, b1, b2)` | *x* vom Bereich *a1* .. *a2* auf *b1* .. *b2* umgerechnet |
| `ma_sign(x)` | -1, 0 oder 1, je nachdem ob *x* negativ, null oder positiv ist |
| `ma_fmod(a, b)` | Gleitkomma-Rest von *a* / *b*; behält den Bruchteil, hat das Vorzeichen von *a* |
| `ma_cbrt(x)` | Kubikwurzel, auch für negative *x* definiert |
| `ma_atan2(y, x)` | Winkel des Punkts (*x*, *y*) im Bogenmaß, von knapp über -pi bis pi – beachte die Reihenfolge (*y*, *x*) |

**Zufallszahlen**

| Funktion | Zweck |
|-----------------------------|-----------------------------------------------|
| `ma_randint(lo, hi)` | zufällige ganze Zahl von *lo* bis einschließlich *hi* |
| `ma_gaussian(mean, sd)` | normalverteilte Zufallszahl mit dem angegebenen Mittelwert und der angegebenen Standardabweichung |

### Das Turtle-Modul

`turtle.kbs` fügt eine Schildkröte (Turtle) hinzu: einen gedachten Stift, den man mit Befehlen wie *geh vorwärts* und *dreh dich nach rechts* lenkt, statt Koordinaten auszurechnen.

    include "turtle.kbs"

    for n = 1 to 4
       call tu_forward(80)
       call tu_right(90)
    next n

Alle seine Befehle beginnen mit `tu_`. Die vollständige Liste steht unter [Turtle-Grafik](./turtle.md).

### Das Toolkit-Modul

`toolkit.kbs` zeichnet Bedienelemente im klassischen Stil in die Grafikausgabe – Schaltflächen, Kontrollkästchen, Optionsfelder, Schieberegler, Drehfelder, Registerkarten, Gruppenrahmen, Zeichenfelder und einzeilige Textfelder –, jeweils mit einer passenden Trefferfunktion, die deinem Programm sagt, ob ein Mausklick darauf gelandet ist.

    include "toolkit.kbs"

    clg rgb(192,192,192)
    call tk_button(20, 20, 80, 24, "Click me", 0)

Alle seine Routinen beginnen mit `tk_`. Die vollständige Liste und ein ausgearbeitetes Beispiel stehen unter [GUI-Toolkit](./toolkit.md).

### Programme, die für 2.3.0 geschrieben wurden

In BASIC-256 2.3.0 hatten die Modulroutinen kein Präfix (`clamp`, `hypot`, `randint`) oder eines aus einem Buchstaben (`t_forward`, `t_right`). Ein Programm, das für diese Version geschrieben wurde, hält mit einem Fehler beim ersten alten Namen an, den es aufruft. Um es zu aktualisieren, setze `ma_` vor die Mathematik-Namen und ändere bei der Turtle `t_` in `tu_`. Zwei Mathematik-Namen haben sich über das Präfix hinaus geändert: `remap` heißt jetzt `ma_map`, und `fround` gibt es nicht mehr – die eingebaute Funktion [Round](./round.md) tut dasselbe, `round(x, 2)`.

### Siehe auch

[Turtle-Grafik](./turtle.md), [GUI-Toolkit](./toolkit.md), [Include](./include.md), [Function](./function.md), [Subroutine](./subroutine.md), [Call](./call.md), [Global](./global.md), [Programmsyntax](./programsyntax.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Die mitgelieferte Modulbibliothek gehört zum [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256). Die Modulpräfixe, die Hilfe-Routinen und `toolkit.kbs` kamen in BASIC-256 2.3.1 hinzu.
