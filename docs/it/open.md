---
title: "Open"
sidebar_label: "Open"
---

## Open e Openb (Istruzione)

### Formato

**open** [nome_file](./stringexpressions.md)\
**open**([nome_file](./stringexpressions.md))\
**open** [numero_file_aperto](./integerexpressions.md), [nome_file](./stringexpressions.md)\
**open**([numero_file_aperto](./integerexpressions.md), [nome_file](./stringexpressions.md))\
**openb** [nome_file](./stringexpressions.md)\
**openb**([nome_file](./stringexpressions.md))\
**openb** [numero_file_aperto](./integerexpressions.md), [nome_file](./stringexpressions.md)\
**openb**([numero_file_aperto](./integerexpressions.md), [nome_file](./stringexpressions.md))

### Descrizione

Apre un file in lettura e scrittura. Il [nome_file](./stringexpressions.md) si indica come stringa e può essere un percorso assoluto o relativo. Se il numero di file non è indicato, viene usato il numero di file zero (0).\
Openb apre il file in modalità “sicura per i binari”. Questo tipo di apertura è consigliato per i file in cui si usano le istruzioni [Readbyte](./readbyte.md) e [Writebyte](./writebyte.md) per l'input/output.

### Nota

BASIC256 può avere fino a 8 file aperti contemporaneamente. I file sono numerati da 0 a 7. Aprire un file su un numero quando un altro è già aperto su quel numero chiude il file aperto.

### Permessi

Il file che viene aperto viene controllato. Un file nella cartella del programma, o sotto di essa, si apre senza domande; un file in un altro punto del computer chiede il permesso dell'utente, e l'istruzione fallisce con `ERROR_PERMISSION` se il permesso viene negato. La decisione viene presa qui e una sola volta — le istruzioni che poi leggono o scrivono nel file aperto non vengono controllate di nuovo. Un percorso arrivato da [OpenFileDialog o SaveFileDialog](./opensavefiledialog.md) è stato scelto dall'utente e si apre senza altre domande. Vedi [Permessi su file e cartelle](./filepermissions.md).

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|       |                                      |
|-------|--------------------------------------|
| 0.9.? | Aggiunta openb per aprire file binari |
