---
title: "Regexminimal"
sidebar_label: "Regexminimal"
---

## RegexMinimal (Оператор)

### Формат

**regexminimal** ( [логическое_выражение](./booleanexpressions.md) )\
**regexminimal** [логическое_выражение](./booleanexpressions.md)

### Описание

Библиотека регулярных выражений, на которой основан BASIC256 (QRegExp), не поддерживает знак ‘?’ для указания, жадное повторение или ленивое, но это свойство можно задать для каждого использования RegExp. Оператор **regexminimal** задаёт поведение всех операторов, использующих регулярные выражения, до завершения программы. Значение по умолчанию — *false*, то есть «жадный» режим.

### Пример

    a$ = "abcdefgabcdefgabcdefg"

    regexminimal false
    print midx(a$,"e.*g")

    regexminimal true
    print midx(a$,"e.*g")

выводит

    efgabcdefgabcdefg
    efg

### См. также

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### История

|         |                |
|---------|----------------|
| 1.1.2.7 | Новое в этой версии |
