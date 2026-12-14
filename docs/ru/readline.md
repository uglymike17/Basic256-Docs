---
title: "Readline"
sidebar_label: "Readline"
---

## Readline (Функция)

### Формат

**readline**\
**readline** ( )\
**readline** ( [номер_открытого_файла](./integerexpressions.md) )

возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Читает из открытого файла и возвращает следующую строку **вместе с завершающим её концом строки**. В конце файла возвращается пустая строка; чтобы узнать, когда всё прочитано, используйте [Eof](./eof.md). Если номер файла не указан, используется файл номер ноль (0).

В файле, открытом через [Open](./open.md), конец строки возвращается как один символ перевода строки chr(10), какие бы концы строк ни использовались в файле. Файл, открытый через [Openb](./open.md), возвращает конец строки точно так, как он хранится, так что строка из файла Windows оканчивается на chr(13) + chr(10). У последней строки файла нет конца строки, если файл им не заканчивается.

Если напечатать строку как есть, после неё появится пустая строка. Чтобы получить только текст, удалите конец строки функцией [Rtrim](./rtrim.md), которая заодно удалит пробелы в конце строки, или функцией [Replace](./replace.md).

### Пример

    open "lines.txt"
    reset
    writeline "one"
    write "two"
    seek 0
    a = readline
    b = readline
    print length(a) + " " + asc(right(a, 1)) + " " + length(b)
    print "[" + rtrim(a) + "]"
    close

выведет

    4 10 3
    [one]

Первая строка — это "one" и её конец строки, четыре символа; у второй конца строки нет, потому что файл им не заканчивается.

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|     |     |
|-----|-----|
|     |     |
