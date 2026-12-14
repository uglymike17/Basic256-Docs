---
title: "Printeron"
sidebar_label: "Printeron"
---

## PrinterOn (Оператор)

### Формат

**printeron**\
**printer on**

### Описание

Включает печать. Когда печать включена, графические команды [Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [Color](./color.md), [Imgload](./imgload.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md) и [Text](./text.md) рисуют на странице принтера, а не в области графики на экране. [Graphheight](./graphheight.md), [Graphwidth](./graphwidth.md), [TextHeight](./textheight.md) и [TextWidth](./textwidth.md) тоже сообщают сведения о графической странице принтера.

Когда страницы для печати подготовлены, оператор [printeroff](./printeroff.md) отправляет документ на выбранный принтер или в PDF-файл. Устройство и его параметры можно настроить в меню Правка > Настройки, на вкладке «Печать».

### Пример

    printer on
    font "Arial", 20, 50
    for l = 0 to 10
       text 0,l*textheight(), "line " + l
    next l
    printer off

### См. также

[Printercancel](./printercancel.md), [Printeroff](./printeroff.md), [Printeron](./printeron.md), [Printerpage](./printerpage.md)

### История

|          |                |
|----------|----------------|
| 0.9.9.70 | Новое в этой версии |
