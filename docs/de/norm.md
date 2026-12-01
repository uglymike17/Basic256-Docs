---
title: "Norm"
sidebar_label: "Norm"
---

## Norm (Funktion)

### Format

**norm** ( [Vektor](./arrays.md) )

gibt [Gleitkomma_Ausdruck](./floatexpressions.md) zurück

### Beschreibung

Gibt die Länge eines Vektors in einem [Array](./arrays.md) zurück – die Quadratwurzel aus der Summe der Quadrate seiner Elemente, also dasselbe wie die Quadratwurzel aus **v [dot](./dot.md) v**.

Jede Anzahl von Elementen ist möglich, und die Form spielt keine Rolle: Die Elemente werden in der gespeicherten Reihenfolge gelesen, sodass eine Zeile, eine Spalte oder was immer [Mat Trn](./mat.md) zurückgibt, als Vektor zählt.

Das Ergebnis ist immer eine Dezimalzahl, auch wenn es glatt aufgeht, denn eine Quadratwurzel ist nur zufällig eine ganze Zahl.

**norm** liefert die Länge, **[unit](./unit.md)** die Richtung.

### Beispiel

    print norm({3,4})
    print norm({2,3,6})
    print norm({0,0,0})

    # eine Länge ist die Quadratwurzel des Skalarprodukts eines Vektors mit sich selbst
    v = {1,2,3}
    print norm(v)
    print sqr(v dot v)

gibt aus

    5.0
    7.0
    0.0
    3.74165738677
    3.74165738677

### Fehler

| Fehler | Ursache |
|----|----|
| 136 | Der übergebene Wert ist kein Array. |
| 139 | Einem Element des Vektors wurde nie ein Wert gegeben. |

### Siehe auch

[Arrays](./arrays.md), [Cross](./cross.md), [Dot](./dot.md), [Sqr](./sqr.md), [Unit](./unit.md), [Vektoroperatoren](./vectoroperators.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.2     | Neu in dieser Version |
