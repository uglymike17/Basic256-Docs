---
title: "Eof"
sidebar_label: "Eof"
---

## Eof (Функция)

### Формат

eof\
eof()\
eof([номер_открытого_файла](./integerexpressions.md))

возвращает [логическое_выражение](./booleanexpressions.md)

### Описание

Возвращает логический признак (истина/ложь), сообщающий, дочитан ли файл до конца (EOF, End Of File). Если номер файла не указан, используется файл номер ноль (0).

Если номер открытого файла относится к последовательному порту (открытому через [OpenSerial](./openserial.md)), EOF возвращает истину, когда есть ожидающие приёма данные. EOF означает, что данные закончились, но у такого источника новые данные могут прийти в любой момент. В этом отличие от файла.

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|         |                         |
|---------|-------------------------|
| 0.9.4   | Новое в этой версии |
| 1.1.4.0 | Добавлена работа с последовательным портом |
