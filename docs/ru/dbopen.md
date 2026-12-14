---
title: "DBOpen"
sidebar_label: "DBOpen"
---

## DBOpen (Оператор)

### Формат

**dbopen** [имя_файла](./stringexpressions.md)\
**dbopen** ( [имя_файла](./stringexpressions.md) )\
**dbopen** [номер_базы_данных](./integerexpressions.md) , [имя_файла](./stringexpressions.md)\
**dbopen** ( [номер_базы_данных](./integerexpressions.md) , [имя_файла](./stringexpressions.md) )

### Описание

Открывает файл базы данных SQLite. Если файла нет, он создаётся. Программа может одновременно иметь до восьми подключений к базам данных. Если номер базы данных не указан, используется подключение 0.

### Пример

    #база foo - создать базу данных, заполнить таблицу, открыть набор записей и прочитать данные из таблицы.

    # создать новый файл базы данных или открыть существующий
    dbopen "dbtest.sqlite3"

    # удалить старую таблицу foo - перехватить ошибку, если база новая
    onerror errortrap
    dbexecute "drop table foo;"
    offerror
    # создать и заполнить
    dbexecute "create table foo (id integer, words text, value decimal);"
    dbexecute "insert into foo values (1,'one',3.14);"
    dbexecute "insert into foo values (2,'two',6.28);"
    dbexecute "insert into foo values (3,'three',9.43);"

    # открыть набор записей и пройти по строкам данных
    dbopenset "select * from foo order by words;"
    while dbrow()
        print dbint(0) + dbstring(1) + dbfloat(2)
    end while
    dbcloseset

    # всё завершить
    dbclose
    end

    errortrap:
    # принять ошибку - ничего не выводить - вернуться к следующему оператору
    return

выведет

    1one3.14
    3three9.43
    2two6.28

### Разрешения

Файл базы данных проверяется. База данных в собственной папке программы или ниже открывается без вопросов; для базы в другом месте компьютера у пользователя запрашивается разрешение, и при отказе оператор завершается ошибкой `ERROR_PERMISSION`.

Открытая база данных не даёт программе свободного доступа к диску через неё: файл, указанный в операторе `ATTACH DATABASE` или `VACUUM INTO`, переданном [DbExecute](./dbexecute.md), проверяется точно так же. См. [Разрешения для файлов и папок](./filepermissions.md).

### См. также

*(См. [содержание](./start.md).)*

### Внешние ссылки

Больше сведений о базах данных вообще и об SQLite в частности можно найти на [домашней странице SQLite](http://sqlite.org) и в статье [SQL в Википедии](http://en.wikipedia.org/wiki/SQL).

### История

|          |                                              |
|----------|----------------------------------------------|
| 0.9.6y   | Новое в этой версии |
| 0.9.9.19 | Добавлена возможность иметь 8 подключений к базам данных |
