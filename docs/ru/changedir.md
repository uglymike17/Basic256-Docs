---
title: "Changedir"
sidebar_label: "Changedir"
---

## Changedir (Оператор)

### Формат

**changedir** [строковое_выражение](./stringexpressions.md)\
**changedir** ( [строковое_выражение](./stringexpressions.md) )

### Описание

Делает текущим рабочим каталогом путь, указанный в [выражении](./expressions.md). Во всех системах (включая Windows) папки в полном пути разделяются прямой косой чертой (/).

### Разрешения

Сам changedir не проверяется, и он **не** расширяет то, чем программе разрешено пользоваться. Папка, в которой программе разрешено читать и писать, задаётся при запуске программы и не следует за рабочим каталогом. После `changedir` за пределы собственной папки программы простое имя файла будет искаться в новом рабочем каталоге, и при обращении к нему у пользователя будет запрошено разрешение, как для любого другого файла вне папки программы. См. [Разрешения для файлов и папок](./filepermissions.md).

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|        |                |
|--------|----------------|
| 0.9.6r | Новое в этой версии |
