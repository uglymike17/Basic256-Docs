---
title: "Norm"
sidebar_label: "Norm"
---

## Norm (Functie)

### Formaat

**norm** ( [vector](./arrays.md) )

geeft [decimale_uitdrukking](./floatexpressions.md) terug.

### Beschrijving

Geeft de lengte terug van een vector in een [tabel](./arrays.md) — de vierkantswortel van de som van de kwadraten van de elementen. Dat is hetzelfde als de vierkantswortel van **v [dot](./dot.md) v**.

Het aantal elementen maakt niet uit, en de vorm ook niet: de elementen worden gelezen in de volgorde waarin ze bewaard zijn, dus een rij, een kolom of wat [Mat Trn](./mat.md) teruggeeft, telt allemaal als vector.

Het antwoord is altijd een decimaal getal, ook als het een geheel getal lijkt, want een vierkantswortel is alleen bij toeval een geheel getal.

**norm** geeft de lengte; **[unit](./unit.md)** geeft de richting.

### Voorbeeld

    print norm({3,4})
    print norm({2,3,6})
    print norm({0,0,0})

    # a length is the square root of the dot product of a vector with itself
    v = {1,2,3}
    print norm(v)
    print sqr(v dot v)

toont

    5.0
    7.0
    0.0
    3.74165738677
    3.74165738677

### Fouten

| Fout | Oorzaak                                                    |
|------|------------------------------------------------------------|
| 136  | De waarde die je meegeeft is geen tabel.                   |
| 139  | Een element van de vector heeft nooit een waarde gekregen. |

### Zie ook

[Arrays](./arrays.md), [Cross](./cross.md), [Dot](./dot.md), [Sqr](./sqr.md), [Unit](./unit.md), [Vector Operators](./vectoroperators.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.2 | Nieuw in deze versie |
