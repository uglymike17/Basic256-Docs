---
title: "Ostype"
sidebar_label: "Ostype"
---

## Ostype (Функция)

### Формат

**ostype**\
**ostype** ( )\
возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает число, обозначающее операционную систему (программную среду), для которой скомпилирован этот исполняемый файл BASIC256.

| Возвращаемые значения |       |
|------------------|-------|
| Константа        | Значение |
| OSTYPE_WINDOWS   | 0     |
| OSTYPE_LINUX     | 1     |
| OSTYPE_MACINTOSH | 2     |
| OSTYPE_ANDROID   | 3     |

### Пример

    print "You are using a ";
    if ostype() = 0 then
       print "windows";
    else
       print "non-windows";
    end if
    print " machine."

выведет что-то вроде

    You are using a non-windows machine.

### См. также

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### История

|            |                       |
|------------|-----------------------|
| 0.9.6.58   | Новое в этой версии |
| 1.0.1.0    | Добавлен Android |
| 1.99.99.58 | Добавлены именованные константы |
