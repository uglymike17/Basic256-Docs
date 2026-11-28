---
title: "Cross"
sidebar_label: "Cross"
---

## Cross (Operator)

### Formaat

[vectorA](./arrays.md) **cross** [vectorB](./arrays.md)

geeft een [tabel](./arrays.md) terug als beide vectoren drie elementen hebben, en een [decimale_uitdrukking](./floatexpressions.md) of [gehele_uitdrukking](./integerexpressions.md) als ze er twee hebben.

### Beschrijving

Geeft het uitwendig product (cross product) terug van twee vectoren in [tabellen](./arrays.md).

Hebben beide vectoren **drie** elementen, dan is het antwoord de vector die loodrecht op allebei staat, en die krijgt de vorm van de linkse vector — een rij in geeft een rij uit, een kolom geeft een kolom.

Hebben beide vectoren **twee** elementen, dan is het antwoord één getal: het getal dat het derde element van het driedimensionale antwoord zou zijn. Het teken ervan zegt in welke richting de twee vectoren draaien; zo vindt een tweedimensionaal programma een draaimoment, een draairichting, of aan welke kant van een lijn een punt ligt. Het is nul als de twee vectoren evenwijdig zijn.

De twee vectoren moeten evenveel elementen hebben, en dat aantal moet twee of drie zijn. Zijn alle elementen van beide gehele getallen, dan bestaat het antwoord ook uit gehele getallen.

**cross** heeft meer voorrang dan **[dot](./dot.md)**, dus `a cross b dot c` is `(a cross b) dot c` en `a dot b cross c` is `a dot (b cross c)`.

### Voorbeeld

    c = {1,2,3} cross {4,5,6}
    print c[0,0]; ","; c[0,1]; ","; c[0,2]
    print c dot {1,2,3}

    print {3,4} cross {5,6}
    print {2,4} cross {1,2}

toont

    -3,6,-3
    0
    -2
    0

De nul op de tweede regel komt doordat het uitwendig product loodrecht staat op de vectoren waaruit het gemaakt werd, en de nul op de laatste regel komt van twee evenwijdige vectoren.

### Fouten

| Fout | Oorzaak                                                    |
|------|------------------------------------------------------------|
| 136  | Een operand is geen tabel.                                 |
| 137  | De twee vectoren hebben niet evenveel elementen.           |
| 138  | De vectoren hebben niet twee of drie elementen.            |
| 139  | Een element van de vector heeft nooit een waarde gekregen. |

### Zie ook

[Arrays](./arrays.md), [Dot](./dot.md), [Mat](./mat.md), [Norm](./norm.md), [Unit](./unit.md), [Vector Operators](./vectoroperators.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.2 | Nieuw in deze versie |
