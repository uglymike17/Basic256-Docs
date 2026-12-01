---
title: "Reset"
sidebar_label: "Reset"
---

## Reset (Istruzione)

### Formato

**reset**\
**reset()**\
**reset**([numero_file_aperto](./integerexpressions.md))

### Descrizione

Svuota un file aperto. Tutti i dati contenuti nel file vanno persi. Se il numero di file non è indicato, viene usato il numero di file zero (0).

Per le porte seriali l'istruzione reset non è implementata.

### Permessi

Reset non viene controllata. Svuota un file che [Open](./open.md) ha già aperto, e il permesso per quel file è stato deciso quando è stato aperto. Vedi [Permessi su file e cartelle](./filepermissions.md).

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|         |                   |
|---------|-------------------|
| 1.1.4.0 | Aggiunta la porta seriale |
