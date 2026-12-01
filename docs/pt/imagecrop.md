---
title: "ImageCrop"
sidebar_label: "ImageCrop"
---

## ImageCrop (Instrução)

### Formato

**imagecrop** [imagem](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [largura](./integerexpressions.md), [altura](./integerexpressions.md)

### Descrição

Corta uma imagem guardada em memória, ficando só com o retângulo que começa em (*x*, *y*), com a *largura* e a *altura* indicadas, em píxeis. A alteração é feita na própria imagem — *imagem* é o identificador devolvido por [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md).

Para cortar automaticamente uma borda uniforme em vez de indicar limites exatos, veja [ImageAutoCrop](./imageautocrop.md).

### Exemplo

    a = imageload("photo.png")
    imagecrop a, 10, 10, 100, 100   # manter uma região de 100x100
    imagedraw a, 0, 0

### Ver também

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
