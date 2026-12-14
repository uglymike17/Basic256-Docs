---
title: "Opensavefiledialog"
sidebar_label: "Opensavefiledialog"
---

## OpenFileDialog (Функция) и SaveFileDialog (Функция)

### Формат

**openfiledialog** ( [подсказка](./stringexpressions.md), [путь](./stringexpressions.md), [фильтр](./stringexpressions.md) )\
**savefiledialog** ( [подсказка](./stringexpressions.md), [путь](./stringexpressions.md), [фильтр](./stringexpressions.md) )\
возвращает [имя_файла](./stringexpressions.md) или “”, если файл не выбран.

### Описание

Показывает системное диалоговое окно, в котором пользователь может выбрать существующий файл (открытие/сохранение) или новое имя файла (сохранение). У функции три параметра: 1) текст подсказки, показываемый в верхней части окна диалога, 2) путь или имя файла, на котором открывается диалог, и 3) строка с фильтрами для определённых типов файлов.

Если путь — пустая строка ’’, открывается текущая папка. Фильтры задаются в формате “имя (\*.ext \*.ext…)”; если нужно несколько фильтров, их разделяют двумя точками с запятой.

#### - Пример

    f = openfiledialog("",".","Images (*.png *.xpm *.jpg);;Text files (*.txt);;XML files (*.xml)")
    print f

### Разрешения

Путь, возвращённый любой из этих функций, выбран пользователем, и его можно затем открыть без дополнительного вопроса, даже если он находится вне собственной папки программы. Это аккуратный способ для программы работать с файлом в другом месте компьютера. См. [Разрешения для файлов и папок](./filepermissions.md).

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Новое в версии

2.0.0.6
