---
title: "Freefile"
sidebar_label: "Freefile"
---

## Freefile (Функция)

### Формат

**freefile**\
**freefile** ( )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

BASIC256 позволяет одновременно открыть несколько файлов. Функция **freefile** возвращает свободный [номер_открытого_файла](./integerexpressions.md), который можно использовать в следующем [Open](./open.md) или [Openb](./open.md). Когда файл закрыт, **freefile** возвращает этот [номер_открытого_файла](./integerexpressions.md) в список свободных номеров и может выдать его снова.

### Пример

    # скопировать один двоичный файл в другой
    k = 0
    source = freefile
    openb source,"file.pdf"
    dest = freefile
    openb dest,"file_copy.pdf"
    reset dest
    while not eof(source)
       writebyte dest, readbyte(source)
       k++
    end while
    close dest
    close source
    print k + " bytes copied."

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|          |                |
|----------|----------------|
| 0.9.9.17 | Новое в этой версии |
