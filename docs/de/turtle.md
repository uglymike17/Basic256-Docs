---
title: "Turtle-Grafik"
sidebar_label: "Turtle-Grafik"
---

## Turtle-Grafik

`turtle.kbs` ist ein [Modul](./modules.md), das mit BASIC-256 ausgeliefert wird. Es fügt eine **Turtle** (Schildkröte) hinzu: einen gedachten Stift, den du mit Befehlen wie *geh vorwärts* und *dreh dich nach rechts* lenkst, statt Koordinaten auszurechnen. Ein Quadrat zu zeichnen wird so zur vierfachen Wiederholung eines Befehls statt zu vier Sätzen von Endpunkten.

Du holst es mit einer einzigen Zeile in ein Programm:

    include "turtle.kbs"

Jeder Befehl, den es hinzufügt, beginnt mit `tu_`, sodass der Wortschatz der Turtle nie mit dem der Sprache, deines Programms oder eines anderen Moduls zusammenstößt (siehe [warum jeder Name ein Präfix hat](./modules.md#why-every-name-has-a-prefix)). Weil es ein Modul und kein Teil der Sprache ist, gibt es diese Namen nur in Programmen, die die Datei einbinden.

### Vereinbarungen

Winkel werden in **Grad** angegeben, **im Uhrzeigersinn ab Norden** gemessen – so, wie es bei Turtle-Grafik schon immer war:

|     |     |
|-----|-----|
| 0 | Norden / oben |
| 90 | Osten / rechts |
| 180 | Süden / unten |
| 270 | Westen / links |

[Sin](./sin.md) und [Cos](./cos.md) der Sprache erwarten das Bogenmaß, die Turtle aber nicht – hast du einen Winkel im Bogenmaß, rechne ihn mit [Degrees](./degrees.md) um:

    call tu_right(degrees(a))

Die Turtle beginnt **in der Mitte des Grafikfensters, mit Blick nach Norden und abgesenktem Stift**. Die Turtle selbst wird nicht gezeichnet: Sie hinterlässt eine Spur, sie ist kein Cursor auf dem Bildschirm.

### Die Turtle bewegen

| Befehl | Wirkung |
|-------------------------|--------------------------------------------------|
| `call tu_forward(d)` | *d* Pixel in der aktuellen Blickrichtung gehen |
| `call tu_backward(d)` | *d* Pixel gegen die aktuelle Blickrichtung gehen |
| `call tu_goto(x, y)` | zum Punkt (*x*, *y*) gehen |
| `call tu_home()` | zurück in die Mitte des Grafikfensters gehen |
| `call tu_reset()` | zurück zum Anfang: mittig, Blick nach Norden, Stift unten |

Jeder dieser Befehle zeichnet eine Linie, wenn der Stift unten ist, und bewegt sich lautlos, wenn er oben ist – außer `tu_reset`, das nie zeichnet.

`tu_backward` lässt die Turtle rückwärts gehen; es dreht sie nicht um, die Blickrichtung bleibt also gleich. Ebenso trägt `tu_goto` die Turtle zum neuen Punkt, ohne sie in diese Richtung zu drehen. `tu_home` stellt nur die Position wieder her und lässt Blickrichtung und Stift, wie sie sind; erst `tu_reset` setzt alles zurück.

### Drehen

| Befehl | Wirkung |
|-------------------------|--------------------------------------------------|
| `call tu_right(a)` | *a* Grad im Uhrzeigersinn drehen, ohne sich zu bewegen |
| `call tu_left(a)` | *a* Grad gegen den Uhrzeigersinn drehen, ohne sich zu bewegen |
| `call tu_setheading(a)` | in Richtung *a* Grad im Uhrzeigersinn ab Norden blicken |

`tu_right` und `tu_left` sind relativ – sie drehen die Turtle von dort aus, wohin sie schon zeigt. `tu_setheading` ist absolut und ignoriert die vorige Blickrichtung ganz.

### Der Stift

| Befehl | Wirkung |
|-------------------------|--------------------------------------------------|
| `call tu_pendown()` | die Turtle hinterlässt ab hier eine Spur |
| `call tu_penup()` | die Turtle bewegt sich ab hier, ohne zu zeichnen |

Nur *ob* der Stift zeichnet, steckt im Modul. *Womit* er zeichnet, bleibt bei den Anweisungen der Sprache, und sie gelten für die Linien der Turtle genauso wie für alles andere: [Color](./color.md) setzt die Stiftfarbe, [PenWidth](./penwidth.md) seine Breite, und [Clg](./clg.md) löscht die Leinwand.

### Die Turtle abfragen

| Funktion | Gibt zurück |
|-------------------------|--------------------------------------------------|
| `tu_x()` | die x-Position der Turtle |
| `tu_y()` | die y-Position der Turtle |
| `tu_getheading()` | die Blickrichtung in Grad, 0 bis knapp unter 360 |
| `tu_getpen()` | 1, wenn der Stift unten ist, 0, wenn er oben ist |

Damit kann ein Programm mit der Turtle rechnen, Turtle-Zeichnungen mit gewöhnlichem Zeichnen über Koordinaten mischen oder die Turtle dorthin zurücksetzen, wo es sie vorgefunden hat. Um einen Kreis dorthin zu setzen, wo die Turtle steht:

    circle tu_x(), tu_y(), 5

Sie ermöglichen auch verzweigte Figuren: Eine Routine, die einen Ast zeichnet, kann sich Position und Blickrichtung merken, mit denen sie begonnen hat, und sie wiederherstellen, bevor der nächste Ast beginnt.

### Hilfe

`call tu_help()` gibt eine Übersicht aller Befehle im Textausgabefenster aus.

### Kurzformen

| Kurzform | Dasselbe wie |
|-------------------------|--------------------------------------------------|
| `tu_fw(d)` | `tu_forward(d)` |
| `tu_bw(d)` | `tu_backward(d)` |
| `tu_r(a)` | `tu_right(a)` |
| `tu_l(a)` | `tu_left(a)` |
| `tu_pd()` | `tu_pendown()` |
| `tu_pu()` | `tu_penup()` |

Das sind einfache Weiterleitungen; was für den langen Namen gilt, gilt also auch für den kurzen. Beachte, dass sie deinem eigenen Programm diese Namen wegnehmen: Ein Programm, das `turtle.kbs` einbindet, kann `tu_r` oder `tu_l` nicht auch als Variable verwenden.

### Beispiel

Zwölf Quadrate, jedes ein Stück weiter gedreht als das vorige:

    include "turtle.kbs"

    clg white
    color blue

    for n = 1 to 12
       for side = 1 to 4
          call tu_forward(140)
          call tu_right(90)
       next side
       call tu_right(30)
    next n

zeichnet\
![Turtle-Grafik](@site/static/img/wiki/turtle.png)

Die innere Schleife zeichnet ein Quadrat – vorwärts und drehen, viermal, die Drehung ist 360 / 4. Die äußere Schleife dreht zwischen den Quadraten um 30 Grad, also 360 / 12. Nirgendwo im Programm wird eine Koordinate ausgerechnet.

Eine längere Rundreise durch das Modul, mit einem rekursiven Baum, liegt als `Examples/Turtle/turtle_demo.kbs` bei.

### Wann die Turtle platziert wird

Die Turtle wird beim **ersten `tu_`-Befehl des Programms** platziert, nicht beim Einbinden der Datei. Das ist wichtig, weil der Startpunkt die Mitte des Grafikfensters ist und [GraphSize](./graphsize.md) meist nach dem include aufgerufen wird. Weil die Turtle erst bei der ersten Verwendung platziert wird, dürfen die beiden in beliebiger Reihenfolge stehen, und die Turtle beginnt trotzdem in der Mitte der Leinwand, auf der du tatsächlich zeichnest.

Änderst du die Größe des Grafikfensters, *nachdem* sich die Turtle schon bewegt hat, rufe `tu_reset()` auf, um sie auf die neue Größe zu zentrieren.

### Hinweise

Die y-Koordinate auf dem Bildschirm wächst in BASIC-256 **nach unten**, wie bei [Line](./line.md) und jeder anderen Grafikanweisung; Norden ist also die Richtung, in der y kleiner wird. Das Modul berücksichtigt das; Programme, die die Turtle verwenden, müssen es nicht.

Der Zustand der Turtle steht in den Variablen `tu_state_x`, `tu_state_y`, `tu_state_h`, `tu_state_pen` und `tu_state_ready`. Sie sind [Global](./global.md); vermeide diese fünf Namen also in einem Programm, das das Modul einbindet, und ändere sie nur über die obigen Befehle.

### Siehe auch

[Module](./modules.md), [Include](./include.md), [Call](./call.md), [Subroutine](./subroutine.md), [Color](./color.md), [PenWidth](./penwidth.md), [Clg](./clg.md), [GraphSize](./graphsize.md), [Line](./line.md), [Degrees](./degrees.md)

### Verfügbarkeit

Die mitgelieferte Modulbibliothek gehört zum [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256). `turtle.kbs` kam in BASIC-256 2.2 hinzu. In 2.3.1 wurden seine Befehle von `t_` in `tu_` umbenannt und `tu_help` hinzugefügt; Programme, die für eine frühere Version geschrieben wurden, brauchen die neuen Namen.
