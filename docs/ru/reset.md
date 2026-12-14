---
title: "Reset"
sidebar_label: "Reset"
---

## Reset (Оператор)

### Формат

**reset**\
**reset()**\
**reset**([номер_открытого_файла](./integerexpressions.md))

### Описание

Очищает открытый файл. Все данные, хранящиеся в файле, теряются. Если номер файла не указан, используется файл номер ноль (0).

Для последовательных портов оператор reset не реализован.

### Разрешения

Reset не проверяется. Он опустошает файл, который уже открыл [Open](./open.md), а разрешение для этого файла было получено при его открытии. См. [Разрешения для файлов и папок](./filepermissions.md).

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|         |                   |
|---------|-------------------|
| 1.1.4.0 | Добавлен последовательный порт |
