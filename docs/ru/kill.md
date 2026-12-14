---
title: "Kill"
sidebar_label: "Kill"
---

## Kill (Оператор)

### Формат

**kill** [имя_файла](./stringexpressions.md)\
**kill** ( [имя_файла](./stringexpressions.md) )\

### Описание

Удаляет из системы файл [имя_файла](./stringexpressions.md).

### Разрешения

Удаляемый файл проверяется. Файл в собственной папке программы или ниже удаляется без вопросов; для файла в другом месте компьютера у пользователя запрашивается разрешение, и при отказе оператор завершается ошибкой `ERROR_PERMISSION`. См. [Разрешения для файлов и папок](./filepermissions.md).

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)
