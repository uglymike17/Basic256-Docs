---
title: "Fenêtre de sortie texte"
sidebar_label: "Fenêtre de sortie texte"
---

## Fenêtre de sortie texte

La fenêtre de sortie texte est le panneau dans lequel [Print](./print.md) écrit et dans lequel [Input](./input.md) pose ses questions. Pendant la plus grande partie de l’histoire du langage, un programme ne pouvait en faire que deux choses : écrire à la fin, et la vider avec [Cls](./cls.md). La version 2.3 donne au programme tout le reste — l’endroit du panneau où le texte s’inscrit, sa couleur, sa police et, si le programme le demande, un écran de caractères fixe comme ceux sur lesquels écrivaient les ordinateurs familiaux des années quatre-vingt.

Huit nouveaux mots font tout cela :

| Mot | Type | Ce qu’il fait |
|---------------------------------------|-----------|------------------------------------------------------------|
| [Locate](./locate.md) | instruction | place le curseur à une colonne et une ligne |
| [TextCol](./textcol.md) | fonction | la colonne dans laquelle le prochain print écrira |
| [TextRow](./textrow.md) | fonction | la ligne dans laquelle le prochain print écrira |
| [TextColor](./textcolor.md) | instruction | la couleur des caractères, et de la bande derrière eux |
| [TextBackground](./textbackground.md) | instruction | la couleur de toute la fenêtre |
| [TextFont](./textfont.md) | instruction | la famille, la taille, la graisse et l’inclinaison |
| [TextScreen](./textscreen.md) | instruction | transforme la fenêtre en écran de caractères fixe |
| [TextChar](./textchar.md) | fonction | relit un caractère sur cet écran |

### Où va le prochain caractère

[Locate](./locate.md) déplace le curseur texte, de sorte que le prochain [Print](./print.md) écrive ses caractères à l’endroit indiqué plutôt qu’à la suite de ce qui s’y trouve déjà. Les colonnes et les lignes sont comptées **à partir de zéro**, dans le même ordre que la fenêtre graphique : d’abord vers la droite, puis vers le bas, avec 0, 0 en haut à gauche.

Ce qui est écrit après un **locate** *remplace* les caractères sur lesquels il tombe au lieu de les décaler, ce qui permet à un programme de réécrire sans cesse un même endroit — un score, une horloge, un compteur — sans redessiner ce qui l’entoure :

    for n = 1 to 10
       locate 10, 5
       print "tic " + n + "   ";
       pause 0.2
    next n

Les lignes et les colonnes qui n’existent pas encore sont remplies d’espaces, si bien que **locate** arrive toujours là où on le lui a demandé, même dans une fenêtre vide. Un simple [Print](./print.md) n’est pas concerné : il laisse le curseur à la fin du texte, où il n’y a rien à remplacer.

[TextCol](./textcol.md) et [TextRow](./textrow.md) relisent la position, ce qui permet à un programme de noter un emplacement, d’écrire ailleurs, puis d’y revenir :

    c = textcol
    r = textrow
    locate 0, 20
    print "un message en bas de la fenêtre";
    locate c, r

Toutes deux indiquent l’endroit où le *programme* s’apprête à écrire, et non l’endroit où vous avez pu cliquer avec la souris : `locate textcol, textrow` est donc une instruction qui ne fait rien du tout. Une subtilité mérite d’être connue : tous les arguments d’un [Print](./print.md) sont évalués avant que quoi que ce soit n’atteigne la fenêtre, si bien que **textcol** lu à l’intérieur d’un [Print](./print.md) indique la position telle qu’elle était *avant* le début de ce print, et non au fur et à mesure qu’il avance sur la ligne. Lisez-le à la ligne suivante si vous voulez savoir où une ligne s’est terminée.

### La couleur

