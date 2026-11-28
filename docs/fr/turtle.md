---
title: "Graphisme tortue"
sidebar_label: "Graphisme tortue"
---

## Graphisme tortue

`turtle.kbs` est un [module](./modules.md) fourni avec BASIC-256. Il ajoute une **tortue** : un crayon imaginaire que l’on dirige avec des instructions comme *avance* et *tourne à droite*, plutôt qu’en calculant des coordonnées. Dessiner un carré revient alors à répéter quatre fois une même instruction, au lieu de donner quatre paires d’extrémités.

On l’intègre à un programme avec une seule ligne :

    include "turtle.kbs"

Chaque commande qu’il ajoute commence par `tu_`, si bien que le vocabulaire de la tortue n’entre jamais en conflit avec celui du langage, de votre programme ou d’un autre module (voir [pourquoi chaque nom a un préfixe](./modules.md#why-every-name-has-a-prefix)). Comme il s’agit d’un module et non d’une partie du langage, ces noms n’existent que dans les programmes qui incluent le fichier.

### Conventions

Les angles sont en **degrés**, mesurés **dans le sens des aiguilles d’une montre à partir du nord**, comme le veut depuis toujours le graphisme tortue :

|     |     |
|-----|-----|
| 0 | nord / haut |
| 90 | est / droite |
| 180 | sud / bas |
| 270 | ouest / gauche |

Les fonctions [Sin](./sin.md) et [Cos](./cos.md) du langage utilisent des radians, mais pas la tortue — si vous avez déjà un angle en radians, convertissez-le avec [Degrees](./degrees.md) :

    call tu_right(degrees(a))

La tortue démarre **au milieu de la fenêtre graphique, tournée vers le nord, crayon baissé**. Rien ne dessine la tortue elle-même : elle laisse une trace, ce n’est pas un curseur à l’écran.

### Déplacer la tortue

| Commande | Effet |
|-------------------------|--------------------------------------------------|
| `call tu_forward(d)` | avance de *d* pixels dans la direction actuelle |
| `call tu_backward(d)` | recule de *d* pixels, à l’opposé de la direction actuelle |
| `call tu_goto(x, y)` | va au point (*x*, *y*) |
| `call tu_home()` | revient au milieu de la fenêtre graphique |
| `call tu_reset()` | revient à l’état de départ : centrée, tournée vers le nord, crayon baissé |

Chacune de ces commandes trace un trait si le crayon est baissé, et se déplace sans rien dessiner s’il est levé — sauf `tu_reset`, qui ne dessine jamais.

`tu_backward` fait reculer la tortue ; elle ne la fait pas se retourner, la direction reste donc la même. De même, `tu_goto` emmène la tortue au nouveau point sans la tourner dans cette direction. `tu_home` ne rétablit que la position, en laissant la direction et le crayon tels quels ; c’est `tu_reset` qui remet tout en place.

### Tourner

| Commande | Effet |
|-------------------------|--------------------------------------------------|
| `call tu_right(a)` | tourne de *a* degrés dans le sens des aiguilles d’une montre, sans avancer |
| `call tu_left(a)` | tourne de *a* degrés dans le sens inverse, sans avancer |
| `call tu_setheading(a)` | s’oriente à *a* degrés du nord, dans le sens des aiguilles d’une montre |

`tu_right` et `tu_left` sont relatives — elles font tourner la tortue à partir de la direction qu’elle a déjà. `tu_setheading` est absolue, et ignore complètement la direction précédente.

### Le crayon

| Commande | Effet |
|-------------------------|--------------------------------------------------|
| `call tu_pendown()` | à partir de maintenant, la tortue laisse une trace |
| `call tu_penup()` | à partir de maintenant, la tortue se déplace sans dessiner |

Seul le fait *que* le crayon dessine relève du module. Ce *avec quoi* il dessine reste du ressort des instructions du langage, qui s’appliquent aux traits de la tortue exactement comme à tout le reste : [Color](./color.md) règle la couleur du crayon, [PenWidth](./penwidth.md) son épaisseur, et [Clg](./clg.md) efface le dessin.

### Interroger la tortue

| Fonction | Retourne |
|-------------------------|--------------------------------------------------|
| `tu_x()` | la position x de la tortue |
| `tu_y()` | la position y de la tortue |
| `tu_getheading()` | la direction en degrés, de 0 à un peu moins de 360 |
| `tu_getpen()` | 1 si le crayon est baissé, 0 s’il est levé |

Elles permettent à un programme de faire des calculs à partir de la tortue, de mélanger le dessin à la tortue et le dessin par coordonnées, ou de remettre la tortue là où il l’avait trouvée. Pour poser un cercle là où se trouve la tortue :

    circle tu_x(), tu_y(), 5

C’est aussi ce qui rend possibles les figures ramifiées : une routine qui dessine une branche peut noter la position et la direction de départ, et les rétablir avant de commencer la branche suivante.

### Aide

`call tu_help()` affiche un résumé de toutes les commandes dans la fenêtre de sortie texte.

### Alias courts

| Alias | Équivalent à |
|-------------------------|--------------------------------------------------|
| `tu_fw(d)` | `tu_forward(d)` |
| `tu_bw(d)` | `tu_backward(d)` |
| `tu_r(a)` | `tu_right(a)` |
| `tu_l(a)` | `tu_left(a)` |
| `tu_pd()` | `tu_pendown()` |
| `tu_pu()` | `tu_penup()` |

Ce sont de simples relais : tout ce qui vaut pour le nom long vaut pour le nom court. Notez qu’ils retirent ces noms à votre propre programme : un programme qui inclut `turtle.kbs` ne peut pas aussi utiliser `tu_r` ou `tu_l` comme variable.

### Exemple

Douze carrés, chacun tourné un peu plus que le précédent :

    include "turtle.kbs"

    clg white
    color blue

    for n = 1 to 12
       for side = 1 to 4
          call tu_forward(140)
          call tu_right(90)
       next side
       call tu_right(30)
    next n

dessine\
![Graphisme tortue](@site/static/img/wiki/turtle.png)

La boucle intérieure dessine un carré — avancer et tourner, quatre fois, l’angle étant 360 / 4. La boucle extérieure tourne de 30 degrés entre deux carrés, soit 360 / 12. Aucune coordonnée n’est calculée nulle part dans le programme.

Une présentation plus complète du module, avec un arbre récursif, est fournie dans `Examples/Turtle/turtle_demo.kbs`.

### Quand la tortue est placée

La tortue est placée à la **première commande `tu_` exécutée par le programme**, et non à l’inclusion du fichier. C’est important, car le point de départ est le milieu de la fenêtre graphique et [GraphSize](./graphsize.md) est généralement appelée après l’include. Placer la tortue à sa première utilisation permet d’écrire les deux dans n’importe quel ordre : la tortue démarre toujours au milieu du dessin sur lequel vous travaillez réellement.

Si vous redimensionnez la fenêtre graphique *après* que la tortue s’est déjà déplacée, appelez `tu_reset()` pour la recentrer selon la nouvelle taille.

### Remarques

Dans BASIC-256, le y de l’écran augmente **vers le bas**, comme pour [Line](./line.md) et toutes les autres instructions graphiques : le nord est donc la direction dans laquelle y diminue. Le module en tient compte ; les programmes qui utilisent la tortue n’ont pas à s’en soucier.

L’état de la tortue est conservé dans des variables nommées `tu_state_x`, `tu_state_y`, `tu_state_h`, `tu_state_pen` et `tu_state_ready`. Elles sont [Global](./global.md) : évitez ces cinq noms dans un programme qui inclut le module, et ne les modifiez qu’au moyen des commandes ci-dessus.

### Voir Aussi

[Modules](./modules.md), [Include](./include.md), [Call](./call.md), [Subroutine](./subroutine.md), [Color](./color.md), [PenWidth](./penwidth.md), [Clg](./clg.md), [GraphSize](./graphsize.md), [Line](./line.md), [Degrees](./degrees.md)

### Disponibilité

La bibliothèque de modules fournie fait partie du [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256). `turtle.kbs` a été ajouté dans BASIC-256 2.2. Dans la 2.3.1, ses commandes ont été renommées de `t_` en `tu_` et `tu_help` a été ajoutée ; les programmes écrits pour une version antérieure doivent utiliser les nouveaux noms.
