---
title: "Kill"
sidebar_label: "Kill"
---

## Kill (Istruzione)

### Formato

**kill** [nome_file](./stringexpressions.md)\
**kill** ( [nome_file](./stringexpressions.md) )\

### Descrizione

Cancella dal sistema il file [nome_file](./stringexpressions.md) indicato.

### Permessi

Il file che viene cancellato viene controllato. Un file nella cartella del programma, o sotto di essa, viene cancellato senza domande; un file in un altro punto del computer chiede il permesso dell'utente, e l'istruzione fallisce con `ERROR_PERMISSION` se il permesso viene negato. Vedi [Permessi su file e cartelle](./filepermissions.md).

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

