---
title: "Stamp"
sidebar_label: "Stamp"
---

## Stamp

### Formaat

**stamp** *x*, *y*, *array*\
**stamp** *x*, *y*, {x1, y1, x2, y2, x3, y3 …}\
**stamp** *x*, *y*, *schaal*, *array*\
**stamp** *x*, *y*, *schaal*, {x1, y1, x2, y2, x3, y3 …}\
**stamp** *x*, *y*, *schaal*, *rotatie*, *array*\
**stamp** *x*, *y*, *schaal*, *rotatie*, {x1, y1, x2, y2, x3, y3 …}

### Beschrijving

Met deze functie teken je een veelhoek (ploygoon) met de linkerbovenhoek in (*x*,*y*), in de opgegeven schaalgrootte *schaal* en draait dit in de opgegeven *rotatie* (kloksgewijs). Zowel *schaal* als *rotatie* zijn optioneel.\
De hoeken van de veelhoek worden zoals bij de [poly](./poly.md) functie gedefinieerd door het aantal (*x*,*y*) coördinaten in de *array*.\
Je kan de veelhoek ook definiëren met { } in plaats van de array.

### Zie ook

[Poly](./poly.md)

### Voorbeeld

Beide programma’s zullen 2 driehoeken tekenen, waarvan de 2 kleiner is.

``` basic4gl
clg
color blue
rect 0,0,500,500
color green
dim driehoek(6)
driehoek = {0, 0, 200, 200, 0, 200}
# Teken de driehoek op 100,100 (volledige grootte)
stamp 100, 100, driehoek
#  Teken de driehoek op 350,100 (halve grootte)
stamp 350, 100, .5, driehoek
```

``` basic4gl
clg
color blue
rect 0,0,500,500
color green
# Teken de driehoek op 100,100 (volledige grootte)
stamp 100, 100, {0, 0, 200, 200, 0, 200}
#  Teken de driehoek op 350,100 (halve grootte)
stamp 350, 100, .5, {0, 0, 200, 200, 0, 200}
```

Dit wordt dan:\
![stamp.png](@site/static/img/wiki/en/stamp.png)

### Nieuw vanaf

0.9.4

------------------------------------------------------------------------

[vorige](./rect.md) \| [Tekenen en kleuren](./a_real_dali.md) \| [volgende](./font.md)
