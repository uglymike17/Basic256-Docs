---
title: "Openserial"
sidebar_label: "Openserial"
---

## OpenSerial (Opdracht)

### Formaat

**openserial** [open_file_number](./integerexpressions.md), *port_name*\
**openserial** [open_file_number](./integerexpressions.md), *port_name*, *baud_rate*\
**openserial** [open_file_number](./integerexpressions.md), *port_name*, *baud_rate*, *data_bits*\
**openserial** [open_file_number](./integerexpressions.md), *port_name*, *baud_rate*, *data_bits*, *stop_bits*\
**openserial** [open_bestandsnummer](./integerexpressions.md), *poortnaam*, *baudrate*, *databits*, *stopbits*, *pariteit*\
**openserial** [open_bestandsnummer](./integerexpressions.md), *poortnaam*, *baudrate*, *databits*, *stopbits*, *pariteit*, *flowcontrol*\

### Beschrijving

Deze opdracht opent een seriële poort op je computer voor invoer en uitvoer. Ze gebruikt dezelfde bestandsnummers als [open](./open.md) en [openb](./open.md), en de meeste opdrachten voor bestanden kan je gebruiken om gegevens naar een seriële poort te sturen of ervan te lezen.

#### Baudrates

|                      |         |
|----------------------|---------|
| 300                  |         |
| 1200                 |         |
| 9600                 | DEFAULT |
| 19200                |         |
| 38400                |         |
| Andere zijn mogelijk |         |

#### Databits

|     |         |
|-----|---------|
| 5   |         |
| 6   |         |
| 7   |         |
| 8   | DEFAULT |

#### Stopbits

|     |         |
|-----|---------|
| 1   | DEFAULT |
| 2   |         |

#### Pariteit

|     |                  |           |
|-----|------------------|-----------|
| 0   | Geen             | STANDAARD |
| 1   | Oneven           |           |
| 2   | Even             |           |
| 3   | Spatie (space)   |           |
| 4   | Markering (mark) |           |

#### Flowcontrol

|     |          |           |
|-----|----------|-----------|
| 0   | Geen     | STANDAARD |
| 1   | Hardware |           |
| 2   | Software |           |

### Opmerking

BASIC256 kan tot 8 bestanden tegelijk open hebben. De bestanden zijn genummerd van 0 tot 7. Open je een bestand met een nummer terwijl er al een ander bestand met dat nummer open is, dan wordt dat open bestand gesloten.

### Zie ook

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Geschiedenis

|         |       |
|---------|-------|
| 1.1.4.0 | Nieuw |
