---
title: "Boîte à outils d’interface"
sidebar_label: "Boîte à outils d’interface"
---

## Boîte à outils d’interface

`toolkit.kbs` est un [module](./modules.md) fourni avec BASIC-256. Il dessine sur la sortie graphique des éléments d’interface au style classique — boutons, cases à cocher, boutons radio, curseurs, champs à flèches, onglets, cadres de groupe, zones de dessin et champs de texte d’une ligne — pour qu’un programme puisse proposer un panneau de commande familier au lieu de demander à l’utilisateur de taper des nombres avec [Input](./input.md).

On l’intègre à un programme avec une seule ligne :

    include "toolkit.kbs"

Chaque routine qu’il ajoute commence par `tk_`, si bien que le vocabulaire de la boîte à outils n’entre jamais en conflit avec celui du langage, de votre programme ou d’un autre module (voir [pourquoi chaque nom a un préfixe](./modules.md#why-every-name-has-a-prefix)). Comme il s’agit d’un module et non d’une partie du langage, ces noms n’existent que dans les programmes qui incluent le fichier. `call tk_help()` affiche un résumé de toutes les routines dans la fenêtre de sortie texte.

### Principe : dessiner, puis tester

La boîte à outils **ne mémorise rien**. Elle n’a ni variable globale ni liste des éléments à l’écran : chaque routine dessine un élément à l’endroit indiqué, dans l’état indiqué, puis rend la main. Votre programme garde les valeurs — si une case est cochée, où se trouve un curseur, ce que contient un champ de texte — dans ses propres variables, et redessine un élément chaque fois que sa valeur change.

Presque chaque élément se présente donc sous forme de paire :

- un **sous-programme de dessin**, appelé avec `call`, qui peint l’élément : `tk_button`, `tk_checkbox`, `tk_slider`, …
- une **fonction de test**, qui reçoit la même position et un point de la souris, et indique si ce point se trouve sur l’élément : `tk_buttonhit`, `tk_checkhit`, `tk_sliderhit`, …

Un programme utilisant la boîte à outils est alors une boucle qui attend un clic avec [ClickB](./clickb.md), demande à chaque élément tour à tour si le clic ([ClickX](./clickx.md), [ClickY](./clicky.md)) l’a touché, met à jour la variable correspondante et redessine cet élément. Comme la fonction de test prend les mêmes arguments que la routine de dessin, il vaut mieux garder la position de chaque élément dans des variables plutôt que de répéter les nombres.

### Les éléments en un coup d’œil

| Dessin | Test | Élément |
|------|----------|---------|
| `tk_button(x, y, w, h, caption$, state)` | `tk_buttonhit(x, y, w, h, px, py)` | bouton |
| `tk_checkbox(x, y, caption$, state)` | `tk_checkhit(x, y, caption$, px, py)` | case à cocher avec libellé |
| `tk_radio(x, y, caption$, state)` | `tk_radiohit(x, y, caption$, px, py)` | bouton radio avec libellé |
| `tk_slider(x, y, len, orient, value, maxval, bg)` | `tk_sliderhit(x, y, len, orient, px, py)` | curseur (glissière) |
| `tk_spinner(x, y, w, h, caption$, state)` | `tk_spinhit(x, y, w, h, px, py)` | champ avec flèches haut/bas |
| `tk_drawtabs(x, y, w, h, captions$, active, pageh)` | `tk_tabhit(x, y, w, h, captions$, px, py)` | rangée d’onglets et page |
| `tk_textfield(x, y, w, h, text$, caret, state)` | `tk_texthit(x, y, w, h, px, py)` | champ de saisie d’une ligne |
| `tk_drawing(x, y, w, h, nx, ny, gapx, gapy, fillcol)` | `tk_drawhit(x, y, w, h, nx, ny, gapx, gapy, px, py)` | zone en creux (ou grille de zones) où dessiner |
| `tk_grouper(x, y, w, h, caption$)` | — | cadre de groupe ou ligne de séparation |

Toutes les routines de dessin sont des sous-programmes, appelés avec `call` ; les tests sont des fonctions. Chaque routine appelle elle-même [Refresh](./refresh.md), si bien que la boîte à outils fonctionne avec [FastGraphics](./fastgraphics.md) activé — le choix habituel, car cela évite le scintillement de l’écran pendant que les éléments sont redessinés.

### Boutons

`call tk_button(x, y, w, h, caption$, state)` dessine un bouton dont le coin supérieur gauche est en (*x*, *y*). Le libellé est centré, dans la plus grande police (jusqu’à 12 points) qui tient.

| state | Bouton |
|-------|--------|
| 0 | en relief (normal) |
| 1 | enfoncé (maintenu) |
| 2 | animation de clic : enfoncé, courte pause, puis de nouveau en relief |
| 3 | désactivé : en relief, avec un libellé gris en relief |

L’état 2 est celui à utiliser quand un bouton vient d’être cliqué — il donne à l’utilisateur l’effet d’appui et de relâchement en un seul appel. `tk_buttonhit(x, y, w, h, px, py)` est vrai quand (*px*, *py*) se trouve sur le bouton.

### Cases à cocher et boutons radio

`call tk_checkbox(x, y, caption$, state)` dessine une case de 13 × 13 en (*x*, *y*) avec son libellé à droite ; `call tk_radio(x, y, caption$, state)` dessine de la même façon un cercle de 12 × 12. Les deux prennent les mêmes états :

| state | Case à cocher | Bouton radio |
|-------|----------|--------------|
| 0 | non cochée | non sélectionné |
| 1 | cochée | sélectionné |
| 2 | désactivée, non cochée | désactivé, non sélectionné |
| 3 | désactivée, cochée | désactivé, sélectionné |

`tk_checkhit` et `tk_radiohit` sont vrais quand le point se trouve sur la case **ou sur son libellé**, comme dans la plupart des logiciels de bureau : l’utilisateur n’a pas à viser le petit carré.

La boîte à outils ne regroupe pas les boutons radio pour vous : un groupe de boutons radio est une boucle dans votre programme. Gardez les libellés dans un tableau et l’indice du bouton sélectionné dans une variable ; quand un clic touche un autre bouton, redessinez l’ancien avec l’état 0 et le nouveau avec l’état 1. L’[exemple](#exemple) ci-dessous fait exactement cela.

### Curseurs

`call tk_slider(x, y, len, orient, value, maxval, bg)` dessine une glissière en creux avec un bouton en relief à la position de *value*.

| Argument | Signification |
|----------|---------|
| *x*, *y* | début de la glissière, sur sa ligne médiane — l’extrémité gauche d’un curseur horizontal, le haut d’un curseur vertical |
| *len* | longueur de la glissière en pixels |
| *orient* | 1 = horizontal (0 à gauche), 0 = vertical (0 en haut) |
| *value* | valeur actuelle, de 0 à *maxval* (les valeurs hors limites sont ramenées aux bornes) |
| *maxval* | plus grande valeur ; *len* = *maxval* + 1 donne un pixel par pas |
| *bg* | couleur de fond, utilisée pour effacer l’ancien bouton |

Le curseur occupe 21 pixels en travers de la glissière et *len* + 10 dans sa longueur. `tk_sliderhit(x, y, len, orient, px, py)` est vrai partout dans cette zone, et `tk_sliderval(x, y, len, orient, maxval, px, py)` convertit une position de la souris en valeur. Pour un curseur qui suit la souris pendant qu’on le fait glisser, testez [MouseB](./mouseb.md), [MouseX](./mousex.md) et [MouseY](./mousey.md) plutôt que les fonctions de clic.

### Champs à flèches

`call tk_spinner(x, y, w, h, caption$, state)` dessine un champ en creux avec des boutons fléchés haut et bas contre son bord droit. Le champ affiche *caption$*, que vous mettez vous-même en forme : la même routine sert donc pour des nombres, des mois, des noms ou tout ce que l’on fait défiler pas à pas.

| state | Champ à flèches |
|-------|----------|
| 0 | normal |
| 1 | bouton haut enfoncé |
| 2 | bouton bas enfoncé |
| 3 | désactivé |

`tk_spinhit(x, y, w, h, px, py)` retourne 1 sur le bouton haut, -1 sur le bouton bas et 0 partout ailleurs — c’est directement le sens du pas, si bien que `value = value + tk_spinhit(x, y, w, h, clickx, clicky)` suffit comme calcul.

### Onglets

`call tk_drawtabs(x, y, w, h, captions$, active, pageh)` dessine en (*x*, *y*) une rangée d’onglets de largeur *w* et de hauteur *h*. Les libellés sont donnés dans une seule chaîne, séparés par `|`, comme `"General|Colours|Advanced"`, et les onglets se partagent la largeur à parts égales. *active* est l’indice de l’onglet sélectionné, en comptant à partir de 0. Quand *pageh* est supérieur à 0, une page en relief de hauteur *pageh* est dessinée sous les onglets, ce qui efface aussi le contenu de la page précédente ; avec 0, seule la rangée d’onglets est dessinée.

`tk_tabhit(x, y, w, h, captions$, px, py)` retourne l’indice de l’onglet situé sous le point, ou -1. Sur un nouvel onglet, redessinez avec la nouvelle valeur de *active*, puis dessinez le contenu de cette page.

### Champs de texte

`call tk_textfield(x, y, w, h, text$, caret, state)` dessine un champ de saisie d’une ligne qui affiche *text$*. *caret* est la position du curseur de saisie, exprimée en indice de caractère, de 0 (avant le premier caractère) à la longueur du texte.

| state | Champ de texte |
|-------|------------|
| 0 | sans focus, sans curseur |
| 1 | avec focus, curseur visible |
| 2 | avec focus, curseur masqué — alternez 1 et 2 pour faire clignoter le curseur |
| 3 | désactivé |

Un texte plus large que le champ défile pour que le curseur reste visible. L’édition est assurée par quatre fonctions, auxquelles votre programme fournit la souris et les codes de touche de [Key](./key.md) :

| Fonction | Retourne |
|----------|---------|
| `tk_texthit(x, y, w, h, px, py)` | vrai quand le point est dans le champ — donnez-lui alors le focus |
| `tk_textcaretat(x, y, w, h, text$, caret, px)` | l’indice du curseur le plus proche de la position x de la souris *px*, pour placer le curseur d’un clic |
| `tk_textedit$(text$, caret, k)` | le texte après application du code de touche *k* |
| `tk_textcaret(text$, caret, k)` | la position du curseur après application du code de touche *k* |

Elles gèrent les caractères imprimables (Maj donne les majuscules), Retour arrière, Suppr, Gauche, Droite, Début et Fin. Appelez `tk_textcaret` **avant** d’enregistrer le résultat de `tk_textedit$` : les deux doivent voir le texte tel qu’il était avant la touche.

### Zones de dessin et cadres de groupe

`call tk_drawing(x, y, w, h, nx, ny, gapx, gapy, fillcol)` dessine une zone en creux remplie de *fillcol*, dans laquelle votre programme peut dessiner — une toile, un aperçu, un plateau de jeu. (*x*, *y*) et *w* × *h* désignent l’**intérieur**, la partie où l’on dessine ; la bordure en creux de 2 pixels est ajoutée à l’extérieur. Avec *nx* et *ny* supérieurs à 1, elle dessine une grille de telles zones espacées de *gapx* et *gapy* pixels, et `tk_drawhit` retourne l’indice (ligne × *nx* + colonne, en comptant à partir de 0) de la zone située sous un point, ou -1. L’appeler de nouveau efface la zone.

`call tk_grouper(x, y, w, h, caption$)` dessine un cadre gravé avec un libellé sur son bord supérieur, pour regrouper des éléments liés. Avec *h* = 0, il dessine à la place une ligne de séparation horizontale de longueur *w*, et avec *w* = 0 une ligne verticale. Passez `""` pour ne pas avoir de libellé. Un cadre de groupe n’est qu’une décoration et n’a pas de fonction de test.

### Exemple

Un petit panneau de commande : une case à cocher, un curseur, un groupe de trois boutons radio et un bouton, qui pilotent tous un cercle dans une zone de dessin. Les libellés sont restés en anglais pour correspondre à la capture d’écran.

    include "toolkit.kbs"

    graphsize 500, 500
    fastgraphics
    face = rgb(192,192,192)
    clg face

    # le programme garde toutes les valeurs -- la boîte à outils ne fait que dessiner et tester
    csize = 80
    filled = 1
    colours$ = {"Red", "Green", "Blue"}
    picked = 2

    call tk_grouper(20, 20, 300, 130, "Circle")
    call tk_checkbox(40, 45, "Filled", filled)
    font "Tahoma", 9, 50
    color black
    text 40, 85, "Size"
    call tk_slider(80, 92, 201, 1, csize, 200, face)
    call tk_grouper(340, 20, 140, 130, "Colour")
    for i = 0 to 2
       call tk_radio(360, 45 + i * 30, colours$[i], i = picked)
    next i
    call tk_button(380, 440, 100, 30, "Reset", 0)
    gosub picture

    while true
       if clickb then
          px = clickx : py = clicky
          clickclear
          if tk_checkhit(40, 45, "Filled", px, py) then
             filled = 1 - filled
             call tk_checkbox(40, 45, "Filled", filled)
             gosub picture
          end if
          for i = 0 to 2
             if tk_radiohit(360, 45 + i * 30, colours$[i], px, py) then
                call tk_radio(360, 45 + picked * 30, colours$[picked], 0)
                picked = i
                call tk_radio(360, 45 + picked * 30, colours$[picked], 1)
                gosub picture
             end if
          next i
          if tk_buttonhit(380, 440, 100, 30, px, py) then
             call tk_button(380, 440, 100, 30, "Reset", 2)
             csize = 80
             call tk_slider(80, 92, 201, 1, csize, 200, face)
             gosub picture
          end if
       end if
       if mouseb then
          if tk_sliderhit(80, 92, 201, 1, mousex, mousey) then
             csize = tk_sliderval(80, 92, 201, 1, 200, mousex, mousey)
             call tk_slider(80, 92, 201, 1, csize, 200, face)
             gosub picture
          end if
       end if
       pause 0.02
    end while

    picture:
       call tk_drawing(22, 172, 456, 254, 1, 1, 0, 0, white)
       c = rgb(255 * (picked = 0), 160 * (picked = 1), 255 * (picked = 2))
       if filled then color c else color c, clear
       penwidth 3
       circle 250, 299, 10 + csize / 2
       penwidth 1
       refresh
    return

dessine\
![Boîte à outils d’interface](@site/static/img/wiki/toolkit.png)

Tout ce qu’affiche le panneau tient dans quatre variables — `csize`, `filled`, `picked` et les libellés constants — et le seul rôle de la boucle est de modifier l’une d’elles quand un clic touche l’élément correspondant, puis de redessiner cet élément et l’image. `i = picked` transmet 1 pour le bouton radio sélectionné et 0 pour les autres, car une comparaison est elle-même un nombre. Les clics sont lus avec [ClickB](./clickb.md) et effacés avec [ClickClear](./clickclear.md), tandis que le curseur utilise [MouseB](./mouseb.md) pour suivre la souris tant que le bouton est maintenu.

Le dossier `Examples/GUI-Demo` contient un petit programme pour chaque élément, dont un champ de texte avec curseur clignotant et une page à onglets, et `Examples/Demo/tk_gui_demo.kbs` les réunit tous dans une fenêtre à onglets. Les deux figurent aussi dans la liste Fichier/Ouvrir un exemple de la version pour navigateur.

### Remarques

La boîte à outils modifie la [Color](./color.md) et la [Font](./font.md) courantes quand elle dessine — et `tk_checkhit`, `tk_radiohit` et `tk_textcaretat` modifient aussi la police, car elles mesurent du texte. Redéfinissez votre couleur et votre police avant de dessiner quoi que ce soit après un appel à la boîte à outils, comme le fait l’exemple avant son libellé « Size » et son cercle.

Les éléments sont dessinés dans le gris clair des logiciels de bureau classiques, `rgb(192,192,192)` ; effacez la fenêtre avec cette couleur au moyen de [Clg](./clg.md) pour qu’ils reposent sur un fond assorti. Les libellés utilisent la police Tahoma.

`tk_outline(x1, y1, x2, y2)` est un utilitaire employé par `tk_grouper`, qui dessine un rectangle non rempli d’un pixel entre deux coins ; un programme peut aussi l’utiliser.

### Voir Aussi

[Modules](./modules.md), [Include](./include.md), [Call](./call.md), [ClickB](./clickb.md), [ClickClear](./clickclear.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [MouseB](./mouseb.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [Key](./key.md), [FastGraphics](./fastgraphics.md), [Refresh](./refresh.md), [Color](./color.md), [Font](./font.md)

### Disponibilité

La bibliothèque de modules fournie fait partie du [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256). `toolkit.kbs` a été ajouté dans BASIC-256 2.3.1.
