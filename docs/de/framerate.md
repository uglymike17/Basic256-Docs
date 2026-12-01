---
title: "Framerate"
sidebar_label: "Framerate"
---

## FrameRate (Anweisung)

### Format

**framerate** [numerischer_Ausdruck](./numericexpressions.md)\
**framerate** ( [numerischer_Ausdruck](./numericexpressions.md) )

### Beschreibung

Hält die Schleife, in der es steht, auf einer gleichmäßigen Anzahl von Bildern pro Sekunde.

**framerate** wartet, bis das nächste Bild *fällig* ist, nicht eine feste Zeitspanne. Was die Schleife schon zum Zeichnen gebraucht hat, wird von der Wartezeit abgezogen statt hinzugezählt. Die Bildrate, die du verlangst, ist also die, die du bekommst, egal wie aufwendig die Szene ist und wie schnell der Computer. Ein Programm, das auf einem schnellen Rechner geschrieben wurde, behält seine Geschwindigkeit auf einem langsamen und läuft nur dann langsamer, wenn ein einzelnes Bild tatsächlich länger dauert als sein Anteil an einer Sekunde.

Schreib es einmal in die Schleife, meist neben [Refresh](./refresh.md):

    fastgraphics
    while true
       clg
       gosub draw
       refresh
       framerate 60
    end while

Das erste **framerate** eines Programmlaufs wartet nicht – es startet die Uhr. Jedes weitere wartet, bis es an der Reihe ist.

Überzieht ein Bild, dauert es also länger als eins geteilt durch die Bildrate, versucht **framerate** nicht, die Zeit danach mit einer Folge kurzer Bilder wieder hereinzuholen. Es zählt ab dem Moment, an dem das langsame Bild fertig war, neu. Ein aufwendiges Bild kostet also ein aufwendiges Bild und nicht mehr.

**framerate 0** hebt die Begrenzung auf und vergisst die Zeitmessung; ein späteres **framerate** *n* beginnt also ab diesem Punkt neu. Eine Rate von null oder weniger bedeutet immer: keine Begrenzung.

Die Rate muss keine ganze Zahl sein und darf während des Programmlaufs geändert werden. Eine Rate, die höher ist, als die Schleife schafft, bewirkt einfach nichts: **framerate** legt eine Obergrenze fest und kann eine langsame Schleife nicht schnell machen.

Wie bei [Pause](./pause.md) endet das Warten sofort, wenn du die Stopp-Schaltfläche drückst.

**framerate** ist nicht aufs Zeichnen beschränkt. Jede Schleife, die gleichmäßig laufen soll – einen Port lesen, eine Simulation weiterrechnen, eine Anzeige ausgeben –, kann es benutzen.

### FrameRate oder Pause?

[Pause](./pause.md) wartet **eine Zeitspanne lang**. **framerate** wartet **bis zu einem Zeitpunkt**. In einer Schleife ist das der ganze Unterschied:

    pause 1/60          # das Zeichnen eines Bildes PLUS eine Sechzigstelsekunde
    framerate 60        # eine Sechzigstelsekunde EINSCHLIESSLICH des Zeichnens

Eine Schleife, die mit **pause** 1/60 endet, läuft also immer langsamer als sechzig Bilder pro Sekunde, und noch langsamer, je mehr gezeichnet wird. Nimm [Pause](./pause.md), wenn du eine bestimmte Zeit warten willst, und **framerate**, wenn eine Schleife mit einer bestimmten Rate laufen soll.

### Beispiel

    # sechzig Bilder mit dreißig pro Sekunde sollten zwei Sekunden dauern,
    # obwohl in jedem Bild Arbeit steckt
    framerate 30
    start = msec
    for frame = 1 to 60
       pause 0.005                  # steht für das Zeichnen
       framerate 30
    next frame
    print "60 frames took " + ((msec - start) / 1000) + " seconds"

    start = msec
    for frame = 1 to 60
       pause 0.005
       pause 1 / 30                 # dieselbe Schleife, mit pause getaktet
    next frame
    print "with pause 1/30 instead: " + ((msec - start) / 1000) + " seconds"

gibt etwa Folgendes aus

    60 frames took 2.0 seconds
    with pause 1/30 instead: 2.384 seconds

Die fünf Millisekunden Arbeit in jedem Bild werden in der ersten Schleife von der Wartezeit abgezogen und in der zweiten hinzugezählt.

### Siehe auch

[Clg](./clg.md), [FastGraphics](./fastgraphics.md), [Graphsize](./graphsize.md), [Msec](./msec.md), [Pause](./pause.md), [Refresh](./refresh.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.2     | Neu in dieser Version |
