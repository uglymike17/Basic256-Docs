---
title: "ImageAutoCrop"
sidebar_label: "ImageAutoCrop"
---

## ImageAutoCrop (Instrução)

### Formato

**imageautocrop** [imagem](./stringexpressions.md)\
**imageautocrop** [imagem](./stringexpressions.md), [cor](./integerexpressions.md)

### Descrição

Corta uma borda uniforme de uma imagem guardada em memória, reduzindo-a ao menor retângulo que contém o conteúdo interessante. A alteração é feita na própria imagem — *imagem* é o identificador devolvido por [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md).

- Sem *cor*, são removidas as bordas totalmente transparentes da imagem.
- Com uma *cor* (veja [Rgb](./rgb.md)), são removidas as bordas feitas inteiramente dessa cor.

Para cortar um retângulo exato em vez de cortar pelo conteúdo, use [ImageCrop](./imagecrop.md).

### Exemplo

    a = imageload("scan.png")
    imageautocrop a, rgb(255,255,255)   # cortar as margens brancas
    print imagewidth(a) + " x " + imageheight(a)

### Ver também

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
