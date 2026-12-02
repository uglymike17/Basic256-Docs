---
title: "Fehlersuche in der IDE"
sidebar_label: "Fehlersuche in der IDE"
---

## Fehlersuche in der IDE

Wenn ein Programm nicht tut, was du erwartest, kannst du ihm mit dem Debugger der IDE bei der Arbeit zusehen. Er führt das Programm Zeile für Zeile aus, hebt die Zeile hervor, die als Nächstes ausgeführt wird, und zeigt jede Variable im Fenster Variablen-Beobachtung, sobald sie sich ändert.

### Das Menü Ausführen

| Befehl | Taste | Was er tut |
|-------------------------------|-------------|--------------------------------------------------------|
| Ausführen | F5 | das Programm normal ausführen |
| Debuggen | Strg+F5 | das Programm im Debugger starten, angehalten vor seiner ersten Zeile |
| Einzelschritt | F11 | eine Zeile ausführen und wieder anhalten |
| Prozedurschritt | F10 | die ganze Zeile ausführen, samt jedem GOSUB, Unterprogramm und jeder Funktion, die sie aufruft, und an der nächsten Zeile anhalten |
| Ausführen bis Rücksprung | Umschalt+F11 | weiterlaufen, bis das GOSUB, das Unterprogramm oder die Funktion, in der das Programm gerade ist, zurückgekehrt ist |
| Ausführen bis | Strg+F11 | weiterlaufen bis zum nächsten Haltepunkt |
| Pause | F6 | ein laufendes Programm an der nächsten Zeile anhalten, die es erreicht |
| Stopp | Umschalt+F5 | das Programm beenden |
| Alle Haltepunkte entfernen | | jeden Haltepunkt aus dem Programm entfernen |

Debuggen, Einzelschritt, Ausführen bis, Pause und Stopp gibt es auch in der Hauptsymbolleiste. Prozedurschritt und Ausführen bis Rücksprung gibt es nur im Menü Ausführen.

### Haltepunkte

Klicke in den grauen Streifen neben einer Zeilennummer, um einen Haltepunkt zu setzen: Ein roter Punkt erscheint, und **Ausführen bis** hält kurz vor dieser Zeile an. Ein erneuter Klick auf den Punkt entfernt ihn. Haltepunkte lassen sich vor einem Lauf setzen und während der Debugger angehalten ist, aber nicht während eines normalen Laufs.

### Einzelschritt, Prozedurschritt und Ausführen bis Rücksprung

Die drei Schrittbefehle unterscheiden sich nur darin, was sie mit einem [Gosub](./gosub.md), einem Aufruf eines Unterprogramms mit [Call](./call.md) oder einer [Function](./function.md) machen:

- **Einzelschritt** geht hinein und hält an der ersten Zeile darin an.
- **Prozedurschritt** führt die ganze Zeile aus, mit allem, was sie aufruft, und hält an der nächsten Zeile an.
- **Ausführen bis Rücksprung** läuft weiter, bis das GOSUB, das Unterprogramm oder die Funktion, in der das Programm gerade ist, zurückgekehrt ist, und hält wieder an der Zeile an, die es aufgerufen hat. So siehst du, was mit dem Ergebnis passiert. Diesen Befehl kannst du nur wählen, wenn das Programm in einem solchen Aufruf angehalten ist.

So funktioniert es: Der Debugger zählt mit, wie tief das Programm in Aufrufen steckt. Jedes GOSUB, jedes CALL und jeder Funktionsaufruf zählt eins dazu, jedes RETURN (oder END SUBROUTINE, END FUNCTION) eins weg; das Hauptprogramm hat die Tiefe 0. Wenn du **Prozedurschritt** drückst, merkt sich der Debugger die Tiefe, bei der er angehalten hat, und läuft weiter bis zu einer Zeile mit derselben oder einer kleineren Tiefe. **Ausführen bis Rücksprung** läuft weiter bis zu einer Zeile mit kleinerer Tiefe. Weil nur die Tiefe zählt, klappt das auch bei einer Funktion, die sich selbst aufruft: Ein Prozedurschritt auf einer Zeile, die sie aufruft, führt alle Aufrufe darin aus, egal wie viele es sind. Ein Prozedurschritt auf der letzten Zeile einer Funktion führt, genau wie Ausführen bis Rücksprung, zurück zu der Zeile, die sie aufgerufen hat.

Beide halten unterwegs trotzdem an einem Haltepunkt oder bei einem Fehler an, und sie laufen mit der Debug-Geschwindigkeit aus den Einstellungen, wie **Ausführen bis**.

    total = 0
    for i = 1 to 3
       total = total + square(i)
    next i
    print total
    end

    function square(n)
       return n * n
    end function

Starte es mit **Debuggen** und drücke **Einzelschritt**, bis Zeile 3 hervorgehoben ist, dann noch einmal **Einzelschritt**: Der Debugger geht in square hinein und hält bei return n * n an. Drücke **Ausführen bis Rücksprung**, und er ist wieder an Zeile 3, wo das Ergebnis zu total addiert wird. Drückst du an Zeile 3 stattdessen **Prozedurschritt**, läuft square ohne anzuhalten durch, und der Debugger hält an Zeile 4 an.

### Das Fenster Variablen-Beobachtung

