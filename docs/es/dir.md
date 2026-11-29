---
title: "Dir"
sidebar_label: "Dir"
---

## Dir (Función)

### Formato

**dir** ( )\
**dir** ( *nombre_de_carpeta* )

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Abre una *carpeta* para obtener los nombres de los archivos o carpetas que contiene.

### Ejemplo

    f$ = dir("c:\")
    while f$ <> ""
       print f$
       f$ = dir()
    end while

mostrará algo parecido a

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

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.55 | Nuevo en esta versión  |
