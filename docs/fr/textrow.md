---
title: "TextRow"
sidebar_label: "TextRow"
---

## TextRow (Fonction)

### Format

**textrow**\
**textrow** ( )

### Description

Retourne la ligne dans laquelle le prochain [Print](./print.md) écrira, en comptant à partir de zéro.

Comme [TextCol](./textcol.md), elle indique l’endroit où le *programme* s’apprête à écrire, et non l’endroit où vous avez pu cliquer dans la fenêtre ; ainsi

    locate textcol, textrow

laisse le curseur exactement là où il était déjà.

Dans la fenêtre de texte ordinaire, le numéro de ligne augmente à mesure que la fenêtre se remplit, et une ligne est une ligne écrite — ce que produit un [Print](./print.md) qui ne se termine pas par un point-virgule — et non une ligne coupée pour tenir dans la largeur. Le numéro a donc le même sens, que le retour à la ligne automatique soit activé ou non.

Dans une fenêtre fixée par [TextScreen](./textscreen.md), la ligne ne peut jamais dépasser la hauteur de l’écran moins un. Une fois l’écran plein, elle reste sur la dernière ligne et l’écran défile vers le haut en dessous.

### Exemple

    textfont "Courier New", 12
    cls

    print "ligne un"
    print "ligne deux"
    print "le prochain print ira sur la ligne " + textrow

    locate 0, 10
    print "après locate 0,10 textrow vaut " + textrow

    # noter un emplacement, aller ailleurs, puis y revenir
    c = textcol
    r = textrow
    locate 0, 15
    print "tout en bas ici";
    locate c, r
    print "...de retour où nous étions"

### Voir Aussi

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextScreen](./textscreen.md)

### Historique

|         |                |
|---------|----------------|
| 2.3     | Nouveau dans la version |
