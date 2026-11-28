---
title: "SetGraph"
sidebar_label: "SetGraph"
---

## SetGraph (Opdracht)

### Formaat

**setgraph** [internal_image_identifier](./stringexpressions.md)\
**setgraph** ( [internal_image_identifier](./stringexpressions.md) )\
**setgraph**\
**setgraph** ( )

### Beschrijving

Stuurt alle grafische uitvoer naar een afbeelding in het geheugen, of weer terug naar het grafische venster.

Geef je een id mee dat [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) of [ImageCopy](./imagecopy.md) teruggaf, dan tekent elke tekenopdracht die volgt — [Plot](./plot.md), [Line](./line.md), [Rect](./rect.md), [Circle](./circle.md), [Ellipse](./ellipse.md), [Arc](./arc.md), [Chord](./chord.md), [Pie](./pie.md), [Poly](./poly.md), [Text](./text.md), [Stamp](./stamp.md), [ImageDraw](./imagedraw.md) enzovoort — op die afbeelding in plaats van op het scherm.

Zonder argument, of met een lege string, wordt er weer in het grafische venster getekend.

Zolang er in een afbeelding getekend wordt:

- geven [GraphWidth](./graphwidth.md) en [GraphHeight](./graphheight.md) de grootte van de afbeelding terug, niet die van het grafische venster.
- wist [Clg](./clg.md) de afbeelding.
- leest [Pixel](./pixel.md) uit de afbeelding, en bewaart [ImgSave](./imgsave.md) de afbeelding.
- halen [GetSlice](./getslice.md) en [SpriteDim](./spritedim.md) hun pixels uit de afbeelding.
- doen [Refresh](./refresh.md) en [FastGraphics](./fastgraphics.md) niets, want er wordt niets op het scherm getekend.

Geef je de afbeelding waarin nu getekend wordt vrij met [Unload](./unload.md), dan wordt er vanzelf weer in het grafische venster getekend.

### Fouten

Is de waarde een id van een afbeelding, maar is er geen afbeelding met dat id geladen, dan krijg je de fout ERROR_IMAGERESOURCE en wordt er weer in het grafische venster getekend. Is de waarde helemaal geen id van een afbeelding, dan krijg je de fout ERROR_INVALIDRESOURCE en blijft de plaats waar getekend wordt ongewijzigd. Zie [Foutcodes](./errorcodes.md).

### Voorbeeld

    graphsize 300,300
    clg

    color blue
    circle 50,50,50

    # kopieer de hoek linksboven van het venster naar het geheugen
    i = imagecopy(0,0,100,100)

    # teken op de kopie, niet op het scherm
    setgraph i
    color red
    rect 0,0,20,20

    # stuur het tekenen terug naar het scherm
    setgraph
    color green
    rect 0,150,150,150

    # zet de aangepaste kopie over het groene vierkant
    imagedraw i, 0, 150
    refresh
    unload i

### Zie ook

[Clg](./clg.md), [GraphHeight](./graphheight.md), [GraphWidth](./graphwidth.md), [ImageCopy](./imagecopy.md), [ImageDraw](./imagedraw.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImgSave](./imgsave.md), [Pixel](./pixel.md), [Unload](./unload.md)

### Beschikbaarheid

Bestond al in BASIC-256 2.0, samen met de Image\*-opdrachten, maar was nog niet gedocumenteerd. Hier beschreven aan de hand van de broncode van het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
