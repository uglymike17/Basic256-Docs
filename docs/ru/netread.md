---
title: "Netread"
sidebar_label: "Netread"
---

## NetRead (Функция)

### Формат

**netread**\
**netread** ( )\
**netread** ( [номер_сетевого_сокета](./integerexpressions.md) )

возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Читает данные из указанного сетевого подключения и возвращает их строкой. Функция ждёт, пока данные не будут получены. Если [номер_сетевого_сокета](./integerexpressions.md) не указан, используется сокет номер ноль (0).

### Пример

См. пример использования на странице [NetConnect](./netconnect.md).

### См. также

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### История

|          |                |
|----------|----------------|
| 0.9.6.31 | Новое в этой версии |
