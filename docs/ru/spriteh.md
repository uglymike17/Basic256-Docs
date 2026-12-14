---
title: "Spriteh"
sidebar_label: "Spriteh"
---

## Spriteh (Функция)

### Формат

**spriteh** ( *номер_спрайта* )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает высоту загруженного спрайта в пикселях — такую, какой он выглядит на экране.

Если спрайт масштабирован или повёрнут с помощью [Spriteplace](./spriteplace.md) или [Spritemove](./spritemove.md), это высота преобразованного спрайта, а не высота картинки, из которой он сделан. Спрайт высотой 40 пикселей имеет высоту 120 при масштабе 3 и 20 при масштабе 0.5.

Повёрнутый спрайт имеет высоту вертикальной рамки, в которую он помещается после поворота, так что тот же спрайт в 40 пикселей, повёрнутый на восьмую часть оборота, имеет высоту около 57, а при повороте на пол-оборота — снова 40. Именно с этой рамкой работает [Spritecollide](./spritecollide.md), так что проверка вроде **if** y > [graphheight](./graphheight.md) - **spriteh**(n) / 2 удерживает масштабированный или повёрнутый спрайт внутри области графики.

### См. также

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### История

|        |                                                          |
|--------|----------------------------------------------------------|
| 0.9.6n | Новое в этой версии |
| 2.3    | Учитывает масштаб и поворот, с которыми спрайт был размещён |