[TextColor](./textcolor.md) définit la couleur dans laquelle [Print](./print.md) écrit. Avec deux couleurs, la seconde est peinte **derrière les caractères** — une bande aussi large que le texte lui-même ; avec une seule, toute bande de ce genre définie auparavant est effacée. [TextBackground](./textbackground.md) colore au contraire **toute la fenêtre**, y compris les lignes où rien n’a été écrit, et le curseur texte prend la couleur du texte pour rester visible sur un fond sombre. C’est la paire qui permet de retrouver l’allure d’une ancienne console :

    textcolor "white", "darkblue"     # une bande bleue derrière les caractères seulement
    textbackground "darkblue"         # toute la fenêtre est bleue

Les couleurs s’indiquent exactement comme pour l’instruction graphique [Color](./color.md) : une constante de couleur, une valeur ARGB entière, la fonction [Rgb](./rgb.md), un nom de couleur SVG dans une chaîne, ou une chaîne de chiffres hexadécimaux commençant par "\#". Ainsi `textcolor "yellow", "blue"` se lit comme on l’entend : jaune sur bleu. Le texte déjà affiché garde la couleur dans laquelle il a été écrit — ces instructions s’appliquent à ce qui est écrit ensuite, pas à ce qui est déjà là.

Chacune de ces instructions écrite seule, sans couleur, rend cette partie de la fenêtre au thème.

### L’effacement

[Cls](./cls.md) efface le texte et **conserve** les couleurs et la police, comme l’a toujours fait une console : un programme peut donc effacer l’écran aussi souvent qu’il le veut sans redire ce qu’il souhaite. Le curseur est placé dans le coin supérieur gauche.

Tout cela — couleurs, police et forme de l’écran — revient à la normale au démarrage d’un programme, si bien qu’un programme ne peut jamais transmettre la fenêtre au suivant dans un état où le texte serait invisible ou la forme incorrecte.

### La police

[TextFont](./textfont.md) prend les mêmes arguments que l’instruction graphique [Font](./font.md) : un nom de famille, une taille en points, une graisse de 1 à 100 (Light vaut environ 25, Normal 50, Bold 75) et un indicateur pour l’italique. Les arguments omis gardent leur valeur ordinaire, et `textfont ""` revient à la police choisie dans les Préférences.

:::warning
**textfont "monospace" ne fonctionne pas sous Windows.** Les noms de familles génériques n’y sont pas reconnus et une police *proportionnelle* est fournie à la place : `iiii` et `MMMM` n’ont alors pas la même largeur et rien ne s’aligne. Demandez une vraie famille par son nom — **"Courier New"** est présente sous Windows et macOS, et elle est associée à une police à chasse fixe sous Linux.
:::

La police compte ici plus qu’il n’y paraît, car dans la fenêtre ordinaire une colonne correspond à un *caractère* et non à une distance fixe dans la fenêtre. Un cadre dessiné avec [Locate](./locate.md), ou des colonnes de chiffres alignées avec lui, ne sont droits qu’avec une police à chasse fixe. L’écran fixe supprime complètement le problème.

### Un véritable écran de caractères

[TextScreen](./textscreen.md) transforme la fenêtre en un écran fixe de la taille demandée, les colonnes d’abord et les lignes ensuite :

    textscreen 40, 25

Sur un écran fixe, **une colonne est vraiment une colonne**. Les caractères sont disposés sur une grille et non selon la largeur des lettres : un cadre dessiné avec `+`, `-` et `|` se referme, et des colonnes de chiffres s’alignent les unes sous les autres, quelle que soit la police. L’écran est ajusté à la fenêtre et centré dans celle-ci : les lettres grandissent et rétrécissent quand on redimensionne la fenêtre et un programme n’a pas à se soucier de sa taille, tandis que les cellules gardent la forme que leur donne la police, quelle que soit la façon dont on étire la fenêtre — un troisième argument, `textscreen 8, 8, true`, rend les cellules carrées, ce qui convient à un plateau ou à une image faite de caractères ; [TextFont](./textfont.md) choisit toujours la famille, la graisse et l’inclinaison, mais la taille indiquée est ignorée, une seule taille pouvant convenir.

