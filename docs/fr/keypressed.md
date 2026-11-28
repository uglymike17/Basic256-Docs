---
title: "KeyPressed"
sidebar_label: "KeyPressed"
---

## KeyPressed (Fonction)

### Format

**keypressed** ( [expression](./expressions.md) )

retourne une [expression_booléenne](./booleanexpressions.md) ou une [expression_entière](./integerexpressions.md)

### Description

La fonction KeyPressed retourne vrai ou faux selon qu’une touche donnée est enfoncée ou non, ou retourne le nombre de touches actuellement enfoncées. Contrairement à la fonction [key](./key.md), qui vide le tampon du clavier, KeyPressed ne le vide pas. Cela permet de créer des jeux beaucoup plus réactifs et d’autres usages du clavier.

Voir la fonction [key](./key.md) pour une liste des codes de touches courants, ou [ici](https://doc.qt.io/qt-6/qt.html#Key-enum) pour la liste complète des codes.

### Exemple

    ar_down=16777237
    ar_up=16777235
    ar_left=16777234
    ar_right=16777236

    fastgraphics
    x = 150
    y = 150
    color blue

    print "flèches pour déplacer la balle, espace pour quitter"

    while not keypressed(32)
       if keypressed(ar_down) then y = y + 1
       if keypressed(ar_up) then y = y - 1
       if keypressed(ar_right) then x = x + 1
       if keypressed(ar_left) then x = x - 1
       # garde x et y entre 0 et 300
       x = (x + 300) % 300
       y = (y + 300) % 300
       # dessine la balle
       clg
       circle x,y,10
       refresh
    end while

### Voir Aussi

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Historique

|            |                         |
|------------|-------------------------|
| 1.99.99.26 | Nouveau dans la version |
