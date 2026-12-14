---
title: "Readbyte"
sidebar_label: "Readbyte"
---

## ReadByte (Функция)

### Формат

**readbyte**\
**readbyte** ( )\
**readbyte** ( [номер_открытого_файла](./integerexpressions.md) )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Читает из открытого файла и возвращает следующий байт (8 бит) как число 0–255. Если номер файла не указан, используется файл номер ноль (0).\
Файл следует открывать оператором [Openb](./open.md), чтобы не происходило преобразования символов ASCII CR/LF.\
При чтении последовательного порта, открытого через [OpenSerial](./openserial.md), преобразования не происходит. Кроме того, если в буфере приёма не было данных, возвращается -1.

### Пример

    cls
    f$ = "binary.dat"

    print "new file"
    openb f$
    reset
    for t = 1 to 20
       n = r()
       print n+" ";
       writebyte n
    next t
    print
    close

    print "open and read"
    openb f$
    while not eof
       print readbyte()+" ";
    end while
    print

    print "position to 10 and read"
    seek 10
    while not eof
       print readbyte()+" ";
    end while
    print

    close

    end

    function r()
       r = int(rand*256)
    end function

выведет что-то вроде

    new file
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165 
    open and read
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165 
    position to 10 and read
    1 62 113 130 202 52 185 51 37 165 

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|         |                   |
|---------|-------------------|
| 1.1.4.0 | Добавлен последовательный порт |
