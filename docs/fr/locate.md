---
title: "Locate"
sidebar_label: "Locate"
---

## Locate (Instruction)

### Format

**locate** [colonne](./integerexpressions.md), [ligne](./integerexpressions.md)\
**locate** ( [colonne](./integerexpressions.md), [ligne](./integerexpressions.md) )

### Description

Déplace le curseur texte dans la fenêtre de sortie texte, de sorte que le prochain [Print](./print.md) écrive ses caractères à l’endroit indiqué plutôt qu’à la suite de ce qui s’y trouve déjà.

Les colonnes et les lignes sont comptées **à partir de zéro**, dans le même ordre et dans le même sens que la fenêtre graphique : **locate** 0, 0 est le coin supérieur gauche, le premier nombre va vers la droite et le second vers le bas.

Ce qui est écrit après un **locate** *remplace* les caractères sur lesquels il tombe au lieu de les décaler. C’est ce qui permet à un programme de réécrire sans cesse un même endroit — un score, une horloge, un compteur — sans avoir à redessiner tout ce qui l’entoure :

    for n = 1 to 10
       locate 10, 5
       print "tic " + n + "   ";
       pause 0.2
    next n

Les lignes et les colonnes qui n’existent pas encore sont remplies d’espaces, si bien que **locate** arrive toujours là où on le lui a demandé, même dans une fenêtre vide. Dans une fenêtre fixée par [TextScreen](./textscreen.md), il n’y a rien à remplir et nulle part où s’agrandir : une colonne ou une ligne située hors de l’écran est ramenée à la plus proche qui s’y trouve.

[Print](./print.md) seul n’est pas concerné. Avec le curseur à la fin du texte, là où [Print](./print.md) le laisse, il n’y a rien à remplacer et rien à remarquer.

[TextCol](./textcol.md) et [TextRow](./textrow.md) permettent de relire la position.

:::note
Dans la fenêtre de texte ordinaire, une colonne correspond à un *caractère* et non à une distance fixe dans la fenêtre : un cadre dessiné avec **locate**, ou des colonnes de chiffres alignées avec lui, ne sont droits qu’avec une police à chasse fixe — [TextFont](./textfont.md) "Courier New", par exemple. Utilisez [TextScreen](./textscreen.md) si vous voulez qu’une colonne soit une colonne quelle que soit la police.
:::

### Exemple

    textfont "Courier New", 12
    cls

    # un cadre dessiné en déplaçant le curseur, sans compléter des chaînes
    locate 4, 2
    print "+--------------+";
    for r = 3 to 6
       locate 4, r
       print "|              |";
    next r
    locate 4, 7
    print "+--------------+";

    locate 6, 4
    print "bonjour !";

    locate 0, 9
    print "le cadre a été dessiné uniquement par positionnement"

### Voir Aussi

[Cls](./cls.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Historique

|         |                |
|---------|----------------|
| 2.3     | Nouveau dans la version |
