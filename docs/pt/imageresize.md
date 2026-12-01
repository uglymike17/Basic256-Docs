---
title: "ImageResize"
sidebar_label: "ImageResize"
---

## ImageResize (Instrução)

### Formato

**imageresize** [identificador_interno_da_imagem](./stringexpressions.md), [escala](./floatexpressions.md)\
**imageresize** [identificador_interno_da_imagem](./stringexpressions.md), [largura](./integerexpressions.md), [altura](./integerexpressions.md)\

### Descrição

Muda o tamanho de uma imagem guardada em memória.

### Exemplo

    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)

    ## mostrar a metade do tamanho
    imageresize a, .5
    imagedraw a,100,100

    # mostrar uma miniatura de 127x72
    imageresize a, 128, 72
    imagedraw a, 10,10

### Ver também

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Histórico

|      |                |
|------|----------------|
| 1.99 | Novo nesta versão |
