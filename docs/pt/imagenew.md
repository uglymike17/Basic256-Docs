---
title: "ImageNew"
sidebar_label: "ImageNew"
---

## ImageNew (Função)

### Formato

**imagenew** ( [largura](./integerexpressions.md), [altura](./integerexpressions.md) )\
**imagenew** ( [largura](./integerexpressions.md), [altura](./integerexpressions.md), [cor](./integerexpressions.md) )

devolve [identificador_interno_da_imagem](./stringexpressions.md)

### Descrição

Cria em memória uma imagem nova e vazia com a *largura* e a *altura* indicadas (em píxeis) e devolve um identificador em string, para usar com as outras funções e instruções Image\*.

A imagem é preenchida com a *cor* (veja [Rgb](./rgb.md)). Se a *cor* for omitida, a imagem fica totalmente transparente, por isso pode desenhar nela e depois carimbá-la sobre um fundo sem um retângulo opaco por trás.

Liberte a imagem com [Unload](./unload.md) quando já não precisar dela.

### Exemplo

    a = imagenew(100, 100)          # imagem transparente de 100x100
    b = imagenew(64, 64, rgb(255,0,0))  # imagem vermelha opaca de 64x64
    imagedraw a, 10, 10
    imagedraw b, 120, 10

### Ver também

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
