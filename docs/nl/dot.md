---
title: "Dot"
sidebar_label: "Dot"
---

## Dot (Operator)

### Formaat

[vectorA](./arrays.md) **dot** [vectorB](./arrays.md)

geeft [decimale_uitdrukking](./floatexpressions.md) of [gehele_uitdrukking](./integerexpressions.md) terug, afhankelijk van het type van de elementen.

### Beschrijving

Geeft het inwendig product (dot product) van twee vectoren terug — de twee [tabellen](./arrays.md) element per element vermenigvuldigd en opgeteld. Het is precies nul als de twee vectoren loodrecht op elkaar staan.

De twee vectoren moeten evenveel elementen hebben, maar ze hoeven niet dezelfde vorm te hebben: een rij, een kolom of wat [Mat Trn](./mat.md) teruggeeft, telt allemaal als vector, omdat de elementen gelezen worden in de volgorde waarin ze bewaard zijn.

Zijn alle elementen van beide vectoren gehele getallen, dan is het antwoord een geheel getal; staat er ergens een breuk, dan is het antwoord een breuk.

**dot** heeft meer voorrang dan een vergelijking en minder dan **[cross](./cross.md)**, dus `a dot b cross c` is `a dot (b cross c)` en `a dot b = 0` is `(a dot b) = 0`.

### Voorbeeld

    print {1,2,3} dot {4,5,6}
    print {3,4} dot {3,4}

    # de cosinus van de hoek tussen twee vectoren
    a = {1,0}
    b = {0,1}
    print (a dot b) / (norm(a) * norm(b))

toont

    32
    25
    0

### Fouten

| Fout | Oorzaak                                                    |
|------|------------------------------------------------------------|
| 136  | Een operand is geen tabel.                                 |
| 137  | De twee vectoren hebben niet evenveel elementen.           |
| 139  | Een element van de vector heeft nooit een waarde gekregen. |

### Zie ook

[Arrays](./arrays.md), [Cross](./cross.md), [Mat](./mat.md), [Norm](./norm.md), [Unit](./unit.md), [Vector Operators](./vectoroperators.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.2 | Nieuw in deze versie |
