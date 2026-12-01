---
title: "Maximize"
sidebar_label: "Maximize"
---

## Maximize (Anweisung)

### Format

**maximize** ( [boolescher_Ausdruck](./booleanexpressions.md) )\
**maximize** [boolescher_Ausdruck](./booleanexpressions.md)

### Beschreibung

Maximiert das Hauptfenster von BASIC-256 – das, in dem Editor, Textfenster und Grafikfenster liegen – aus einem Programm heraus oder stellt es wieder her.

**maximize 1** tut genau das, was die Maximieren-Schaltfläche des Fensters tut, und **maximize 0** das, was die Wiederherstellen-Schaltfläche tut: Das Fenster bekommt wieder die Größe und Lage, die es vor dem Maximieren hatte.

Die Fenster darin teilen sich den zusätzlichen Platz genauso wie beim Maximieren von Hand: Der Editor behält höchstens zwei Drittel der Breite, und Grafik- und Textfenster teilen sich den Rest.

Weil das der gewöhnliche Fensterzustand ist und keine eigene Einstellung, wird er beim Schließen von BASIC-256 mit der übrigen Fenstergeometrie gespeichert, genauso wie wenn du diese Schaltflächen selbst drückst. Ein Programm, das das Fenster maximiert, hinterlässt es also beim nächsten Start von BASIC-256 maximiert. Setze ein **maximize 0** ans Ende des Programms, wenn du das nicht willst.

Anders als [EditVisible](./editvisible.md), [GraphVisible](./graphvisible.md) und [OutputVisible](./outputvisible.md), die die Bereiche im Hauptfenster ein- und ausblenden, verändert **maximize** das Hauptfenster selbst. Beides lässt sich kombinieren – blende die Bereiche aus, die du nicht brauchst, und maximiere dann, was übrig ist.

Zwei Fälle, in denen die Anweisung nichts tut:

- Ein Programm, das mit der [Kommandozeilenoption](./commandline.md) **-f** (**--full**) gestartet wurde, wird auf den verfügbaren Bildschirm vergrößert, ohne je maximiert zu werden; **maximize 0** findet dort also nichts zum Wiederherstellen. **maximize 1** funktioniert trotzdem.
- Ein Programm, das mit **-s** (**--silent**) gestartet wurde, hat überhaupt kein Fenster auf dem Bildschirm, deshalb bewirkt keiner der beiden Werte etwas.

### Beispiel

    print "filling the screen"
    editvisible 0
    maximize 1
    pause 2

    print "and back the way it was found"
    maximize 0
    editvisible 1

### Siehe auch

[Kommandozeilenoptionen](./commandline.md), [EditVisible](./editvisible.md), [Graphsize](./graphsize.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md), [MainToolbarVisible](./maintoolbarvisible.md), [Ostype](./ostype.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [System](./system.md), [Version](./version.md)

### Neu in Version

2.1.0.0
