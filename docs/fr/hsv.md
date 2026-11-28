---
title: "Hsv"
sidebar_label: "Hsv"
---

## Hsv (Fonction)

### Format

**hsv** ( [teinte](./numericexpressions.md), [saturation](./numericexpressions.md), [valeur](./numericexpressions.md) )\
**hsv** ( [teinte](./numericexpressions.md), [saturation](./numericexpressions.md), [valeur](./numericexpressions.md), [alpha](./numericexpressions.md) )

retourne une [expression_entière](./integerexpressions.md)

### Description

Retourne la valeur ARGB d’une couleur décrite par sa teinte, sa saturation et sa valeur (luminosité), plutôt que par ses quantités de rouge, de vert et de bleu. Le nombre retourné est du même type que celui que donne [Rgb](./rgb.md) : il peut donc servir partout où l’on attend une couleur, dans [Color](./color.md), [Clg](./clg.md), [ImageNew](./imagenew.md) et les autres.

- **teinte** est la position sur le cercle chromatique, en degrés de 0 à 360 : 0 est le rouge, 60 le jaune, 120 le vert, 180 le cyan, 240 le bleu, 300 le magenta, et 360 de nouveau le rouge.
- **saturation** est l’intensité de la couleur, de 0 à 100 : 0 donne un gris et 100 la couleur pure.
- **valeur** est la luminosité, de 0 à 100 : 0 donne du noir quelles que soient la teinte et la saturation, et 100 la couleur la plus lumineuse possible.
- **alpha** est l’opacité, de 0 (entièrement transparent) à 100 (entièrement opaque). S’il est omis, 100 est utilisé.

Les quatre peuvent être fractionnaires : une teinte peut donc tourner sur le cercle par petits pas, sans sauts. Une valeur hors de son intervalle déclenche l’erreur 141.

HSV est le plus simple des deux quand un programme veut parcourir des couleurs plutôt que d’en nommer une : faire varier la teinte de 0 à 360 traverse tout l’arc-en-ciel avec un seul nombre, et baisser la valeur assombrit une couleur sans changer sa teinte.

Notez qu’alpha est ici un pourcentage, comme les trois autres, et non une valeur de 0 à 255 comme pour [Rgb](./rgb.md) : **hsv**(0, 100, 100, 50) est le même rouge à moitié transparent que **rgb**(255, 0, 0, 128).

### Exemple

    # un cercle chromatique : la teinte fait le tour du cercle et la
    # saturation va du gris au centre à la couleur pure au bord
    fastgraphics
    clg black
    for r = 0 to 240 step 3
       for a = 0 to 359
          color hsv(a, r / 240 * 100, 100)
          circle 250 + r * cos(radians(a)), 250 - r * sin(radians(a)), 3
       next a
    next r
    refresh

dessine\
![Hsv](@site/static/img/wiki/hsv.png)

### Voir Aussi

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### Historique

|       |                |
|-------|----------------|
| 2.3.0 | Nouveau dans la version |
