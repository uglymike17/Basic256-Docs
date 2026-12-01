---
title: "ImageLoad"
sidebar_label: "ImageLoad"
---

## ImageLoad (Função)

### Formato

**imageload** ( [nome_do_ficheiro](./stringexpressions.md))

devolve [identificador_interno_da_imagem](./stringexpressions.md)

### Descrição

Carrega um ficheiro de imagem para a memória e devolve uma string com um identificador para usar com as outras funções e instruções Image\*.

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
