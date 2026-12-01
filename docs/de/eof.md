---
title: "Eof"
sidebar_label: "Eof"
---

## Eof (Funktion)

### Format

**eof**\
**eof**()\
**eof**([offene_Dateinummer](./integerexpressions.md))

gibt [boolescher_Ausdruck](./booleanexpressions.md) zurück

### Beschreibung

Gibt ein Flag (wahr/falsch) zurück, das anzeigt, ob bis zum Dateiende (EOF, End Of File) gelesen wurde. Wird keine Dateinummer angegeben, wird die Dateinummer null (0) verwendet.

Ist die offene Dateinummer eine serielle Schnittstelle (geöffnet mit [OpenSerial](./openserial.md)), gibt EOF wahr zurück, wenn Daten zum Empfangen bereitliegen. EOF bedeutet, dass wir am Ende der Daten sind, aber bei dieser Art von Datenquelle können jederzeit neue Daten ankommen. Dieses Verhalten unterscheidet sich von dem bei einer Datei.

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|         |                                      |
|---------|--------------------------------------|
| 0.9.4   | Neu in dieser Version                |
| 1.1.4.0 | Logik für serielle Schnittstellen hinzugefügt |
