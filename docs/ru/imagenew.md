---
title: "ImageNew"
sidebar_label: "ImageNew"
---

## ImageNew (Функция)

### Формат

**imagenew** ( [ширина](./integerexpressions.md), [высота](./integerexpressions.md) )\
**imagenew** ( [ширина](./integerexpressions.md), [высота](./integerexpressions.md), [цвет](./integerexpressions.md) )

возвращает [внутренний_идентификатор_изображения](./stringexpressions.md)

### Описание

Создаёт в памяти новое пустое изображение заданной *ширины* и *высоты* (в пикселях) и возвращает строковый идентификатор для других функций и операторов Image\*.

Изображение заливается *цветом* (см. [Rgb](./rgb.md)). Если *цвет* не указан, изображение полностью прозрачное, так что на нём можно рисовать, а затем накладывать на фон без сплошного прямоугольника позади.

Когда изображение больше не нужно, освободите его оператором [Unload](./unload.md).

### Пример

    a = imagenew(100, 100)          # прозрачное изображение 100x100
    b = imagenew(64, 64, rgb(255,0,0))  # сплошное красное изображение 64x64
    imagedraw a, 10, 10
    imagedraw b, 120, 10

### См. также

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
