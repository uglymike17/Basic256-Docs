---
title: "Freenet"
sidebar_label: "Freenet"
---

## FreeNet (Функция)

### Формат

**freenet**\
**freenet** ( )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

BASIC256 позволяет одновременно открыть несколько сетевых подключений. Функция **freenet** возвращает свободный [номер_сетевого_сокета](./integerexpressions.md), который можно использовать в следующем операторе [NetConnect](./netconnect.md). Когда подключение закрыто, **freenet** возвращает этот [номер_сетевого_сокета](./integerexpressions.md) в список свободных номеров и может выдать его снова.

### См. также

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### История

0.9.9.17 - Новое\
