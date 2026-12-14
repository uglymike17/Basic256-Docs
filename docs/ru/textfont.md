---
title: "TextFont"
sidebar_label: "TextFont"
---

## TextFont (Оператор)

### Формат

**textfont** [имя_шрифта](./stringexpressions.md)\
**textfont** [имя_шрифта](./stringexpressions.md), [размер_шрифта_в_пунктах](./floatexpressions.md)\
**textfont** [имя_шрифта](./stringexpressions.md), [размер_шрифта_в_пунктах](./floatexpressions.md), [насыщенность_шрифта](./floatexpressions.md)\
**textfont** [имя_шрифта](./stringexpressions.md), [размер_шрифта_в_пунктах](./floatexpressions.md), [насыщенность_шрифта](./floatexpressions.md), [курсив](./booleanexpressions.md)

Любую из форм выше можно также записать с аргументами в скобках.

### Описание

Задаёт шрифт, которым [Print](./print.md) пишет в окне вывода текста. Аргументы те же, что у графического оператора [Font](./font.md).

Размер задаётся в пунктах (1/72"). Насыщенность — от 1 до 100: светлый около 25, обычный 50 и полужирный 75. Четвёртый аргумент равен true для курсива. Опущенные аргументы сохраняют обычные значения.

**textfont ""** — пустое имя — возвращает шрифт, выбранный в настройках, с которым окно и начинает работу.

[Cls](./cls.md) сохраняет шрифт, а при запуске программы шрифт возвращается к шрифту из настроек.

:::warning
**textfont "monospace" не работает в Windows.** Обобщённые имена семейств там не распознаются, и вместо них выдаётся *пропорциональный* шрифт, так что `iiii` и `MMMM` получаются разной ширины и ничего не выравнивается. Запрашивайте настоящее семейство по имени: **"Courier New"** есть в Windows и macOS, а в Linux сопоставляется моноширинному шрифту.
:::

:::note
В обычном текстовом окне столбец — это один *символ*, так что для выравнивания столбцов или рисования рамки с помощью [Locate](./locate.md) нужен моноширинный шрифт. [TextScreen](./textscreen.md) снимает эту проблему полностью — на фиксированном экране символы раскладываются по сетке, какой бы шрифт ни был выбран, и **textfont** тогда задаёт только семейство, насыщенность и наклон, а размер игнорируется, потому что подходит только один размер.
:::

### Пример

    textfont "Courier New", 12
    print "fixed width, so these line up:"
    print "iiii MMMM"
    print "MMMM iiii"
    print

    textfont "Times New Roman", 16, 75
    print "bold serif at 16 point"

    textfont "Courier New", 12, 50, true
    print "italic again"

    textfont ""
    print "and back to the font set in Preferences"

### См. также

[Cls](./cls.md), [Font](./font.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### История

|         |                |
|---------|----------------|
| 2.3     | Новое в этой версии |
