---
title: "Spritecollide"
sidebar_label: "Spritecollide"
---

## Spritecollide (Функция)

### Формат

**spritecollide** ( *номер_спрайта*, *номер_спрайта* )\
**spritecollide** ( *номер_спрайта*, *номер_спрайта*, [точно](./booleanexpressions.md) )

возвращает [логическое_выражение](./booleanexpressions.md)

### Описание

Функция возвращает true, если два спрайта сталкиваются.

Без третьего аргумента или когда *точно* равно false каждый спрайт рассматривается как прямоугольник всего его изображения, включая прозрачные части. Спрайт, масштабированный или повёрнутый с помощью [Spriteplace](./spriteplace.md) или [Spritemove](./spritemove.md), рассматривается как его масштабированный и повёрнутый прямоугольник. Это быстро, но для круглых спрайтов или спрайтов необычной формы столкновение может быть обнаружено раньше, чем видимые фигуры соприкоснутся.

Когда *точно* равно true, функция возвращает true, только если непрозрачный пиксель одного спрайта лежит на непрозрачном пикселе другого. Это медленнее, поэтому программа может сначала проверить прямоугольники и делать точную проверку, только когда они перекрываются.

Скрытый спрайт ни с чем не сталкивается. Спрайт, сравниваемый сам с собой, всегда даёт true.

### Пример

    # два треугольника, чьи рамки перекрываются, а фигуры не соприкасаются
    spritedim 2
    color red
    spritepoly 0, {0, 0, 60, 0, 0, 60}
    color blue
    spritepoly 1, {60, 0, 60, 60, 0, 60}
    spriteplace 0, 200, 250
    spriteplace 1, 250, 250
    spriteshow 0
    spriteshow 1
    print spritecollide(0, 1)
    print spritecollide(0, 1, true)
    spritemove 1, -30, -30
    print spritecollide(0, 1, true)

выведет

    1
    0
    1

### См. также

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### История

|        |                |
|--------|----------------|
| 0.9.6n | Новое в этой версии |
