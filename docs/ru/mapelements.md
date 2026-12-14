---
title: "Элементы map"
sidebar_label: "Элементы map"
---

## Элементы map

### Формат

**map** \[ [ключ](./stringexpressions.md) \]

### Описание

После того как переменная объявлена как map оператором [Map](./map.md), можно записывать в map и читать из него значения с помощью квадратных скобок с ключом внутри.

Ключи должны быть строковыми значениями или выражениями. Если в качестве ключа используется целое или дробное число, оно преобразуется в строку. Ключи различают регистр: "Ann" и "ann" — два разных ключа.

Чтение ключа, которого нет в map, — это ошибка 126 "Map key has not been assigned a value", так же как чтение переменной, которой ничего не присваивали (как о ней сообщается, зависит от настройки «Обработка неприсвоенных переменных при выполнении»). Чтобы спросить, есть ли ключ, используйте **in**: *ключ* **in** *map* — истина, если в map есть такой ключ, и ложь, если нет, и программа при этом никогда не останавливается. [Assigned](./assigned.md) даёт тот же ответ.

### Пример

    map ages
    ages["Ann"] = 12
    ages["Cy"] = 9
    if "Bob" in ages then
        print "Bob is " + ages["Bob"]
    else
        print "Bob is not in the map"
    end if
    print "Ann" in ages

выводит

    Bob is not in the map
    1

До BASIC256 2.3.2 **in** и **assigned** тоже вызывали ошибку 126 для отсутствующего ключа.

### См. также

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)
