---
title: "Imgload"
sidebar_label: "Imgload"
---

## Imgload (Оператор)

### Формат

**imgload** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [имя_файла](./stringexpressions.md)\
**imgload** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [имя_файла](./stringexpressions.md) )\
**imgload** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [имя_файла](./stringexpressions.md)\
**imgload** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [имя_файла](./stringexpressions.md) )\
**imgload** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [поворот](./floatexpressions.md), [имя_файла](./stringexpressions.md)\
**imgload** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [поворот](./floatexpressions.md), [имя_файла](./stringexpressions.md) )\

### Описание

Загружает изображение или картинку из файла и рисует её в окне вывода графики.\
Параметры [позиция_x](./numericexpressions.md) и [позиция_y](./numericexpressions.md) задают место на экране для ЦЕНТРА загруженного изображения. Этим imgload отличается от всех остальных графических операторов. Вокруг этой же ЦЕНТРАЛЬНОЙ точки выполняется и поворот.\
Оператор Imgload читает большинство распространённых форматов изображений, включая BMP (Windows Bitmap), GIF (Graphic Interchange Format), JPG/JPEG (Joint Photographic Experts Group) и PNG (Portable Network Graphics).\
Необязательно можно изменить размер загруженного изображения на заданный масштаб (1 = обычный размер). Также необязательно можно повернуть изображение на заданный угол вокруг его центра (по часовой стрелке, в радианах).

Координаты могут быть целыми или дробными. Они измеряются в пикселях, если не задано окно [Window](./window.md); в этом случае они измеряются в единицах этого окна.

Сама картинка всегда измеряется в пикселях. Окно определяет положение её центра, но не делает её больше или меньше — так же, как оно не трогает [PenWidth](./penwidth.md) и [Font](./font.md). Чтобы изменить размер, с которым рисуется изображение, используйте аргумент масштаба.

### См. также

[Font](./font.md), [Imgload](./imgload.md), [Imgsave](./imgsave.md), [PenWidth](./penwidth.md), [Window](./window.md)

### История

|        |                                                       |
|--------|-------------------------------------------------------|
| 0.9.6l | Новое в этой версии |
| 2.3    | Центр можно задавать в единицах [Window](./window.md) |
