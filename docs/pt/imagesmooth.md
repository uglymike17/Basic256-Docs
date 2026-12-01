---
title: "ImageSmooth"
sidebar_label: "ImageSmooth"
---

## ImageSmooth (Instrução)

### Formato

**imagesmooth** [ligado](./booleanexpressions.md)

### Descrição

Liga ou desliga a suavização nas transformações de imagem feitas a seguir. Quando *ligado* é verdadeiro, as operações que ampliam ou rodam uma imagem usam uma amostragem suave (com anti-aliasing, bilinear); quando é falso, usam a amostragem rápida do vizinho mais próximo, que é mais rápida e mantém as arestas dos píxeis bem marcadas.

Esta única definição afeta [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageCentered](./imagecentered.md), [ImageTransformed](./imagetransformed.md) e a forma ampliada de [ImageDraw](./imagedraw.md). Mantém-se em vigor até ser alterada.

### Exemplo

    imagesmooth false        # manter a pixel art nítida ao ampliar
    a = imageload("pixels.png")
    imageresize a, 4.0
    imagedraw a, 0, 0

### Ver também

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
