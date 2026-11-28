---
title: "TextScreen"
sidebar_label: "TextScreen"
---

## TextScreen (Instruction)

### Format

**textscreen** [colonnes](./integerexpressions.md), [lignes](./integerexpressions.md)\
**textscreen** ( [colonnes](./integerexpressions.md), [lignes](./integerexpressions.md) )\
**textscreen** [colonnes](./integerexpressions.md), [lignes](./integerexpressions.md), [carré](./integerexpressions.md)\
**textscreen** ( [colonnes](./integerexpressions.md), [lignes](./integerexpressions.md), [carré](./integerexpressions.md) )\
**textscreen**

### Description

Transforme la fenêtre de sortie texte en un écran de caractères fixe, de la taille demandée — le genre d’écran sur lequel écrivaient les ordinateurs familiaux des années quatre-vingt.

Les colonnes viennent en premier et les lignes en second, dans le même ordre que pour [Locate](./locate.md) et la fenêtre graphique : vers la droite, puis vers le bas.

Sur un écran fixe, **une colonne est vraiment une colonne**. Les caractères sont disposés sur une grille et non selon la largeur des lettres : un cadre dessiné avec `+`, `-` et `|` se referme, et des colonnes de chiffres s’alignent les unes sous les autres, quelle que soit la police réglée dans l’éditeur. C’est précisément ce que [Locate](./locate.md) ne peut pas garantir dans la fenêtre ordinaire, et la raison pour laquelle il faut y demander soi-même une police à chasse fixe.

L’écran est ajusté à la fenêtre et centré dans celle-ci : les lettres grandissent et rétrécissent quand on redimensionne la fenêtre, et un programme n’a pas à se soucier de sa taille. Les cellules de caractères gardent la forme que leur donne la police, quelle que soit la façon dont on étire la fenêtre — un cercle reste un cercle et un carré un carré, au lieu d’être déformés avec le cadre — et l’espace restant sur les côtés, ou en haut et en bas, prend la couleur du reste de l’écran. [TextFont](./textfont.md) choisit toujours la famille, la graisse et l’inclinaison, mais **la taille indiquée est ignorée** tant qu’un écran est défini — une seule taille pouvant convenir.

### Cellules carrées

Un troisième argument demande des **cellules carrées** : des cellules aussi hautes que larges. `true`, ou toute valeur non nulle, les active ; `false`, ou l’absence d’argument, les laisse désactivées, ce qui est l’état initial d’un écran.

Sans cet argument, une cellule a la forme que lui donne la police — un caractère de large et une ligne entière de haut. Une ligne doit contenir les majuscules, les hampes et les jambages : avec une police de machine à écrire comme Courier New, la cellule est donc presque deux fois plus haute que large, exactement comme dans un terminal. Cela convient à l’écriture : les lettres d’un mot sont proches les unes des autres et les lignes sont confortablement espacées.

Cela ne convient pas au *dessin*. Un caractère utilisé comme point, brique ou pion — `chr(9679)`, une lettre représentant une pièce, un chiffre représentant une case — est tracé à peu près aussi large que haut : dans une cellule deux fois plus haute que large, les lignes paraissent donc bien plus espacées que les colonnes. Avec des cellules carrées, l’espacement est le même : le caractère du dessous est aussi éloigné que celui d’à côté, comme sur les machines des années quatre-vingt, dont la cellule était un carré de 8 pixels sur 8.

La police n’est jamais étirée pour remplir une cellule carrée — cela déformerait les lettres, ce que la grille s’attache justement à éviter. Le caractère garde ses propres proportions et il est centré dans le carré. Il n’est resserré que si la famille est plus large que la cellule, afin qu’aucun glyphe ne déborde sur le carré voisin.

Les cellules carrées donnent en général des **caractères plus petits**, car une cellule carrée est plus large qu’une cellule de texte et il en tient moins dans la largeur de la fenêtre : c’est la largeur, et non la hauteur, qui détermine la taille possible des lettres. Le texte d’un écran carré paraît aussi très espacé, chaque lettre ayant son propre carré. Utilisez-les pour les plateaux, les grilles et les images, et laissez-les désactivées pour ce qui est surtout composé de mots.

