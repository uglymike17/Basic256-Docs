---
title: "ImageTransformed"
sidebar_label: "ImageTransformed"
---

## ImageTransformed (Оператор)

### Формат

**imagetransformed** [изображение](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md)\
**imagetransformed** [изображение](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md), [непрозрачность](./floatexpressions.md)

### Описание

Рисует изображение из памяти в окне графики, искажая его так, чтобы четыре угла попали в четыре указанные точки. Так изображение можно вписать в любой четырёхугольник — для эффектов перспективы, стен в проекции и т. п. Сохранённое изображение не меняется.

Угловые точки задаются в таком порядке:

1. (*x1*, *y1*) — левый верхний угол изображения
2. (*x2*, *y2*) — правый верхний угол
3. (*x3*, *y3*) — правый нижний угол
4. (*x4*, *y4*) — левый нижний угол

*непрозрачность* — от 0.0 (невидимо) до 1.0 (непрозрачно), по умолчанию 1.0. Сглаживание определяется [ImageSmooth](./imagesmooth.md).

### Пример

    a = imageload("poster.png")
    # наклонить плакат вдаль
    imagetransformed a, 50, 20, 250, 60, 260, 220, 40, 200

### См. также

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