**Ansicht ▸ Variablen-Beobachtung** zeigt es an. Jede Variable hat eine Zeile mit drei Spalten:

- **Ebene - Name**: Ebene 0 ist das Hauptprogramm. Die Variablen einer [Function](./function.md) oder [Subroutine](./subroutine.md) haben Ebene 1, die einer von dort aufgerufenen Funktion Ebene 2 und so weiter; sie verschwinden, sobald sie zurückkehrt.
- **Typ**: **I** Ganzzahl, **F** Gleitkommazahl, **S** Zeichenkette, **A** Array, **M** Map, **REF** eine mit [Ref](./ref.md) übergebene Variable.
- **Wert**: Ein Array zeigt seine Größe, etwa [3] oder [10,4], eine Map, wie viele Schlüssel sie hat; klicke auf den Pfeil davor, um die Elemente zu sehen.

Damit das Fenster schnell bleibt, zeigt ein Array oder eine Map die ersten 1000 Elemente und danach eine Zeile, die sagt, wie viele es noch gibt; eine Zeichenkette zeigt ihre ersten 1000 Zeichen.

Während eines normalen Laufs wird das Fenster nicht aktualisiert. Die Anweisung [VariableWatch](./variablewatch.md) zeigt eine Variable darin an, während das Programm ohne Debugger läuft; das ist praktisch in einer Spielschleife, in der Einzelschritte zu langsam wären.

### Debug-Geschwindigkeit

**Bearbeiten ▸ Einstellungen** hat auf der Registerkarte **Benutzer** einen Schieberegler **Debug-Geschwindigkeit**. Er bestimmt, wie **Ausführen bis** auf dem Weg zu einem Haltepunkt läuft. Überall außer am Ende **Schnell** hebt es jede Zeile hervor, während sie läuft, und wartet nach jeder ein wenig, damit du dem Programm folgen kannst. Am Ende **Schnell** läuft **Ausführen bis** mit voller Geschwindigkeit, und das Fenster Variablen-Beobachtung wird auf den neuesten Stand gebracht, wenn das Programm anhält. Diese Einstellung ist die richtige, wenn vor einem Haltepunkt viel Arbeit liegt, etwa das Zeichnen eines Fraktals.

### Pause

**Pause** hält ein laufendes Programm an der nächsten Zeile an, die es erreicht, egal ob es mit **Ausführen** oder mit **Debuggen** gestartet wurde. Von da an ist es ein Lauf im Debugger: Das Fenster Variablen-Beobachtung füllt sich mit allen Variablen, und du kannst Einzelschritte machen, Haltepunkte setzen, bis zu einem laufen oder das Programm beenden. So findest du am schnellsten heraus, wo ein Programm in einer Schleife festhängt.

### Wenn das Programm bei einem Fehler anhält

Bei einem Lauf im Debugger beendet ein Fehler das Programm nicht sofort. Das Programm hält auf der Zeile mit dem Fehler an, die hervorgehoben wird, und die Statusleiste meldet, dass es bei einem Fehler angehalten hat; so kannst du dir zuerst die Variablen ansehen, die dazu geführt haben. Drücke **Stopp**, um den Lauf zu beenden. Fehler, die mit [Try](./try.md) oder [OnError](./onerror.md) abgefangen werden, werden wie gewohnt behandelt, und ein normaler Lauf endet bei einem Fehler wie bisher.

### Ein Programm, das den Editor ausblendet

Ein Programm kann das Editorfenster mit [EditVisible](./editvisible.md) 0 ausblenden. Immer wenn der Debugger anhält, an einem Haltepunkt, nach einem Einzelschritt, bei einer Pause oder einem Fehler, wird das Editorfenster wieder angezeigt, mit der Zeile im Blick, an der er angehalten hat.

### Eingebundene Dateien

Der Debugger geht nur durch das Hauptprogramm. Code aus einer Datei, die mit [Include](./include.md) eingebunden wurde, läuft ohne anzuhalten, auch an Haltepunkten, und eine **Pause** wirkt erst, wenn das Programm wieder im Hauptprogramm ist.

### Beispiel

Dieses Programm soll den Durchschnitt von fünf Testergebnissen ausgeben, 79.8, gibt aber 17.6 aus:

    scores = {72, 85, 90, 64, 88}
    for i = 0 to 4
       total = 0
       total = total + scores[i]
    next i
    print "Average: " + total / 5

Starte es mit **Debuggen** und drücke ein paar Mal **Einzelschritt**, während du total im Fenster Variablen-Beobachtung beobachtest. Bei jedem Schleifendurchlauf setzt Zeile 3 total wieder auf 0, also enthält es am Ende nur das letzte Ergebnis, und 88 / 5 ist 17.6. Wenn du total = 0 über das for schiebst, ist der Fehler behoben.

### Siehe auch

[Kommandozeilenoptionen](./commandline.md), [EditVisible](./editvisible.md), [Include](./include.md), [OnError](./onerror.md), [Ref](./ref.md), [Try](./try.md), [VariableWatch](./variablewatch.md)

### Verfügbarkeit

Pause, das Anhalten bei einem Fehler, Ausführen bis mit voller Geschwindigkeit, das Anzeigen des Editors, wenn der Debugger anhält, Prozedurschritt und Ausführen bis Rücksprung gehören zum [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256) und wurden in BASIC-256 2.3.3 hinzugefügt.
