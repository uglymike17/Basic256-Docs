---
title: "Open"
sidebar_label: "Open"
---

## Open и Openb (Оператор)

### Формат

**open** [имя_файла](./stringexpressions.md)\
**open**([имя_файла](./stringexpressions.md))\
**open** [номер_открытого_файла](./integerexpressions.md), [имя_файла](./stringexpressions.md)\
**open**([номер_открытого_файла](./integerexpressions.md), [имя_файла](./stringexpressions.md))\
**openb** [имя_файла](./stringexpressions.md)\
**openb**([имя_файла](./stringexpressions.md))\
**openb** [номер_открытого_файла](./integerexpressions.md), [имя_файла](./stringexpressions.md)\
**openb**([номер_открытого_файла](./integerexpressions.md), [имя_файла](./stringexpressions.md))

### Описание

Открывает файл для чтения и записи. [имя_файла](./stringexpressions.md) задаётся строкой и может быть абсолютным или относительным путём. Если номер файла не указан, используется файл номер ноль (0).\
Openb открывает файл в «безопасном для двоичных данных» режиме. Такое открытие рекомендуется для файлов, ввод-вывод которых выполняется операторами [Readbyte](./readbyte.md) и [Writebyte](./writebyte.md).

### Примечание

В BASIC256 одновременно может быть открыто до 8 файлов. Файлы нумеруются от 0 до 7. Если открыть файл под номером, под которым уже открыт другой файл, открытый файл закроется.

### Разрешения

Открываемый файл проверяется. Файл в собственной папке программы или ниже открывается без вопросов; для файла в другом месте компьютера у пользователя запрашивается разрешение, и при отказе оператор завершается ошибкой `ERROR_PERMISSION`. Решение принимается здесь и только один раз — операторы, которые затем читают из открытого файла или пишут в него, повторно не проверяются. Путь, полученный из [OpenFileDialog или SaveFileDialog](./opensavefiledialog.md), выбран пользователем и открывается без дополнительного вопроса. См. [Разрешения для файлов и папок](./filepermissions.md).

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|       |                                      |
|-------|--------------------------------------|
| 0.9.? | добавлен openb для открытия двоичных файлов |
