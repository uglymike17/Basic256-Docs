---
title: "Netdata"
sidebar_label: "Netdata"
---

## NetData (Функция)

### Формат

**netdata**\
**netdata** ( )\
**netdata** ( [номер_сетевого_сокета](./integerexpressions.md) )

возвращает [логическое_выражение](./booleanexpressions.md)

### Описание

Возвращает истину, если есть данные, ожидающие чтения функцией [NetRead](./netread.md), иначе возвращает ложь. Если [номер_сетевого_сокета](./integerexpressions.md) не указан, используется сокет номер ноль (0).

### Пример

См. пример использования на странице [NetConnect](./netconnect.md).

### См. также

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### История

|          |                |
|----------|----------------|
| 0.9.6.31 | Новое в этой версии |
