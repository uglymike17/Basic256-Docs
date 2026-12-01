---
title: "Include"
sidebar_label: "Include"
---

## Include (Anweisung)

### Format

**include** ["Dateiname"](./stringconstants.md)

### Beschreibung

Lädt beim Übersetzen (wenn die Ausführen-Schaltfläche gedrückt wird) eine externe Quelldatei in das Programm. Das Argument der Include-Anweisung muss eine Zeichenkettenkonstante sein.

### Beispiel

##### gespeichert als smilerandom.kbs

    include "smilesubroutine.kbs"
    clg
    while true
       call drawsmile(300*rand, 300*rand, 50*rand+5)
    end while
    end

##### gespeichert als smilesubroutine.kbs

    subroutine drawsmile(x,y,r)
       # ein Smiley mit dem Mittelpunkt x,y und dem Radius r zeichnen
       # Lage und Größe von allem als Bruchteile des Radius festlegen
       color black, yellow
       penwidth 1
       circle x, y, r
       color black
       circle x, y+.2*r, .5*r
       color yellow
       circle x, y, .5*r
       color black
       eye = int(.1*r)
       if eye=0 then eye = 1
       circle x-.35*r, y-.3*r, eye
       circle x+.35*r, y-.3*r, eye
    end subroutine

### Siehe auch

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.9.69 | Neu in dieser Version |
