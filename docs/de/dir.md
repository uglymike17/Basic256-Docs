---
title: "Dir"
sidebar_label: "Dir"
---

## Dir (Funktion)

### Format

**dir** ( )\
**dir** ( *Ordnername* )

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Öffnet einen *Ordner*, um die Namen der Dateien und Ordner darin abzurufen. Jeder weitere Aufruf von dir() ohne Argument liefert den nächsten Namen; sind alle gelesen, wird eine leere Zeichenkette zurückgegeben.

### Beispiel

    f$ = dir("c:\")
    while f$ <> ""
       print f$
       f$ = dir()
    end while

zeigt etwa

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

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.55 | Neu in dieser Version |
