---
title: "Ellipse"
sidebar_label: "Ellipse"
---

## Ellipse (Instruction)

### Format

**ellipse** [position_x](./numericexpressions.md), [position_y](./numericexpressions.md), [largeur](./numericexpressions.md), [hauteur](./numericexpressions.md)\
**ellipse** ( [position_x](./numericexpressions.md), [position_y](./numericexpressions.md), [largeur](./numericexpressions.md), [hauteur](./numericexpressions.md) )

### Description

Dessine une ellipse avec les couleurs de trait et de remplissage courantes. L’ellipse remplit le rectangle de [largeur](./numericexpressions.md) x [hauteur](./numericexpressions.md) pixels dont le coin supérieur gauche est en [position_x](./numericexpressions.md),[position_y](./numericexpressions.md) — le même rectangle englobant que celui que dessinerait [Rect](./rect.md).

Le contour est dessiné avec la couleur et l’épaisseur de trait courantes (voir [PenWidth](./penwidth.md)) et l’intérieur est rempli avec la couleur de remplissage courante (voir [Color](./color.md)). Utilisez la couleur de remplissage CLEAR pour dessiner une ellipse vide.

Quand [largeur](./numericexpressions.md) et [hauteur](./numericexpressions.md) sont égales, le résultat est un cercle. Notez que [Circle](./circle.md) se positionne par son centre et son rayon, alors qu’**ellipse** se positionne par le coin supérieur gauche d’un rectangle englobant.

Les coordonnées peuvent être des nombres entiers ou décimaux. Elles sont exprimées en pixels, sauf si une fenêtre [Window](./window.md) a été définie : elles sont alors dans les unités de cette fenêtre.

### Exemple

    clg

    color red
    ellipse 75,75,150,75

    penwidth 5
    color orange, yellow
    ellipse 120,120,200,100

    penwidth 10
    color blue, clear
    ellipse 200,200,120,60

dessine\
![Ellipse](@site/static/img/wiki/ellipse.png)

### Voir Aussi

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Disponibilité

Présent dans BASIC-256 mais non documenté jusqu’ici. Décrit ici à partir du code source du [projet de continuation de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
