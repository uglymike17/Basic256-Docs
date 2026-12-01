---
title: "Seek"
sidebar_label: "Seek"
---

## Seek (Anweisung)

### Format

**seek** *Ort*\
**seek** ( *Ort* )\
**seek** [offene_Dateinummer](./integerexpressions.md), *Ort*\
**seek** ( [offene_Dateinummer](./integerexpressions.md), *Ort* )

### Beschreibung

Setzt die Lese-/Schreibposition in einer offenen Datei auf eine bestimmte Stelle (Abstand in Bytes vom Dateianfang). Wird keine Dateinummer angegeben, wird die Dateinummer null (0) verwendet.

Für serielle Schnittstellen ist die Anweisung seek nicht umgesetzt.

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|         |                                          |
|---------|------------------------------------------|
| 0.9.4   | Neu in dieser Version                    |
| 1.1.4.0 | Serielle Schnittstelle hinzugefügt       |
