---
title: "Kill"
sidebar_label: "Kill"
---

## Kill (Anweisung)

### Format

**kill** [Dateiname](./stringexpressions.md)\
**kill** ( [Dateiname](./stringexpressions.md) )\

### Beschreibung

Löscht die angegebene Datei [Dateiname](./stringexpressions.md) aus dem System.

### Berechtigungen

Die Datei, die gelöscht wird, wird geprüft. Eine Datei im eigenen Ordner des
Programms oder darunter wird ohne Rückfrage gelöscht; bei einer Datei an anderer
Stelle auf dem Computer wird der Benutzer um Erlaubnis gefragt, und lehnt er ab,
scheitert die Anweisung mit `ERROR_PERMISSION`. Siehe
[Datei- und Ordnerberechtigungen](./filepermissions.md).

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte


