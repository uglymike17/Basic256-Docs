---
title: "Seek"
sidebar_label: "Seek"
---

## Seek (Оператор)

### Формат

**seek** *позиция*\
**seek** ( *позиция* )\
**seek** [номер_открытого_файла](./integerexpressions.md), *позиция*\
**seek** ( [номер_открытого_файла](./integerexpressions.md), *позиция* )

### Описание

Перемещает позицию чтения/записи в открытом файле в заданное место (смещение в байтах от начала файла). Если номер файла не указан, используется файл номер ноль (0).

Для последовательных портов оператор seek не реализован.

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|         |                   |
|---------|-------------------|
| 0.9.4   | Новое в этой версии |
| 1.1.4.0 | Добавлен последовательный порт |
