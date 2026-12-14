---
title: "ImageCrop"
sidebar_label: "ImageCrop"
---

## ImageCrop (Оператор)

### Формат

**imagecrop** [изображение](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [ширина](./integerexpressions.md), [высота](./integerexpressions.md)

### Описание

Обрезает изображение в памяти до прямоугольника, начинающегося в точке (*x*, *y*), с заданными *шириной* и *высотой* в пикселях. Изменяется само изображение — *изображение* — это идентификатор, возвращённый [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) или [ImageCopy](./imagecopy.md).

Чтобы автоматически обрезать однородную рамку, не указывая точные границы, см. [ImageAutoCrop](./imageautocrop.md).

### Пример

    a = imageload("photo.png")
    imagecrop a, 10, 10, 100, 100   # оставить область 100x100
    imagedraw a, 0, 0

### См. также

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
