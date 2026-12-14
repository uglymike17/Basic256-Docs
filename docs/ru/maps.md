---
title: "Map (словари)"
sidebar_label: "Map (словари)"
---

## Map (словари)

Map, известные в Python как словари, создаются оператором [Map](./map.md). В них можно хранить числа или строки. К отдельному элементу map обращаются с помощью квадратных скобок со строковым ключом, связанным с этим элементом.

Можно использовать операцию [длины массива](./arraylength.md) \[?\] или функцию [Length](./length.md).

Внутри map хранятся в алфавитном порядке. По map легко пройти в цикле оператором [For Next](./fornext.md).

    map grades

    grades['bob'] = 90
    grades['mary'] = 96
    grades['jimmy'] = 76

    total = 0
    foreach name in grades
        ? name, grades[name]
        total = total + grades[name]
    next name

    ? "the class average is", total/length(grades)

выводит

    bob           90
    jimmy         76
    mary          96
    the class average is        87.3333333333

### История

|         |                |
|---------|----------------|
| 2.0.0.0 | Новое в этой версии |
