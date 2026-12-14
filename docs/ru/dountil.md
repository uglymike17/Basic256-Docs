---
title: "Dountil"
sidebar_label: "Dountil"
---

## Do / Until

### Формат

**do**\
[оператор(ы)](./programsyntax.md)\
**until** *логическое_выражение*

### Описание

Выполняет [оператор(ы)](./programsyntax.md) внутри цикла do, пока *логическое_выражение* ложно. Do / Until выполняет операторы один или более раз. Проверка делается после каждого выполнения кода в цикле.

### См. также

[For / Next](./fornext.md), [While / End While](./while.md)

### Пример

    t = 1
    do
      print t
      t = t + 1
    until t > 5

выведет

    1
    2
    3
    4
    5

### Новое в версии

0.9.4g
