---
title: "TextFont"
sidebar_label: "TextFont"
---

## TextFont (Instruction)

### Format

**textfont** [nom_police](./stringexpressions.md)\
**textfont** [nom_police](./stringexpressions.md), [taille_en_points](./floatexpressions.md)\
**textfont** [nom_police](./stringexpressions.md), [taille_en_points](./floatexpressions.md), [graisse](./floatexpressions.md)\
**textfont** [nom_police](./stringexpressions.md), [taille_en_points](./floatexpressions.md), [graisse](./floatexpressions.md), [italique](./booleanexpressions.md)

Chacune des formes ci-dessus peut aussi s’écrire avec les arguments entre parenthèses.

### Description

Définit la police avec laquelle [Print](./print.md) écrit dans la fenêtre de sortie texte. Les arguments sont les mêmes que ceux de l’instruction graphique [Font](./font.md).

La taille est en points (1/72 de pouce). La graisse va de 1 à 100 — Light vaut environ 25, Normal 50 et Bold 75. Le quatrième argument vaut vrai pour l’italique. Les arguments omis gardent leur valeur ordinaire.

**textfont ""** — un nom vide — revient à la police choisie dans les Préférences, celle avec laquelle la fenêtre démarre.

[Cls](./cls.md) conserve la police, et la police revient à celle des Préférences au démarrage d’un programme.

:::warning
**textfont "monospace" ne fonctionne pas sous Windows.** Les noms de familles génériques n’y sont pas reconnus et une police *proportionnelle* est fournie à la place : `iiii` et `MMMM` n’ont alors pas la même largeur et rien ne s’aligne. Demandez une vraie famille par son nom : **"Courier New"** est présente sous Windows et macOS, et elle est associée à une police à chasse fixe sous Linux.
:::

:::note
Dans la fenêtre de texte ordinaire, une colonne correspond à un *caractère* : aligner des colonnes ou dessiner un cadre avec [Locate](./locate.md) demande donc une police à chasse fixe. [TextScreen](./textscreen.md) supprime complètement le problème — sur un écran fixe, les caractères sont disposés sur une grille quelle que soit la police choisie, et **textfont** ne règle plus alors que la famille, la graisse et l’inclinaison ; la taille est ignorée, car une seule taille convient.
:::

### Exemple

    textfont "Courier New", 12
    print "chasse fixe, donc ces lignes s’alignent :"
    print "iiii MMMM"
    print "MMMM iiii"
    print

    textfont "Times New Roman", 16, 75
    print "empattements en gras, 16 points"

    textfont "Courier New", 12, 50, true
    print "de nouveau en italique"

    textfont ""
    print "et retour à la police définie dans les Préférences"

### Voir Aussi

[Cls](./cls.md), [Font](./font.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Historique

|         |                |
|---------|----------------|
| 2.3     | Nouveau dans la version |
