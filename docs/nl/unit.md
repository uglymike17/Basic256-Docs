---
title: "Unit"
sidebar_label: "Unit"
---

## Unit (Functie)

### Formaat

**unit** ( [vector](./arrays.md) )

geeft een [tabel](./arrays.md) terug.

### Beschrijving

Geeft dezelfde vector terug, geschaald tot lengte één — een richting zonder de afstand. Elk element van de vector in de [tabel](./arrays.md) wordt gedeeld door de lengte van de vector, en dat is wat **[norm](./norm.md)** geeft.

Het antwoord heeft dezelfde vorm als de vector die je meegaf, en elk element ervan is een decimaal getal.

Dit heb je nodig als iets met een vaste snelheid moet bewegen, hoe ver het doel ook is: **unit** van het verschil tussen twee punten is een stap van precies één naar het doel. Vermenigvuldig je die met een snelheid, dan beweeg je precies zo ver en niet verder.

**unit** van een vector zonder lengte — een waarvan alle elementen nul zijn — is een fout, want er is geen richting om terug te geven. Kan dat gebeuren, kijk dan eerst de lengte na met **[norm](./norm.md)**, of vang de fout op met [Try](./try.md).

### Voorbeeld

    u = unit({3,4})
    print u[0,0]; ","; u[0,1]
    print norm(u)

    # beweeg ball_x, ball_y drie pixels naar target_x, target_y
    gap = {target_x - ball_x, target_y - ball_y}
    if norm(gap) > 0 then
       step = unit(gap)
       ball_x = ball_x + step[0,0] * 3
       ball_y = ball_y + step[0,1] * 3
    end if

toont

    0.6,0.8
    1.0

### Fouten

| Fout | Oorzaak                                                    |
|------|------------------------------------------------------------|
| 136  | De waarde die je meegeeft is geen tabel.                   |
| 139  | Een element van de vector heeft nooit een waarde gekregen. |
| 140  | De vector heeft geen lengte, dus ook geen richting.        |

### Zie ook

[Arrays](./arrays.md), [Cross](./cross.md), [Dot](./dot.md), [Norm](./norm.md), [Try](./try.md), [Vector Operators](./vectoroperators.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.2 | Nieuw in deze versie |
