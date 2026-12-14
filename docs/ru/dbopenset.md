---
title: "Dbopenset"
sidebar_label: "Dbopenset"
---

## DBOpenset (Оператор)

### Формат

**dbopenset** [оператор_sql](./stringexpressions.md)\
**dbopenset** ( [оператор_sql](./stringexpressions.md) )\
**dbopenset** [номер_базы_данных](./integerexpressions.md) , [оператор_sql](./stringexpressions.md)\
**dbopenset** ( [номер_базы_данных](./integerexpressions.md) , [оператор_sql](./stringexpressions.md) )\
**dbopenset** [номер_базы_данных](./integerexpressions.md) , [номер_набора_записей](./integerexpressions.md) , [оператор_sql](./stringexpressions.md)\
**dbopenset** ( [номер_базы_данных](./integerexpressions.md) , [номер_набора_записей](./integerexpressions.md) , [оператор_sql](./stringexpressions.md) )\

### Описание

Выполняет оператор SQL и создаёт набор записей, по которому программа может пройти в цикле и использовать результаты.

### Пример

См. пример использования на странице [DBOpen](./dbopen.md).

### Разрешения

Оператор проверяется точно так же, как в [DbExecute](./dbexecute.md): `ATTACH DATABASE` и `VACUUM INTO` называют файл, и на этот файл распространяются те же разрешения, что и на любой другой. См. [Разрешения для файлов и папок](./filepermissions.md).

### См. также

*(См. [содержание](./start.md).)*

### Внешние ссылки

Больше сведений о базах данных вообще и об SQLite в частности можно найти на [домашней странице SQLite](http://sqlite.org) и в статье [SQL в Википедии](http://en.wikipedia.org/wiki/SQL).

### История

|          |                                              |
|----------|----------------------------------------------|
| 0.9.6y   | Новое в этой версии |
| 0.9.9.19 | Добавлена возможность иметь 8 подключений к базам данных |
