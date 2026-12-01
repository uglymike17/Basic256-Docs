---
title: "Eof"
sidebar_label: "Eof"
---

## Eof (Funzione)

### Formato

eof\
eof()\
eof([numero_file_aperto](./integerexpressions.md))

restituisce [espressione_booleana](./booleanexpressions.md)

### Descrizione

Restituisce un indicatore binario (vero/falso) che segnala se la lettura è arrivata alla fine del file (End Of File, EOF). Se il numero di file non è indicato, viene usato il numero di file zero (0).

Se il numero di file aperto è una porta seriale (aperta con [OpenSerial](./openserial.md)), EOF restituisce vero quando ci sono dati in attesa di essere ricevuti. EOF indica che siamo alla fine dei dati, ma con questo tipo di sorgente nuovi dati possono arrivare in qualunque momento. Questo comportamento è diverso da quello di un file.

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|         |                         |
|---------|-------------------------|
| 0.9.4 | Nuovo in questa versione |
| 1.1.4.0 | Aggiunto il supporto per la porta seriale |
