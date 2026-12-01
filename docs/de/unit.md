---
title: "Unit"
sidebar_label: "Unit"
---

## Unit (Funktion)

### Format

**unit** ( [Vektor](./arrays.md) )

gibt ein [Array](./arrays.md) zurück.

### Beschreibung

Gibt denselben Vektor auf die Länge eins gebracht zurück – eine Richtung, aus der die Entfernung herausgenommen ist. Jedes Element des Vektors im [Array](./arrays.md) wird durch die Länge des Vektors geteilt, die **[norm](./norm.md)** liefert.

Das Ergebnis behält die Form des übergebenen Vektors, und jedes seiner Elemente ist eine Dezimalzahl.

Das braucht ein Programm immer dann, wenn sich etwas mit einer festen Geschwindigkeit bewegen soll, egal wie weit sein Ziel entfernt ist: **unit** des Abstands zwischen zwei Punkten ist ein Schritt der Länge genau eins in Richtung Ziel; mit einer Geschwindigkeit multipliziert, bewegt er also genau so weit und nicht weiter.

**unit** eines Vektors ohne Länge – eines, dessen Elemente alle null sind – ist ein Fehler, weil es keine Richtung zurückzugeben gibt. Wo das passieren kann, prüfe vorher die Länge mit **[norm](./norm.md)** oder fange den Fehler mit [Try](./try.md) ab.

### Beispiel

    u = unit({3,4})
    print u[0,0]; ","; u[0,1]
    print norm(u)

    # ball_x, ball_y drei Pixel in Richtung target_x, target_y bewegen
    gap = {target_x - ball_x, target_y - ball_y}
    if norm(gap) > 0 then
       step = unit(gap)
       ball_x = ball_x + step[0,0] * 3
       ball_y = ball_y + step[0,1] * 3
    end if

gibt aus

    0.6,0.8
    1.0

### Fehler

| Fehler | Ursache |
|----|----|
| 136 | Der übergebene Wert ist kein Array. |
| 139 | Einem Element des Vektors wurde nie ein Wert gegeben. |
| 140 | Der Vektor hat keine Länge und deshalb keine Richtung. |

### Siehe auch

[Arrays](./arrays.md), [Cross](./cross.md), [Dot](./dot.md), [Norm](./norm.md), [Try](./try.md), [Vektoroperatoren](./vectoroperators.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.2     | Neu in dieser Version |
