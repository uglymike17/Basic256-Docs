---
title: "Size"
sidebar_label: "Size"
---

## Size (Funzione)

### Formato

**size**\
**size ( )**\
**size** ( [numero_file_aperto](./integerexpressions.md) )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce la lunghezza, in byte, di un file aperto. Se il numero di file non è indicato, viene usato il numero di file zero (0).

Per una porta seriale, size restituisce il numero di byte ricevuti ma non ancora letti. Può servire a dimensionare un array per contenere i dati in arrivo, o ad assicurarsi che sia stato ricevuto un certo numero di byte.

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|         |                   |
|---------|-------------------|
| 0.9.4 | Nuovo in questa versione |
| 1.1.4.0 | Aggiunta la porta seriale |
