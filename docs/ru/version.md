---
title: "Version"
sidebar_label: "Version"
---

## Version (Функция)

### Формат

**version**\
**version** ( )\
возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает целое число, обозначающее номер версии запущенной среды BASIC-256.

Число кодирует версию из четырёх частей как `major * 1000000 + minor * 10000 + patch * 100 + sub`, так что BASIC-256 2.1.0.0 возвращает 2010000.

### Пример

    print "You are using version " + version()

выведет что-то вроде

    You are using version 2010000

### См. также

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### История

|          |                |
|----------|----------------|
| 0.9.9.32 | Новое в этой версии |
