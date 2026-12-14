---
title: "Dbcloseset"
sidebar_label: "Dbcloseset"
---

## DBCloseSet (Оператор)

### Формат

**dbcloseset**\
**dbcloseset** ( )\
**dbcloseset** [номер_базы_данных](./integerexpressions.md)\
**dbcloseset** ( [номер_базы_данных](./integerexpressions.md) )\
**dbcloseset** [номер_базы_данных](./integerexpressions.md) , [номер_набора_записей](./integerexpressions.md)\
**dbcloseset** ( [номер_базы_данных](./integerexpressions.md), [номер_набора_записей](./integerexpressions.md) )

### Описание

Закрывает набор записей, открытый оператором [DBOpenSet](./dbopenset.md).

### Пример

См. пример использования на странице [DBOpen](./dbopen.md).

### См. также

*(См. [содержание](./start.md).)*

### Внешние ссылки

Больше сведений о базах данных вообще и об SQLite в частности можно найти на [домашней странице SQLite](http://sqlite.org) и в статье [SQL в Википедии](http://en.wikipedia.org/wiki/SQL).

### История

|          |                                              |
|----------|----------------------------------------------|
| 0.9.6y   | Новое в этой версии |
| 0.9.9.19 | Добавлена возможность иметь 8 подключений к базам данных |
