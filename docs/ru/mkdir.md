---
title: "Mkdir"
sidebar_label: "Mkdir"
---

## MkDir (Оператор)

### Формат

**mkdir** [строковое_выражение](./stringexpressions.md)\
**mkdir** ( [строковое_выражение](./stringexpressions.md) )

### Описание

Создаёт каталог (папку) в текущем рабочем каталоге. Если каталог уже существует, ошибка не выводится.

### Разрешения

Создаваемая папка проверяется. Папка внутри собственной папки программы создаётся без вопросов; для папки в другом месте компьютера у пользователя запрашивается разрешение, и при отказе оператор завершается ошибкой `ERROR_PERMISSION`. См. [Разрешения для файлов и папок](./filepermissions.md).

Парного оператора `rmdir` для удаления папки нет; используйте [System](./system.md).

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|          |                |
|----------|----------------|
| 2.0.0.12 | Новое в этой версии |
