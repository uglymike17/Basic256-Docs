---
title: "Size"
sidebar_label: "Size"
---

## Size (Функция)

### Формат

**size**\
**size ( )**\
**size** ( [номер_открытого_файла](./integerexpressions.md) )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает длину открытого файла в байтах. Если номер файла не указан, используется файл номер ноль (0).

Для последовательного порта size возвращает число байтов, которые получены, но ещё не прочитаны. Это можно использовать, чтобы задать размер массива для принимаемых данных или чтобы убедиться, что получено нужное число байтов.

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|         |                   |
|---------|-------------------|
| 0.9.4   | Новое в этой версии |
| 1.1.4.0 | Добавлен последовательный порт |
