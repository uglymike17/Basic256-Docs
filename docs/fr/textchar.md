---
title: "TextChar"
sidebar_label: "TextChar"
---

## TextChar (Fonction)

### Format

**textchar** ( [colonne](./integerexpressions.md), [ligne](./integerexpressions.md) )

### Description

Retourne, sous forme de chaîne, le caractère unique qui se trouve dans une case de l’écran de caractères. Les colonnes et les lignes sont comptées à partir de zéro, dans le même ordre que pour [Locate](./locate.md).

C’est ainsi qu’un programme relit ce qui est déjà affiché — utile pour un jeu qui doit savoir ce qui se trouve dans la case où il va se déplacer ; c’est la même idée que `SCREEN$` sur le ZX Spectrum ou la lecture de la mémoire écran sur un Commodore 64. Une case dans laquelle rien n’a été écrit contient un espace.

Une **chaîne vide** est retournée quand il n’y a rien à lire :

- quand la colonne ou la ligne est hors de l’écran ;
- quand la fenêtre n’est pas un écran fixe, c’est-à-dire quand [TextScreen](./textscreen.md) n’a pas été utilisée, car la fenêtre ordinaire à défilement n’a pas de cases à lire ;
- quand le programme est exécuté avec `--silent`, qui n’a pas de fenêtre du tout.

**textchar** lit l’écran tel qu’il est *maintenant*. Après un défilement, elle indique ce qui est arrivé dans la case, et non ce qui y avait été écrit au départ.

### Exemple

    textscreen 20, 8
    textcolor rgb(255,220,0)

    locate 4, 2
    print "SALUT";

    print
    textcolor rgb(0,255,128)
    locate 0, 4
    print "la case 4,2 contient [" + textchar(4,2) + "]"
    print "la case 8,2 contient [" + textchar(8,2) + "]"
    print "une case jamais écrite contient [" + textchar(0,7) + "]"
    print "hors de l’écran on obtient [" + textchar(99,99) + "]"

affichera

    la case 4,2 contient [S]
    la case 8,2 contient [T]
    une case jamais écrite contient [ ]
    hors de l’écran on obtient []

Pour relire une ligne entière, on parcourt les colonnes dans une boucle :

    row$ = ""
    for c = 0 to 19
       row$ = row$ + textchar(c, 2)
    next c
    print "la ligne 2 contient : " + row$

### Voir Aussi

[Chr](./chr.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Historique

|         |                |
|---------|----------------|
| 2.3     | Nouveau dans la version |
