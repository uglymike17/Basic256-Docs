---
title: "Seek"
sidebar_label: "Seek"
---

## Seek (Istruzione)

### Formato

**seek** *posizione*\
**seek** ( *posizione* )\
**seek** [numero_file_aperto](./integerexpressions.md), *posizione*\
**seek** ( [numero_file_aperto](./integerexpressions.md), *posizione* )

### Descrizione

Sposta la posizione di lettura/scrittura in un file aperto a una posizione precisa (distanza in byte dall'inizio del file). Se il numero di file non è indicato, viene usato il numero di file zero (0).

Per le porte seriali l'istruzione seek non è implementata.

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|         |                   |
|---------|-------------------|
| 0.9.4 | Nuovo in questa versione |
| 1.1.4.0 | Aggiunta la porta seriale |
