---
title: "Dir"
sidebar_label: "Dir"
---

## Dir (Функция)

### Формат

**dir** ( )\
**dir** ( *имя_папки* )

возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Открывает *папку*, чтобы получить имена содержащихся в ней файлов и папок.

### Пример

    f$ = dir("c:\")
    while f$ <> ""
       print f$
       f$ = dir()
    end while

выведет что-то вроде

    $Recycle.Bin
    autoexec.bat
    Backup
    Boot
    bootmgr
    Documents and Settings
    IO.SYS
    MSDOS.SYS
    MSOCache
    pagefile.sys
    Program Files
    ProgramData
    System Volume Information
    temp
    Users
    Windows

### См. также

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### История

|          |                |
|----------|----------------|
| 0.9.6.55 | Новое в этой версии |
