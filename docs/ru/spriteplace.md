---
title: "Spriteplace"
sidebar_label: "Spriteplace"
---

## Spriteplace (Оператор)

### Формат

**spriteplace** *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md)\
**spriteplace** ( *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md) )\
**spriteplace** *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md)\
**spriteplace** ( *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md) )\
**spriteplace** *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [поворот](./floatexpressions.md)\
**spriteplace** ( *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [поворот](./floatexpressions.md) )

### Описание

Помещает центр спрайта в заданную точку экрана (x,y). Как и в [Imgload](./imgload.md), положение спрайта задаётся относительно его центра, а не левого верхнего угла, как в большинстве других графических операторов.\
\
При желании спрайт можно повернуть или масштабировать, задав необязательные параметры [поворот](./floatexpressions.md) и [масштаб](./floatexpressions.md). Угол [поворот](./floatexpressions.md) измеряется в радианах.

### Пример

См. [Spritedim](./spritedim.md)

### См. также

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### История

|          |                        |
|----------|------------------------|
| 0.9.6n   | Новое в этой версии |
| 0.9.9.15 | Добавлены поворот и масштаб |
