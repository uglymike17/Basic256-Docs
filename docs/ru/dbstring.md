---
title: "Dbstring"
sidebar_label: "Dbstring"
---

## DBString (Функция)

### Формат

**dbstring** ( [числовое_выражение](./numericexpressions.md) )\
**dbstring** ( [номер_базы_данных](./integerexpressions.md) , [числовое_выражение](./numericexpressions.md) )\
**dbstring** ( [номер_базы_данных](./integerexpressions.md) , [номер_набора_записей](./integerexpressions.md) , [числовое_выражение](./numericexpressions.md) )\
**dbstring** ( [строковое_выражение](./stringexpressions.md) )\
**dbstring** ( [номер_базы_данных](./integerexpressions.md) , [строковое_выражение](./stringexpressions.md) )\
**dbstring** ( [номер_базы_данных](./integerexpressions.md) , [номер_набора_записей](./integerexpressions.md) , [строковое_выражение](./stringexpressions.md) )\
возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Возвращает строку из столбца с указанным номером или именем в текущей строке открытого набора записей. Если поле содержит NULL, возвращается пустая строка “”. Проверить на NULL можно функцией [DBNull](./dbnull.md).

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
| 0.9.9.22 | Добавлено имя столбца или псевдоним |