Écrire au-delà de la dernière colonne continue au début de la ligne suivante, et écrire au-delà de la dernière ligne fait défiler l’écran d’une ligne vers le haut. Un caractère qui se contente de remplir la dernière case de la dernière ligne ne le fait pas défiler à lui seul — l’écran se déplace à l’arrivée du caractère suivant.

:::warning
**Ce qui sort par le haut est perdu.** Un écran est un écran et non un rouleau — exactement comme sur les machines qu’il reproduit — : il n’y a donc rien vers quoi revenir et aucun historique n’est conservé. Un programme qui veut garder quelque chose à l’écran doit l’écrire à un endroit où il ne sera pas recouvert par le défilement, ou utiliser la fenêtre ordinaire.
:::

Tout le reste a le même sens sur un écran fixe que dans la fenêtre ordinaire : [Locate](./locate.md), [TextColor](./textcolor.md), [TextBackground](./textbackground.md), [Cls](./cls.md), [Input](./input.md) et [Print](./print.md), ainsi que Copier, Coller et Imprimer dans la barre d’outils. Deux choses sont bonnes à savoir quand on manipule l’écran à la main. **Faire glisser en maintenant Alt** sélectionne un rectangle plutôt qu’une suite de texte, ce qu’il faut pour extraire un cadre, ou une seule colonne, d’une image. Et **la touche Tab parvient au programme** au lieu de passer à la fenêtre suivante : un programme peut donc la lire avec [Key](./key.md) et s’en servir pour passer d’un champ à l’autre d’un formulaire qu’il a dessiné avec [Locate](./locate.md).

[TextChar](./textchar.md) relit un caractère unique à l’écran — `textchar(colonne, ligne)`, comptés à partir de zéro comme tout le reste ici. C’est la même idée que `SCREEN$` sur le ZX Spectrum, ou la lecture de la mémoire écran sur un Commodore 64, et c’est ainsi qu’un jeu découvre ce qui se trouve dans la case où il va se déplacer. Une case dans laquelle rien n’a été écrit contient un espace. Une chaîne vide est retournée quand il n’y a rien à lire du tout : hors de l’écran, dans la fenêtre ordinaire à défilement, qui n’a pas de cases à lire, ou avec `--silent`, qui n’a pas de fenêtre du tout. Elle lit l’écran tel qu’il est *maintenant* : après un défilement, elle retourne ce qui est arrivé dans la case et non ce qui y avait été écrit au départ.

**textscreen** écrit seul rend la fenêtre ordinaire à défilement, avec tout ce qui avait été écrit avant le changement.

### Laquelle des deux utiliser

La fenêtre ordinaire convient à une sortie qui s’allonge : transcriptions, listes, réponses — tout ce que le lecteur voudra faire défiler pour le relire. L’écran fixe convient à tout ce qui est *mis en page* : formulaires, plateaux, tableaux de bord, jeux, tableaux de chiffres, où une colonne doit être une colonne et où le programme préfère réécrire une case plutôt qu’ajouter une ligne.

### Exemple

    textscreen 40, 12
    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    cls

    locate 6, 0
    print "TERMINAL BASIC-256 40x12";

    locate 2, 2
    print "+----------------------------+";
    for r = 3 to 6
       locate 2, r
       print "|                            |";
    next r
    locate 2, 7
    print "+----------------------------+";

    textcolor rgb(255,255,255), rgb(128,0,0)
    locate 5, 4
    print " colonnes bien alignées ";

    textcolor rgb(200,200,200)
    locate 2, 9
    print "la case 5,4 contient [" + textchar(5,4) + "]";
    locate 2, 10
    print "une touche : fenêtre ordinaire";
    while key = 0
    end while

    textscreen

### Voir Aussi

[Cls](./cls.md), [Color](./color.md), [Font](./font.md), [Input](./input.md), [Key](./key.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Disponibilité

Les instructions de la fenêtre de sortie texte font partie du [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256) et ont été ajoutées dans BASIC-256 2.3.
