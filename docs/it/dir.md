---
title: "Dir"
sidebar_label: "Dir"
---

## Dir (Funzione)

### Formato

**dir** ( )\
**dir** ( *nome_cartella* )

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Apre una *cartella* per ottenere i nomi dei file o delle cartelle che contiene. Ogni chiamata successiva di dir() senza argomento restituisce il nome seguente, e una stringa vuota quando non ce ne sono più.

### Esempio

    f$ = dir("c:\")
    while f$ <> ""
       print f$
       f$ = dir()
    end while

visualizzerà qualcosa come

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

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.55 | Nuovo in questa versione |
