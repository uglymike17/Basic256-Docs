---
title: "SetGraph"
sidebar_label: "SetGraph"
---

## SetGraph (Instruction)

### Format

**setgraph** [identifiant_image_interne](./stringexpressions.md)\
**setgraph** ( [identifiant_image_interne](./stringexpressions.md) )\
**setgraph**\
**setgraph** ( )

### Description

Redirige toute la sortie graphique vers une image en mémoire, ou la renvoie vers la fenêtre de sortie graphique.

Avec un identifiant retourné par [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md), toutes les instructions de dessin qui suivent — [Plot](./plot.md), [Line](./line.md), [Rect](./rect.md), [Circle](./circle.md), [Ellipse](./ellipse.md), [Arc](./arc.md), [Chord](./chord.md), [Pie](./pie.md), [Poly](./poly.md), [Text](./text.md), [Stamp](./stamp.md), [ImageDraw](./imagedraw.md), etc. — dessinent sur cette image au lieu de l’écran.

Utilisée sans argument, ou avec une chaîne vide, elle ramène le dessin vers la fenêtre de sortie graphique.

Tant que le dessin est redirigé vers une image :

- [GraphWidth](./graphwidth.md) et [GraphHeight](./graphheight.md) retournent la taille de l’image, et non celle de la fenêtre graphique.
- [Clg](./clg.md) efface l’image.
- [Pixel](./pixel.md) lit dans l’image, et [ImgSave](./imgsave.md) enregistre l’image.
- [GetSlice](./getslice.md) et [SpriteDim](./spritedim.md) prennent leurs pixels dans l’image.
- [Refresh](./refresh.md) et [FastGraphics](./fastgraphics.md) n’ont aucun effet, puisque rien n’est dessiné à l’écran.

Décharger avec [Unload](./unload.md) l’image sur laquelle on dessine ramène automatiquement le dessin vers la fenêtre de sortie graphique.

### Erreurs

Si la valeur est un identifiant d’image mais qu’aucune image correspondante n’est chargée, l’erreur ERROR_IMAGERESOURCE est déclenchée et le dessin revient vers la fenêtre de sortie graphique. Si la valeur n’est pas du tout un identifiant d’image, l’erreur ERROR_INVALIDRESOURCE est déclenchée et la cible de dessin actuelle reste inchangée. Voir [Codes d’erreur](./errorcodes.md).

### Exemple

    graphsize 300,300
    clg

    color blue
    circle 50,50,50

    # copie en mémoire le coin supérieur gauche de la fenêtre
    i = imagecopy(0,0,100,100)

    # dessine sur la copie, pas à l’écran
    setgraph i
    color red
    rect 0,0,20,20

    # renvoie le dessin vers l’écran
    setgraph
    color green
    rect 0,150,150,150

    # place la copie modifiée sur le carré vert
    imagedraw i, 0, 150
    refresh
    unload i

### Voir Aussi

[Clg](./clg.md), [GraphHeight](./graphheight.md), [GraphWidth](./graphwidth.md), [ImageCopy](./imagecopy.md), [ImageDraw](./imagedraw.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImgSave](./imgsave.md), [Pixel](./pixel.md), [Unload](./unload.md)

### Disponibilité

Présent dans BASIC-256 2.0 avec les instructions Image\*, mais non documenté jusqu’ici. Décrit ici à partir du code source du [projet de continuation de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
