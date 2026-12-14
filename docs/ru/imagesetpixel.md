---
title: "ImageSetPixel"
sidebar_label: "ImageSetPixel"
---

## ImageSetPixel (Оператор)

### Формат

**imagesetpixel** [изображение](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [цвет](./integerexpressions.md)\
**imagesetpixel** [изображение](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)

### Описание

Задаёт *цвет* (см. [Rgb](./rgb.md)) одного пикселя в точке (*x*, *y*) изображения в памяти. *изображение* — это идентификатор, возвращённый [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) или [ImageCopy](./imagecopy.md).

Если *цвет* не указан, используется текущий цвет пера (заданный [Color](./color.md)).

Прочитать пиксель обратно можно функцией [ImagePixel](./imagepixel.md).

### Пример

    a = imagenew(50, 50, rgb(0,0,0))
    for x = 0 to 49
        imagesetpixel a, x, x, rgb(255,255,0)   # жёлтая диагональ
    next x
    imagedraw a, 0, 0

### См. также

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
