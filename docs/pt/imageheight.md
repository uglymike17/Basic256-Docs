---
title: "ImageHeight"
sidebar_label: "ImageHeight"
---

## ImageHeight (Função)

### Formato

**imageheight** ( [identificador_interno_da_imagem](./stringexpressions.md))

devolve [altura](./integerexpressions.md)

### Descrição

Devolve a altura de uma imagem guardada em memória.

### Exemplo

    # mostra o tamanho de um ficheiro de imagem escolhido (não o mostra)
    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)
    print imagewidth(a), imageheight(a)

### Ver também

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Histórico

|      |                |
|------|----------------|
| 1.99 | Novo nesta versão |
