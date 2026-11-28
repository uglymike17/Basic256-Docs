---
title: "TextColor"
sidebar_label: "TextColor"
---

## TextColor (Instruction)

### Format

**textcolor** *couleur*\
**textcolor** ( *couleur* )\
**textcolor** *couleur_texte*, *couleur_fond*\
**textcolor** ( *couleur_texte*, *couleur_fond* )\
**textcolor**

### Description

Définit la couleur dans laquelle [Print](./print.md) écrit, dans la fenêtre de sortie texte.

Les couleurs s’indiquent exactement comme pour l’instruction graphique [Color](./color.md) : une constante de couleur, une valeur ARGB entière, la fonction [Rgb](./rgb.md), un nom de couleur SVG dans une chaîne, ou une chaîne de chiffres hexadécimaux commençant par "\#". Ainsi **textcolor** "yellow", "blue" se lit comme on l’entend : jaune sur bleu.

Avec deux arguments, la seconde couleur est peinte **derrière les caractères**, sur une bande aussi large que le texte lui-même. Avec un seul argument, tout fond défini auparavant est effacé, et les caractères sont dessinés sur ce qui se trouve derrière eux.

Pour colorer la fenêtre *entière* plutôt que la bande derrière les caractères, utilisez [TextBackground](./textbackground.md).

Le texte déjà affiché garde la couleur dans laquelle il a été écrit — **textcolor** s’applique à ce qui est écrit ensuite, pas à ce qui est déjà là.

[Cls](./cls.md) efface le texte et **conserve** les couleurs, comme l’a toujours fait une console : un programme peut donc effacer l’écran aussi souvent qu’il le veut sans redire ce qu’il souhaite. Tout revient à la normale au démarrage d’un programme, si bien qu’un programme ne peut jamais transmettre la fenêtre au suivant dans un état où le texte serait invisible.

Un programme qui n’appelle jamais **textcolor** écrit dans la couleur de texte ordinaire, qui suit le thème clair ou sombre.

**textcolor** seul, sans aucun argument, rend la couleur à ce thème — noir sur un thème clair et blanc sur un thème sombre — et efface du même coup tout fond. C’est le pendant de [TextBackground](./textbackground.md) écrit seul, et c’est ce qu’un programme devrait utiliser pour terminer : nommer une couleur comme `black` ne convient qu’à l’un des deux thèmes et serait invisible sur l’autre.

### Exemple

    textcolor rgb(255,220,0), rgb(20,20,90)
    print " un avertissement jaune sur bleu marine "
    textcolor rgb(255,220,0)
    print "la forme à un argument efface de nouveau le fond"

    textcolor "white", "darkred"
    print " les noms fonctionnent aussi "

    textcolor rgb(120,200,255)
    print "et le texte déjà écrit garde ses propres couleurs"

    textcolor
    print "et cette ligne retrouve la couleur du thème"

### Voir Aussi

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Historique

|         |                |
|---------|----------------|
| 2.3     | Nouveau dans la version |
