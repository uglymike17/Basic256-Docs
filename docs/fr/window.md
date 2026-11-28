---
title: "Window"
sidebar_label: "Window"
---

## Window (Instruction)

### Format

**window** [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md)\
**window** ( [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md) )\
**window**

### Description

Donne à la zone graphique des coordonnées de votre choix. [x1](./numericexpressions.md),[y1](./numericexpressions.md) devient le coin supérieur gauche de la zone de dessin et [x2](./numericexpressions.md),[y2](./numericexpressions.md) le coin inférieur droit. Toutes les instructions de dessin travaillent alors dans ces unités au lieu des pixels : **window -1,-1,1,1** place ainsi 0,0 au milieu de l’écran.

**window** sans argument revient aux simples pixels. C’est l’état dans lequel démarre un programme, et il se comporte exactement comme **window** 0, 0, [GraphWidth](./graphwidth.md), [GraphHeight](./graphheight.md).

L’ordre des arguments choisit le sens de chaque axe, car y1 est toujours en haut et y2 toujours en bas :

|                      |                                                         |
|----------------------|---------------------------------------------------------|
| **window** -1,-1,1,1 | y augmente vers le bas, comme d’habitude à l’écran      |
| **window** -1,1,1,-1 | y augmente vers le haut, comme sur du papier millimétré |

Il en va de même pour x : **window** 1,-1,-1,1 fait aller x de droite à gauche.

[Pixel](./pixel.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [ClickX](./clickx.md) et [ClickY](./clicky.md) répondent dans les mêmes unités : vous pouvez donc retrouver ce que vous avez dessiné.

[PenWidth](./penwidth.md) et [Font](./font.md) gardent leurs tailles en pixels. Un trait ne devient pas plus épais, et un texte pas plus grand, simplement parce que la fenêtre agrandit l’unité.

Une image garde aussi sa taille en pixels, pour la même raison. [Imgload](./imgload.md), [GetSlice](./getslice.md) et [PutSlice](./putslice.md) prennent leur position en unités de la fenêtre, mais l’image ou la tranche est dessinée à sa taille réelle. Utilisez l’argument d’échelle d’[Imgload](./imgload.md) pour dessiner une image plus grande ou plus petite.

La fenêtre appartient à la surface sur laquelle vous dessinez : elle suit donc [SetGraph](./setgraph.md) vers une image, et retour. Le même **window** -1,-1,1,1 couvre aussi bien une petite image que toute la zone graphique.

Une fenêtre qui n’a pas les mêmes proportions que la zone graphique déforme ce que vous dessinez : un [Circle](./circle.md) devient alors un ovale. Une fenêtre de largeur ou de hauteur nulle est une erreur.

### Exemple

    graphsize 300,300
    clg
    window -1.5, 1.5, 1.5, -1.5

    color black
    line -1.5, 0, 1.5, 0
    line 0, -1.5, 0, 1.5

    color red, clear
    penwidth 2
    circle 0, 0, 1

    color blue
    penwidth 1
    for a = -1.5 to 1.5 step 0.005
       plot a, sin(a * 3) * 0.7
    next a

dessine\
![Window](@site/static/img/wiki/window.png)

Le cercle a un rayon de 1 et la courbe va de -1.5 à 1.5, avec 0,0 au milieu et y qui augmente vers le haut. Rien dans le programme n’a besoin de savoir combien de pixels mesure la zone graphique.

### Voir Aussi

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [Font](./font.md), [GetSlice](./getslice.md), [GraphSize](./graphsize.md), [Imgload](./imgload.md), [Line](./line.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Pixel](./pixel.md), [Plot](./plot.md), [Poly](./poly.md), [PutSlice](./putslice.md), [Rect](./rect.md), [SetGraph](./setgraph.md), [Stamp](./stamp.md), [Text](./text.md)

### Historique

|       |                                                                                                    |
|-------|----------------------------------------------------------------------------------------------------|
| 2.1.2 | Nouveau dans la version                                                                            |
| 2.3   | [Imgload](./imgload.md), [GetSlice](./getslice.md) et [PutSlice](./putslice.md) suivent la fenêtre |
