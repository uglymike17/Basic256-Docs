---
title: "Spritemove"
sidebar_label: "Spritemove"
---

## Spritemove (Оператор)

### Формат

**spritemove** *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md)\
**spritemove** ( *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md) )\
**spritemove** *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md)\
**spritemove** ( *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md) )\
**spritemove** *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [поворот](./floatexpressions.md)\
**spritemove** ( *номер_спрайта*, [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [поворот](./floatexpressions.md) )

### Описание

Сдвигает спрайт из текущего положения на заданное число пикселей. На краю экрана спрайт не останавливается: он может частично или полностью уйти за экран, так что программа, которой нужно, чтобы он оставался видимым, должна сама проверять [Spritex](./spritex.md) и [Spritey](./spritey.md). При желании спрайт можно повернуть или масштабировать, задав необязательные параметры [поворот](./floatexpressions.md) и [масштаб](./floatexpressions.md). Угол [поворот](./floatexpressions.md) измеряется в радианах. Поворот и масштаб задаются относительно предыдущего состояния спрайта.

### См. также

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### История

|          |                        |
|----------|------------------------|
| 0.9.6n   | Новое в этой версии |
| 0.9.9.15 | Добавлены поворот и масштаб |
