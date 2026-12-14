---
title: "Netwrite"
sidebar_label: "Netwrite"
---

## NetWrite (Оператор)

### Формат

**netwrite** [строковое_выражение](./stringexpressions.md)\
**netwrite** ( [строковое_выражение](./stringexpressions.md) )\
**netwrite** [номер_сетевого_сокета](./integerexpressions.md), [строковое_выражение](./stringexpressions.md)\
**netwrite** ( [номер_сетевого_сокета](./integerexpressions.md), [строковое_выражение](./stringexpressions.md) )

### Описание

Отправляет строку в указанное открытое сетевое подключение. Если [номер_сетевого_сокета](./integerexpressions.md) не указан, используется сокет номер ноль (0).

### Пример

См. пример использования на странице [NetConnect](./netconnect.md).

### См. также

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### История

|          |                |
|----------|----------------|
| 0.9.6.31 | Новое в этой версии |
