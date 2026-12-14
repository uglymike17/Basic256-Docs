---
title: "ImagePixel"
sidebar_label: "ImagePixel"
---

## ImagePixel (Функция)

### Формат

**imagepixel** ( [изображение](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md) )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает цвет пикселя в точке (*x*, *y*) изображения в памяти — целое число, включающее альфа-канал (прозрачность). *изображение* — это идентификатор, возвращённый [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) или [ImageCopy](./imagecopy.md).

Задать пиксель можно оператором [ImageSetPixel](./imagesetpixel.md).

### Пример

    a = imageload("photo.png")
    c = imagepixel(a, 0, 0)
    print "top-left pixel color value: " + c

### См. также

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
