---
title: "Vectoroperatoren"
sidebar_label: "Vectoroperatoren"
---

## Dot, Cross, Norm, Unit

### Formaat

[vectorA](./arrays.md) **dot** [vectorB](./arrays.md)\
[vectorA](./arrays.md) **cross** [vectorB](./arrays.md)\
**norm** ( [vector](./arrays.md) )\
**unit** ( [vector](./arrays.md) )

### Beschrijving

De vectoroperatoren doen het rekenwerk met vectoren op gewone [tabellen](./arrays.md) van BASIC-256. Het is geen nieuwe soort variabele — een vector is gewoon een tabel met de getallen van de vector, gemaakt met [Dim](./dim.md) of uitgeschreven als [tabel-letterwaarde](./arrays.md).

    Velocity = {3, 4}          # a two dimensional vector
    Facing = {0, 0, 1}         # a three dimensional one

Een tabel wordt gelezen als een gewone lijst van haar elementen, in de volgorde waarin ze bewaard zijn, dus een rij, een kolom en wat [Mat Trn](./mat.md) teruggeeft, werken allemaal als vector. Alleen het **aantal** elementen moet aan beide kanten hetzelfde zijn — niet de vorm.

| Operator      | Geeft                   | Beschrijving                                                                                                                |
|---------------|-------------------------|-----------------------------------------------------------------------------------------------------------------------------|
| a **dot** b   | een getal               | Het inwendig product. Hoeveel de twee vectoren in dezelfde richting wijzen.                                                 |
| a **cross** b | een vector of een getal | Het uitwendig product. Een vector als beide kanten drie elementen hebben; het ene draaigetal als ze er allebei twee hebben. |
| **norm**(v)   | een getal               | De lengte van de vector.                                                                                                    |
| **unit**(v)   | een vector              | Dezelfde vector, geschaald tot lengte één.                                                                                  |

Gehele getallen blijven gehele getallen. Het inwendig product van twee vectoren met gehele getallen is een geheel getal, precies zoals **a \* b** dat is voor twee losse waarden, en een breuk ergens maakt van het antwoord een breuk. **norm** en **unit** zijn de uitzondering — een vierkantswortel is alleen bij toeval een geheel getal, dus hun antwoorden zijn altijd decimale getallen.

#### Dot

**a dot b** vermenigvuldigt de twee vectoren element per element en telt de resultaten op.

    print {1,2,3} dot {4,5,6}

toont

    32

omdat 1×4 + 2×5 + 3×6 gelijk is aan 32.

Het inwendig product is hetzelfde, in welke volgorde je het ook schrijft, en het is precies nul als de twee vectoren loodrecht op elkaar staan. Het is ook **norm**(a) × **norm**(b) × de cosinus van de hoek ertussen, en zo vind je meestal die hoek:

    cosine = (a dot b) / (norm(a) * norm(b))
    print degrees(acos(cosine))

Beide vectoren moeten evenveel elementen hebben. Elk aantal elementen mag — twee, drie of honderd.

#### Cross

**a cross b** geeft in drie dimensies de vector die loodrecht op allebei staat:

    c = {1,2,3} cross {4,5,6}
    print c[0,0]; ","; c[0,1]; ","; c[0,2]

toont

    -3,6,-3

Het antwoord krijgt de vorm van de linkse vector, dus een rij maal om het even wat geeft een rij, en een kolom geeft een kolom.

**a cross b** geeft in twee dimensies één getal in plaats van een vector — het getal dat het derde element van het driedimensionale antwoord zou zijn:

    print {3,4} cross {5,6}

toont

    -2

Het teken van dat getal zegt in welke richting de twee vectoren draaien; zo vindt een tweedimensionaal programma een draaimoment, een draairichting, of aan welke kant van een lijn een punt ligt. Het is nul als de twee vectoren evenwijdig zijn.

Een uitwendig product van iets anders dan twee of drie elementen geeft een fout.

#### Norm

