---
title: "Writebyte"
sidebar_label: "Writebyte"
---

## Writebyte (Оператор)

### Формат

**writebyte** *байт*\
**writebyte** ( *байт* )\
**writebyte** [номер_открытого_файла](./integerexpressions.md), *байт*\
**writebyte** ( [номер_открытого_файла](./integerexpressions.md), *байт* )

### Описание

Записывает байт (8-битное число) в конец открытого файла. Если номер файла не указан, используется файл номер ноль (0).\
Файл следует открывать оператором [Openb](./open.md), чтобы не происходило преобразование ASCII CR/LF.

### Пример

См. пример использования на странице [readbyte](./readbyte.md).

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|     |     |
|-----|-----|
|     |     |
