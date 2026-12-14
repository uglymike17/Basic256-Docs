---
title: "ImageResize"
sidebar_label: "ImageResize"
---

## ImageResize (Оператор)

### Формат

**imageresize** [внутренний_идентификатор_изображения](./stringexpressions.md), [масштаб](./floatexpressions.md)\
**imageresize** [внутренний_идентификатор_изображения](./stringexpressions.md), [ширина](./integerexpressions.md), [высота](./integerexpressions.md)\

### Описание

Меняет размер изображения в памяти.

### Пример

    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)

    ## показать в половинном размере
    imageresize a, .5
    imagedraw a,100,100

    # показать миниатюру 127x72
    imageresize a, 128, 72
    imagedraw a, 10,10

### См. также

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### История

|      |                |
|------|----------------|
| 1.99 | Новое в этой версии |