**norm**(v) is de lengte van de vector — de vierkantswortel van de som van de kwadraten van de elementen, en dat is hetzelfde als de vierkantswortel van **v dot v**.

    print norm({3,4})

toont

    5.0

Het werkt voor elk aantal elementen, en het antwoord is altijd een decimaal getal.

#### Unit

**unit**(v) is dezelfde vector, geschaald tot lengte één, in de vorm waarin hij binnenkwam. Het is een richting zonder de afstand, en dat heb je nodig als iets met een vaste snelheid moet bewegen, hoe ver het doel ook is.

    u = unit({3,4})
    print u[0,0]; ","; u[0,1]

toont

    0.6,0.8

Elk element van het antwoord is een decimaal getal. **unit** van een vector zonder lengte — een waarvan alle elementen nul zijn — geeft een fout, want er is geen richting om terug te geven.

#### Volgorde van de bewerkingen

**cross** heeft meer voorrang dan **dot**, en allebei hebben ze meer voorrang dan een vergelijking. Zo lezen de twee drievoudige producten zoals ze op papier geschreven worden, en kan je een inwendig product vergelijken zonder haakjes:

    a dot b cross c        is    a dot (b cross c)
    a cross b dot c        is    (a cross b) dot c
    if a dot b = 0 then    is    if (a dot b) = 0 then

Zie [Volgorde van de bewerkingen](./orderofoperators.md) voor hun plaats tussen de rest.

### Voorbeeld

    # de hoek tussen twee vectoren, en de richting loodrecht op allebei

    a = {1, 0, 0}
    b = {0, 1, 0}

    print "a dot b       = "; a dot b
    print "angle         = "; degrees(acos((a dot b) / (norm(a) * norm(b)))); " degrees"

    c = a cross b
    print "a cross b     = "; c[0,0]; ","; c[0,1]; ","; c[0,2]
    print "loodrecht op a  "; (c dot a) = 0
    print "loodrecht op b  "; (c dot b) = 0

    print "lengte van {3,4,12} = "; norm({3,4,12})

    u = unit({3, 4})
    print "unit van {3,4} = "; u[0,0]; ","; u[0,1]
    print "en zijn lengte = "; norm(u)

toont

    a dot b       = 0
    angle         = 90 degrees
    a cross b     = 0,0,1
    at right angles to a  1
    at right angles to b  1
    length of {3,4,12} = 13.0
    unit of {3,4} = 0.6,0.8
    and its length = 1.0

### Fouten

Al deze fouten kan je opvangen met [Try](./try.md) of [OnError](./onerror.md).

| Fout | Oorzaak                                                                         |
|------|---------------------------------------------------------------------------------|
| 136  | Een operand is geen tabel.                                                      |
| 137  | **dot** of **cross** kreeg twee vectoren met een verschillend aantal elementen. |
| 138  | **cross** kreeg vectoren met iets anders dan twee of drie elementen.            |
| 139  | Een element van de vector heeft nooit een waarde gekregen.                      |
| 140  | **unit** kreeg een vector met lengte nul.                                       |

### Een langer voorbeeld

Het programma **Examples/Physics/VectorProducts.kbs**, dat bij BASIC-256 hoort, behandelt de vier operatoren om de beurt: de hoek tussen twee pijlen met **dot**, aan welke kant van een lijn een punt ligt met de tweedimensionale **cross**, een bal die met een vaste snelheid de muis achternazit met **unit**, en een draaiende driehoek die verlicht wordt volgens de richting waarin hij kijkt — en dat is **unit** van het **cross**-product van twee van zijn zijden, gekleurd door zijn **dot**-product met het licht.

### Zie ook

[Array Lengths](./arraylength.md), [Arrays](./arrays.md), [Dim](./dim.md), [Mat](./mat.md), [OnError](./onerror.md), [Operators](./operators.md), [Order Of Operations](./orderofoperators.md), [Sqr](./sqr.md), [Try](./try.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.2 | Nieuw in deze versie |
