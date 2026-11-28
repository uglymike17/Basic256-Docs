---
title: "TextCol"
sidebar_label: "TextCol"
---

## TextCol (Fonction)

### Format

**textcol**\
**textcol** ( )

### Description

Retourne la colonne dans laquelle le prochain [Print](./print.md) écrira, en comptant à partir de zéro.

Elle indique l’endroit où le *programme* s’apprête à écrire, et non l’endroit où vous avez pu cliquer dans la fenêtre avec la souris. C’est pourquoi

    locate textcol, textrow

est une instruction qui ne fait rien du tout : elle remet le curseur exactement là où il était déjà.

Utilisée avec [TextRow](./textrow.md), elle permet à un programme de noter un emplacement, d’écrire ailleurs, puis d’y revenir :

    c = textcol
    r = textrow
    locate 0, 20
    print "un message en bas de la fenêtre";
    locate c, r

:::note
Tous les arguments d’un [Print](./print.md) sont évalués avant que l’un d’eux n’atteigne la fenêtre : **textcol** à l’intérieur d’un [Print](./print.md) indique donc la position telle qu’elle était *avant* le début de ce [Print](./print.md), et non au fur et à mesure qu’il avance sur la ligne. Pour savoir où une ligne s’est terminée, lisez **textcol** à la ligne suivante.
:::

### Exemple

    textfont "Courier New", 12
    cls

    locate 12, 3
    print "du texte";
    print
    print "ce print a commencé à la colonne " + textcol + " ... "

    locate 12, 3
    print "et textcol vaut maintenant " + textcol + " après locate"

### Voir Aussi

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Historique

|         |                |
|---------|----------------|
| 2.3     | Nouveau dans la version |
