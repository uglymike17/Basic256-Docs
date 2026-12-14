---
title: "Maximize"
sidebar_label: "Maximize"
---

## Maximize (Оператор)

### Формат

**maximize** ( [логическое_выражение](./booleanexpressions.md) )\
**maximize** [логическое_выражение](./booleanexpressions.md)

### Описание

Разворачивает или восстанавливает главное окно BASIC-256 — то, в котором находятся окно редактора, окно ввода-вывода текста и окно вывода графики, — изнутри программы.

**maximize 1** делает в точности то же, что кнопка «Развернуть» самого окна, а **maximize 0** — то же, что кнопка «Восстановить»: возвращает окну размер и положение, которые были до разворачивания.

Окна внутри делят дополнительное место так же, как при разворачивании вручную: окно редактора занимает не больше двух третей ширины, а окна вывода графики и текста делят остальное.

Поскольку это обычное состояние окна, а не отдельная настройка, при закрытии BASIC-256 оно запоминается вместе с остальной геометрией окна — так же, как когда вы нажимаете эти кнопки сами. Поэтому программа, развернувшая окно, оставляет его развёрнутым и при следующем запуске BASIC-256. Если это нежелательно, добавьте в конце программы **maximize 0**.

В отличие от [EditVisible](./editvisible.md), [GraphVisible](./graphvisible.md) и [OutputVisible](./outputvisible.md), которые показывают и скрывают панели внутри главного окна, **maximize** меняет само главное окно. Их можно сочетать: скрыть ненужные панели, а затем развернуть то, что осталось.

Два случая, когда оператор ничего не делает:

- Программа, запущенная с [параметром командной строки](./commandline.md) **-f** (**--full**), растягивается на весь доступный экран, ни разу не будучи развёрнутой, поэтому **maximize 0** там нечего восстанавливать. **maximize 1** по-прежнему работает.
- У программы, запущенной с **-s** (**--silent**), вообще нет окна на экране, так что ни одному из значений не на что действовать.

### Пример

    print "filling the screen"
    editvisible 0
    maximize 1
    pause 2

    print "and back the way it was found"
    maximize 0
    editvisible 1

### См. также

[Параметры командной строки](./commandline.md), [EditVisible](./editvisible.md), [Graphsize](./graphsize.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md), [MainToolbarVisible](./maintoolbarvisible.md), [Ostype](./ostype.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [System](./system.md), [Version](./version.md)

### Новое в версии

2.1.0.0
