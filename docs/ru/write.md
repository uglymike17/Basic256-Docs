---
title: "Write"
sidebar_label: "Write"
---

## Write (Оператор)

### Формат

**write** [строковое_выражение](./stringexpressions.md)\
**write** ( [строковое_выражение](./stringexpressions.md) )\
**write** [номер_открытого_файла](./integerexpressions.md), [строковое_выражение](./stringexpressions.md)\
**write** ( [номер_открытого_файла](./integerexpressions.md), [строковое_выражение](./stringexpressions.md) )

### Описание

Записывает [строковое_выражение](./stringexpressions.md) в открытый файл в место указателя файла и перемещает указатель сразу за записанное. Ни конец строки, ни пробел не добавляются, так что следующий **write** продолжает ту же строку; чтобы закончить строку, используйте [Writeline](./writeline.md). Если номер файла не указан, используется файл номер ноль (0).

[Open](./open.md) ставит указатель файла в начало файла, так что запись в файл, который уже содержит текст, перезаписывает его с начала. Чтобы дописывать в конец, сначала выполните **seek size** (см. [Seek](./seek.md) и [Size](./size.md)), а чтобы очистить файл — [Reset](./reset.md).

### Пример

    open "scores.txt"
    reset
    write "Ann 18 "
    write "Bob 25"
    seek 0
    print readline
    close

выведет

    Ann 18 Bob 25

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|     |     |
|-----|-----|
|     |     |