Écrire au-delà de la dernière colonne continue au début de la ligne suivante. Écrire au-delà de la dernière ligne fait défiler l’écran d’une ligne vers le haut. Un caractère qui se contente de remplir la dernière case de la dernière ligne ne le fait pas défiler à lui seul : l’écran se déplace à l’arrivée du caractère *suivant*, si bien qu’un programme qui remplit tout l’écran peut l’afficher en entier.

:::warning
**Ce qui sort par le haut est perdu.** Un écran est un écran et non un rouleau — exactement comme sur les machines qu’il reproduit — : il n’y a donc rien vers quoi revenir et aucun historique n’est conservé. Un programme qui veut garder quelque chose à l’écran doit l’écrire à un endroit où il ne sera pas recouvert par le défilement, ou utiliser la fenêtre ordinaire.
:::

**textscreen** seul, sans argument, rend la fenêtre ordinaire à défilement, avec tout ce qui avait été écrit avant le changement. L’écran est aussi abandonné au démarrage d’un programme, si bien qu’un programme ne peut jamais transmettre au suivant une fenêtre de la mauvaise forme.

Tout ce que vous connaissez déjà fonctionne toujours et garde le même sens : [Locate](./locate.md), [TextColor](./textcolor.md), [TextBackground](./textbackground.md), [Cls](./cls.md), [Input](./input.md) et [Print](./print.md), ainsi que Copier, Coller et Imprimer dans la barre d’outils.

Deux choses sont bonnes à savoir quand on utilise l’écran à la main :

- Faire glisser la souris sélectionne du texte à copier, et **faire glisser en maintenant Alt sélectionne un rectangle** — ce qu’il faut pour extraire un cadre, ou une seule colonne, d’une image.
- **La touche Tab parvient au programme** au lieu de passer à la fenêtre suivante : un programme peut donc la lire avec [Key](./key.md) et s’en servir pour passer d’un champ à l’autre d’un formulaire qu’il a dessiné avec [Locate](./locate.md).

[TextChar](./textchar.md) relit un caractère à l’écran.

### Exemple

    textscreen 40, 25
    textbackground rgb(0,0,60)

    textcolor rgb(255,220,0)
    locate 8, 0
    print "BASIC-256 TEXTSCREEN 40x25";

    # le cadre se referme car une colonne est une colonne
    textcolor rgb(0,255,128)
    locate 2, 2
    print "+----------------------------+";
    for r = 3 to 8
       locate 2, r
       print "|                            |";
    next r
    locate 2, 9
    print "+----------------------------+";

    textcolor rgb(255,255,255), rgb(128,0,0)
    locate 5, 5
    print " colonnes bien alignées ";

    # même une famille proportionnelle tombe sur la grille
    textfont "Segoe UI"
    textcolor rgb(120,200,255)
    locate 4, 7
    print "iiii MMMM iiii MMMM";
    textfont ""

    locate 0, 12
    textcolor rgb(200,200,200)
    print "appuyez sur une touche pour revenir à la fenêtre ordinaire";
    while key = 0
    end while

    textscreen

### Exemple — cellules carrées pour un plateau

    # un damier de points : avec des cellules carrées, les écarts sont égaux dans les deux sens
    textscreen 8, 8, true
    textbackground rgb(30,30,60)
    ball$ = chr(9679)

    for r = 0 to 7
       for c = 0 to 7
          locate c, r
          if (r + c) % 2 = 0 then
             textcolor rgb(255,255,255)
          else
             textcolor rgb(90,90,160)
          end if
          print ball$;
       next c
    next r

    # le même plateau sans l’option montre la différence : les lignes sont bien
    # plus espacées que les colonnes, car une cellule de texte a la hauteur d’une ligne

### Voir Aussi

[Cls](./cls.md), [Input](./input.md), [Key](./key.md), [KeyPressed](./keypressed.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md)

### Historique

|         |                |
|---------|----------------|
| 2.3     | Nouveau dans la version |
