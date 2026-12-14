---
title: "Cls"
sidebar_label: "Cls"
---

## Cls (Оператор)

### Формат

**cls**

### Описание

Очищает окно текстового вывода.

Цвета и шрифт **сохраняются**, как это всегда было в консоли, поэтому программа, задавшая [TextColor](./textcolor.md), [TextBackground](./textbackground.md) или [TextFont](./textfont.md), может очищать экран сколько угодно, не повторяя свои настройки. При запуске программы всё возвращается к обычным значениям, так что одна программа никогда не передаст окно следующей в состоянии, когда текст невидим.

Курсор оказывается в левом верхнем углу, и следующий [Print](./print.md) начнётся оттуда. В окне фиксированного размера, заданного [TextScreen](./textscreen.md), экран так же очищается, а курсор возвращается в 0, 0.

### См. также

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)
