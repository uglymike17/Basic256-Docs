---
title: "Reset"
sidebar_label: "Reset"
---

## Reset (Anweisung)

### Format

**reset**\
**reset()**\
**reset**([offene_Dateinummer](./integerexpressions.md))

### Beschreibung

Leert eine offene Datei. Alle in der Datei gespeicherten Daten gehen verloren. Wird keine Dateinummer angegeben, wird die Dateinummer null (0) verwendet.

Für serielle Schnittstellen ist die Anweisung reset nicht umgesetzt.

### Berechtigungen

Reset wird nicht geprüft. Es leert eine Datei, die [Open](./open.md) bereits
geöffnet hat, und über die Berechtigung für diese Datei wurde beim Öffnen
entschieden. Siehe [Datei- und Ordnerberechtigungen](./filepermissions.md).

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|         |                                          |
|---------|------------------------------------------|
| 1.1.4.0 | Serielle Schnittstelle hinzugefügt       |
