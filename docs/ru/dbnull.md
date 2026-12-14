---
title: "Dbnull"
sidebar_label: "Dbnull"
---

## DBNull (Функция)

### Формат

**dbnull** ( [числовое_выражение](./numericexpressions.md) )\
**dbnull** ( [номер_базы_данных](./integerexpressions.md) , [числовое_выражение](./numericexpressions.md) )\
**dbnull** ( [номер_базы_данных](./integerexpressions.md) , [номер_набора_записей](./integerexpressions.md) , [числовое_выражение](./numericexpressions.md) )\
**dbnull** ( [строковое_выражение](./stringexpressions.md) )\
**dbnull** ( [номер_базы_данных](./integerexpressions.md) , [строковое_выражение](./stringexpressions.md) )\
**dbnull** ( [номер_базы_данных](./integerexpressions.md) , [номер_набора_записей](./integerexpressions.md) , [строковое_выражение](./stringexpressions.md) )\
возвращает [логическое_выражение](./booleanexpressions.md)

### Описание

Возвращает [true](./booleanexpressions.md), если в столбце с указанным номером или именем в текущей строке открытого набора записей находится значение NULL. Если поле содержит значение, возвращается [false](./booleanexpressions.md).

### Пример

См. пример использования на странице [DBOpen](./dbopen.md).

### См. также

*(См. [содержание](./start.md).)*

### Внешние ссылки

Больше сведений о базах данных вообще и об SQLite в частности можно найти на [домашней странице SQLite](http://sqlite.org) и в статье [SQL в Википедии](http://en.wikipedia.org/wiki/SQL).

### История

|          |                |
|----------|----------------|
| 0.9.9.23 | Новое в этой версии |
