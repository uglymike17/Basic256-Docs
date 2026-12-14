---
title: "SetGraph"
sidebar_label: "SetGraph"
---

## SetGraph (Оператор)

### Формат

**setgraph** [внутренний_идентификатор_изображения](./stringexpressions.md)\
**setgraph** ( [внутренний_идентификатор_изображения](./stringexpressions.md) )\
**setgraph**\
**setgraph** ( )

### Описание

Перенаправляет весь графический вывод в изображение, хранящееся в памяти, или возвращает его обратно в окно вывода графики.

Если указан идентификатор, полученный от [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) или [ImageCopy](./imagecopy.md), все последующие операторы рисования — [Plot](./plot.md), [Line](./line.md), [Rect](./rect.md), [Circle](./circle.md), [Ellipse](./ellipse.md), [Arc](./arc.md), [Chord](./chord.md), [Pie](./pie.md), [Poly](./poly.md), [Text](./text.md), [Stamp](./stamp.md), [ImageDraw](./imagedraw.md) и другие — рисуют на этом изображении, а не на экране.

Без аргумента или с пустой строкой рисование возвращается в окно вывода графики.

Пока рисование перенаправлено в изображение:

- [GraphWidth](./graphwidth.md) и [GraphHeight](./graphheight.md) возвращают размер изображения, а не размер окна графики.
- [Clg](./clg.md) очищает изображение.
- [Pixel](./pixel.md) читает из изображения, а [ImgSave](./imgsave.md) сохраняет изображение.
- [GetSlice](./getslice.md) и [SpriteDim](./spritedim.md) берут пиксели из изображения.
- [Refresh](./refresh.md) и [FastGraphics](./fastgraphics.md) ни на что не влияют, поскольку на экране ничего не рисуется.

Если выгрузить ([Unload](./unload.md)) изображение, на котором сейчас идёт рисование, рисование автоматически возвращается в окно вывода графики.

### Ошибки

Если значение является идентификатором изображения, но такое изображение не загружено, возникает ошибка ERROR_IMAGERESOURCE, и рисование возвращается в окно вывода графики. Если значение вообще не является идентификатором изображения, возникает ошибка ERROR_INVALIDRESOURCE, и текущая цель рисования не меняется. См. [Коды ошибок](./errorcodes.md).

### Пример

    graphsize 300,300
    clg

    color blue
    circle 50,50,50

    # скопировать левый верхний угол окна в память
    i = imagecopy(0,0,100,100)

    # рисовать на копии, а не на экране
    setgraph i
    color red
    rect 0,0,20,20

    # вернуть рисование на экран
    setgraph
    color green
    rect 0,150,150,150

    # положить изменённую копию поверх зелёного квадрата
    imagedraw i, 0, 150
    refresh
    unload i

### См. также

[Clg](./clg.md), [GraphHeight](./graphheight.md), [GraphWidth](./graphwidth.md), [ImageCopy](./imagecopy.md), [ImageDraw](./imagedraw.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImgSave](./imgsave.md), [Pixel](./pixel.md), [Unload](./unload.md)

### Доступность

Было в BASIC-256 2.0 вместе с операторами Image\*, но раньше не описывалось. Описано здесь по исходному коду [проекта продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
