---
title: "Spritepoly"
sidebar_label: "Spritepoly"
---

## Spritepoly (Instruction)

### Format

**spritepoly** *numéro_sprite*, [variable\[](./arrays.md)\]\
**spritepoly** ( *numéro_sprite*, [variable\[](./arrays.md)\] )\
**spritepoly** *numéro_sprite*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**spritepoly** ( *numéro_sprite*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**spritepoly** *numéro_sprite*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**spritepoly** ( *numéro_sprite*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### Description

Crée un sprite à partir d’une liste de points qui représentent un polygone. Les côtés du polygone sont définis par les valeurs stockées dans le tableau, rangées à la suite par paires x,y. Le nombre de points est la longueur d’un tableau à une dimension divisée par 2, ou le nombre de lignes d’un tableau à deux dimensions.

Le polygone est déplacé automatiquement dans le coin supérieur gauche du sprite : l’endroit où il est dessiné n’a donc pas d’importance — les coordonnées négatives sont acceptées. Le sprite est juste assez grand pour contenir le polygone et l’épaisseur de trait ([penwidth](./penwidth.md)) avec laquelle il est dessiné, puisque la moitié de l’épaisseur d’un trait déborde de la forme qu’il entoure.

Les tableaux à une dimension et les listes doivent avoir au moins six valeurs, en nombre pair. Un tableau à deux dimensions peut avoir 3 lignes ou plus, mais doit avoir deux colonnes.

### Exemple

    # crée une flèche qui tourne et suit la souris
    spritedim 1
    color darkblue, blue
    penwidth 2
    spritepoly 0, {15,0, 30,10, 25,10, 25,30, 5,30, 5,10, 0,10}

    color grey
    rect 0,0,500,500
    spriteshow 0
    s = 1
    ds = .1
    r = 0
    while true
       spriteplace 0, mousex, mousey, s, r
       r = r + .1
       if s > 5 or s < 1 then ds = ds * -1
       s = s + ds
       pause .1
    end while

### Voir Aussi

[Poly](./poly.md), [Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Historique

|            |                                                                                                                       |
|------------|-----------------------------------------------------------------------------------------------------------------------|
| 0.9.9.70   | Nouveau dans la version                                                                                               |
| 1.99.99.55 | ajout de la prise en charge des listes à deux dimensions                                                              |
| 1.99.99.72 | les \[\] sont désormais obligatoires pour passer un tableau variable                                                  |
| 2.1.2      | le polygone est désormais placé correctement où qu’il soit dessiné, et le sprite tient compte de l’épaisseur du trait |
