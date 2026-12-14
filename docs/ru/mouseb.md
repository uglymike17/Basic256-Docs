---
title: "Mouseb"
sidebar_label: "Mouseb"
---

## Mouseb (Функция)

### Формат

**mouseb**\
**mouseb** ( )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает кнопки мыши, нажатые в данный момент (если указатель над окном вывода графики). Возвращает 0, если ни одна кнопка не нажата.

| Возвращаемые значения   |       |
|-------------------------|-------|
| Константа               | Значение |
| MOUSEBUTTON_NONE        | 0     |
| MOUSEBUTTON_LEFT        | 1     |
| MOUSEBUTTON_RIGHT       | 2     |
| MOUSEBUTTON_CENTER      | 4     |
| MOUSEBUTTON_DOUBLECLICK | 32    |

### См. также

[Clickb](./clickb.md), [Clickclear](./clickclear.md), [Clickx](./clickx.md), [Clicky](./clicky.md), [Mouseb](./mouseb.md), [Mousex](./mousex.md), [Mousey](./mousey.md),

### История

|            |                       |
|------------|-----------------------|
| 0.9.4d     | Новое в этой версии |
| 1.99.99.58 | Добавлены именованные константы |
