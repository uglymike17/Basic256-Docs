---
title: "Writeline"
sidebar_label: "Writeline"
---

## Writeline (Оператор)

### Формат

**writeline** [строковое_выражение](./stringexpressions.md)\
**writeline** ( [строковое_выражение](./stringexpressions.md) )\
**writeline** [номер_открытого_файла](./integerexpressions.md), [строковое_выражение](./stringexpressions.md)\
**writeline** ( [номер_открытого_файла](./integerexpressions.md), [строковое_выражение](./stringexpressions.md) )

### Описание

Записывает [строковое_выражение](./stringexpressions.md) и конец строки в открытый файл в место указателя файла и перемещает указатель сразу за записанное. Если номер файла не указан, используется файл номер ноль (0).

[Open](./open.md) ставит указатель файла в начало файла, так что запись в файл, который уже содержит текст, перезаписывает его с начала. Чтобы добавить строки после уже имеющегося текста, сначала переместите указатель в конец командой **seek size** (см. [Seek](./seek.md) и [Size](./size.md)). Чтобы выбросить старый текст и начать заново, используйте [Reset](./reset.md).

В файле, открытом через [Open](./open.md), конец строки — тот, что принят в операционной системе: в Windows это два символа, возврат каретки и перевод строки, в остальных системах — один перевод строки.

### Пример

    open "list.txt"
    reset
    writeline "apples"
    writeline "bread"
    close

    open "list.txt"
    # без этого seek writeline записал бы поверх "apples"
    seek size
    writeline "cheese"
    seek 0
    while not eof
       print rtrim(readline)
    end while
    close

выведет

    apples
    bread
    cheese

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|       |                |
|-------|----------------|
| 0.9.4 | Новое в этой версии |
