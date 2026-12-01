---
title: "Size"
sidebar_label: "Size"
---

## Size (Funktion)

### Format

**size**\
**size ( )**\
**size** ( [offene_Dateinummer](./integerexpressions.md) )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt die Länge einer geöffneten Datei in Bytes zurück. Wird keine Dateinummer angegeben, wird die Dateinummer null (0) verwendet.

Bei einer seriellen Schnittstelle gibt size die Anzahl der Bytes zurück, die empfangen, aber noch nicht gelesen wurden. Damit kann man ein Array für die ankommenden Daten dimensionieren oder sicherstellen, dass eine bestimmte Anzahl Bytes angekommen ist.

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|         |                                          |
|---------|------------------------------------------|
| 0.9.4   | Neu in dieser Version                    |
| 1.1.4.0 | Serielle Schnittstelle hinzugefügt       |
