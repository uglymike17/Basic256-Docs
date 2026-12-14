---
title: "Spriteslice"
sidebar_label: "Spriteslice"
---

## Spriteslice (Оператор)

### Формат

**spriteslice** *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [ширина](./numericexpressions.md), [высота](./numericexpressions.md)\
**spriteslice** ( *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [ширина](./numericexpressions.md), [высота](./numericexpressions.md) )

### Описание

Копирует прямоугольную область экрана, левый верхний угол которой задан [позицией_x](./numericexpressions.md) и [позицией_y](./numericexpressions.md), заданной [высоты](./numericexpressions.md) и [ширины](./numericexpressions.md), и создаёт из неё спрайт. Спрайт будет активным и его можно перемещать, но видимым он станет только после выполнения оператора Spriteshow. Рекомендуется выполнить команду [Clg](./clg.md) перед тем, как рисовать и вырезать спрайт. Все незакрашенные пиксели будут прозрачными, когда спрайт рисуется на экране. Прозрачные пиксели можно также задать, рисуя цветом CLEAR.

### См. также

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### История

|        |                |
|--------|----------------|
| 0.9.6o | Новое в этой версии |
