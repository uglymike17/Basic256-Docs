---
title: "Openserial"
sidebar_label: "Openserial"
---

## OpenSerial (Anweisung)

### Format

**openserial** [offene_Dateinummer](./integerexpressions.md), *Portname*\
**openserial** [offene_Dateinummer](./integerexpressions.md), *Portname*, *Baudrate*\
**openserial** [offene_Dateinummer](./integerexpressions.md), *Portname*, *Baudrate*, *Datenbits*\
**openserial** [offene_Dateinummer](./integerexpressions.md), *Portname*, *Baudrate*, *Datenbits*, *Stoppbits*\
**openserial** [offene_Dateinummer](./integerexpressions.md), *Portname*, *Baudrate*, *Datenbits*, *Stoppbits*, *Parität*\
**openserial** [offene_Dateinummer](./integerexpressions.md), *Portname*, *Baudrate*, *Datenbits*, *Stoppbits*, *Parität*, *Flusssteuerung*\

### Beschreibung

Diese Anweisung öffnet eine serielle Schnittstelle deines Computers für Ein- und Ausgabe. Sie verwendet dieselbe Dateinummerierung wie [open](./open.md) und [openb](./open.md), und die meisten Dateianweisungen können verwendet werden, um Daten über eine serielle Schnittstelle zu empfangen und zu senden.

#### Baudraten

|                       |                 |
|-----------------------|-----------------|
| 300                   |                 |
| 1200                  |                 |
| 9600                  | VOREINSTELLUNG  |
| 19200                 |                 |
| 38400                 |                 |
| Andere sind möglich   |                 |

#### Datenbits

|     |                |
|-----|----------------|
| 5   |                |
| 6   |                |
| 7   |                |
| 8   | VOREINSTELLUNG |

#### Stoppbits

|     |                |
|-----|----------------|
| 1   | VOREINSTELLUNG |
| 2   |                |

#### Parität

|     |              |                |
|-----|--------------|----------------|
| 0   | Keine        | VOREINSTELLUNG |
| 1   | Ungerade     |                |
| 2   | Gerade       |                |
| 3   | Leerzeichen (Space) |         |
| 4   | Markierung (Mark)   |         |

#### Flusssteuerung

|     |          |                |
|-----|----------|----------------|
| 0   | Keine    | VOREINSTELLUNG |
| 1   | Hardware |                |
| 2   | Software |                |

### Hinweis

In BASIC256 können bis zu 8 Dateien gleichzeitig geöffnet sein. Die Dateien sind von 0 bis 7 nummeriert. Wird eine Datei unter einer Nummer geöffnet, unter der schon eine andere offen ist, wird die offene Datei geschlossen.

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|         |     |
|---------|-----|
| 1.1.4.0 | Neu |
