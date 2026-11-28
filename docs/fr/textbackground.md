---
title: "TextBackground"
sidebar_label: "TextBackground"
---

## TextBackground (Instruction)

### Format

**textbackground** *couleur*\
**textbackground** ( *couleur* )\
**textbackground**

### Description

Colore la fenêtre de sortie texte **tout entière**, et pas seulement la bande derrière les caractères.

La couleur s’indique exactement comme pour l’instruction graphique [Color](./color.md) : une constante de couleur, une valeur ARGB entière, la fonction [Rgb](./rgb.md), un nom de couleur SVG dans une chaîne, ou une chaîne de chiffres hexadécimaux commençant par "\#".

C’est ce qui permet de retrouver l’allure d’une ancienne console — blanc sur vert foncé, ambre sur noir, blanc sur orange. Les lignes dans lesquelles rien n’a été écrit sont colorées elles aussi, et le curseur texte prend la couleur du texte pour rester visible sur un fond sombre.

**textbackground** seul, sans couleur, rend la fenêtre au thème.

La différence avec [TextColor](./textcolor.md) à deux arguments mérite d’être bien comprise :

    textcolor "white", "darkblue"     # une bande bleue derrière les caractères seulement
    textbackground "darkblue"         # toute la fenêtre est bleue

[Cls](./cls.md) efface le texte et conserve la couleur : un programme peut donc effacer l’écran aussi souvent qu’il le veut sans redire ce qu’il souhaite. La fenêtre revient au thème au démarrage d’un programme, si bien qu’un programme ne peut jamais la transmettre au suivant dans un état où le texte serait invisible.

### Exemple

    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    textfont "Courier New", 14
    cls

    print "TERMINAL BASIC-256"
    print "=================="
    print
    print "toute la fenêtre est en vert sur noir,"
    print "y compris les lignes où rien n’a été écrit."
    print
    print "cls conserve les couleurs."

### Voir Aussi

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Historique

|         |                |
|---------|----------------|
| 2.3     | Nouveau dans la version |
