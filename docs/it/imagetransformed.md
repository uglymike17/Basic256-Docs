---
title: "ImageTransformed"
sidebar_label: "ImageTransformed"
---

## ImageTransformed (Istruzione)

### Formato

**imagetransformed** [immagine](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md)\
**imagetransformed** [immagine](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md), [opacità](./floatexpressions.md)

### Descrizione

Disegna nella finestra grafica un'immagine in memoria, deformata in modo che i suoi quattro angoli finiscano sui quattro punti che indichi. Così puoi inclinare un'immagine in un quadrilatero qualunque — per effetti di prospettiva, pareti proiettate e così via. L'immagine memorizzata non viene modificata.

I punti degli angoli si danno in quest'ordine:

1. (*x1*, *y1*) — angolo in alto a sinistra dell'immagine
2. (*x2*, *y2*) — angolo in alto a destra
3. (*x3*, *y3*) — angolo in basso a destra
4. (*x4*, *y4*) — angolo in basso a sinistra

L'*opacità* va da 0.0 (invisibile) a 1.0 (opaca), con 1.0 come valore predefinito. La levigatura segue [ImageSmooth](./imagesmooth.md).

### Esempio

    a = imageload("poster.png")
    # inclina il poster verso il fondo
    imagetransformed a, 50, 20, 250, 60, 260, 220, 40, 200

### Vedi anche

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
