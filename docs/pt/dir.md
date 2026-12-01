---
title: "Dir"
sidebar_label: "Dir"
---

## Dir (Função)

### Formato

**dir** ( )\
**dir** ( *nome_da_pasta* )

devolve [expressão_string](./stringexpressions.md)

### Descrição

Abre uma *pasta* para obter os nomes dos ficheiros e pastas que ela contém. Cada chamada seguinte de dir() sem argumento devolve o nome seguinte, e uma string vazia quando já não há mais.

### Exemplo

    f$ = dir("c:\")
    while f$ <> ""
       print f$
       f$ = dir()
    end while

vai mostrar algo como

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

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.55 | Novo nesta versão |
