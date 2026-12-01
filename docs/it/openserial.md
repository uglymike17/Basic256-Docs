---
title: "Openserial"
sidebar_label: "Openserial"
---

## OpenSerial (Istruzione)

### Formato

**openserial** [numero_file_aperto](./integerexpressions.md), *nome_porta*\
**openserial** [numero_file_aperto](./integerexpressions.md), *nome_porta*, *velocità*\
**openserial** [numero_file_aperto](./integerexpressions.md), *nome_porta*, *velocità*, *bit_dati*\
**openserial** [numero_file_aperto](./integerexpressions.md), *nome_porta*, *velocità*, *bit_dati*, *bit_stop*\
**openserial** [numero_file_aperto](./integerexpressions.md), *nome_porta*, *velocità*, *bit_dati*, *bit_stop*, *parità*\
**openserial** [numero_file_aperto](./integerexpressions.md), *nome_porta*, *velocità*, *bit_dati*, *bit_stop*, *parità*, *controllo_flusso*\

### Descrizione

Questa istruzione apre una porta seriale del computer per input e output. Usa la stessa numerazione dei file di [open](./open.md) e [openb](./open.md), e la maggior parte delle istruzioni di controllo dei file si può usare per ricevere e inviare dati su una porta seriale.

#### Velocità (baud)

|                     |             |
|---------------------|-------------|
| 300                 |             |
| 1200                |             |
| 9600                | PREDEFINITO |
| 19200               |             |
| 38400               |             |
| Ne sono possibili altre |         |

#### Bit di dati

|     |             |
|-----|-------------|
| 5   |             |
| 6   |             |
| 7   |             |
| 8   | PREDEFINITO |

#### Bit di stop

|     |             |
|-----|-------------|
| 1   | PREDEFINITO |
| 2   |             |

#### Parità

|     |                    |             |
|-----|--------------------|-------------|
| 0   | Nessuna (None)     | PREDEFINITO |
| 1   | Dispari (Odd)      |             |
| 2   | Pari (Even)        |             |
| 3   | Spazio (Space)     |             |
| 4   | Marca (Mark)       |             |

#### Controllo di flusso

|     |                |             |
|-----|----------------|-------------|
| 0   | Nessuno (None) | PREDEFINITO |
| 1   | Hardware       |             |
| 2   | Software       |             |

### Nota

BASIC256 può avere fino a 8 file aperti contemporaneamente. I file sono numerati da 0 a 7. Aprire un file su un numero quando un altro è già aperto su quel numero chiude il file aperto.

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|         |     |
|---------|-----|
| 1.1.4.0 | Nuovo |
