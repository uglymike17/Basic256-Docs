---
title: "Maximize"
sidebar_label: "Maximize"
---

## Maximize (Instruction)

### Format

**maximize** ( [expression_booléenne](./booleanexpressions.md) )\
**maximize** [expression_booléenne](./booleanexpressions.md)

### Description

Agrandit ou restaure, depuis un programme, la fenêtre principale de BASIC-256 — celle qui contient les fenêtres d’édition, de sortie texte et de sortie graphique.

**maximize 1** fait exactement ce que fait le bouton d’agrandissement de la fenêtre, et **maximize 0** ce que fait le bouton de restauration : la fenêtre reprend la taille et la position qu’elle avait avant d’être agrandie.

Les fenêtres intérieures se partagent l’espace supplémentaire comme lorsqu’on agrandit à la main : la fenêtre d’édition garde au plus les deux tiers de la largeur, et les fenêtres de sortie graphique et texte se partagent le reste.

Comme il s’agit de l’état ordinaire de la fenêtre et non d’un réglage à part, il est mémorisé avec le reste de la géométrie de la fenêtre à la fermeture de BASIC-256, exactement comme lorsque vous appuyez vous-même sur ces boutons. Un programme qui agrandit la fenêtre la laisse donc agrandie au prochain démarrage de BASIC-256. Ajoutez un **maximize 0** à la fin du programme si ce n’est pas ce que vous voulez.

Contrairement à [EditVisible](./editvisible.md), [GraphVisible](./graphvisible.md) et [OutputVisible](./outputvisible.md), qui affichent et masquent les panneaux à l’intérieur de la fenêtre principale, **maximize** agit sur la fenêtre principale elle-même. Les deux peuvent se combiner — masquez les panneaux inutiles, puis agrandissez ce qui reste.

Deux cas où l’instruction ne fait rien :

- Un programme lancé avec l’[option de ligne de commande](./commandline.md) **-f** (**--full**) est redimensionné pour remplir l’écran disponible sans jamais être agrandi : **maximize 0** n’y trouve donc rien à restaurer. **maximize 1** fonctionne toujours.
- Un programme lancé avec **-s** (**--silent**) n’a aucune fenêtre à l’écran : aucune des deux valeurs n’a donc d’effet.

### Exemple

    print "plein écran"
    editvisible 0
    maximize 1
    pause 2

    print "et retour à l’état initial"
    maximize 0
    editvisible 1

### Voir Aussi

[Command Line Options](./commandline.md), [EditVisible](./editvisible.md), [Graphsize](./graphsize.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md), [MainToolbarVisible](./maintoolbarvisible.md), [Ostype](./ostype.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [System](./system.md), [Version](./version.md)

### Nouveau dans la version

2.1.0.0
