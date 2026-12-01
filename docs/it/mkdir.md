---
title: "Mkdir"
sidebar_label: "Mkdir"
---

## MkDir (Istruzione)

### Formato

**mkdir** [espressione_stringa](./stringexpressions.md)\
**mkdir** ( [espressione_stringa](./stringexpressions.md) )

### Descrizione

Crea una directory/cartella nella directory di lavoro corrente. Se la directory esiste già, non viene mostrato alcun errore.

### Permessi

La cartella che viene creata viene controllata. Una cartella dentro la cartella del programma viene creata senza domande; una cartella in un altro punto del computer chiede il permesso dell'utente, e l'istruzione fallisce con `ERROR_PERMISSION` se il permesso viene negato. Vedi [Permessi su file e cartelle](./filepermissions.md).

Non esiste un'istruzione `rmdir` corrispondente per eliminare di nuovo una cartella; usa [System](./system.md).

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|          |                |
|----------|----------------|
| 2.0.0.12 | Nuovo in questa versione |
