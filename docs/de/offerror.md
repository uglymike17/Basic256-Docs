---
title: "OffError"
sidebar_label: "OffError"
---

## OffError (Anweisung)

### Format

**offerror**

### Beschreibung

Entfernt die zuletzt mit der Anweisung [OnError](./onerror.md) festgelegte Fehlerbehandlung. Fehlerbehandlungen werden in einem Stapel gehalten: Ist noch eine frühere festgelegt, wird sie wieder die aktive. Sind alle entfernt, gilt wieder das Standardverhalten, und ein Fehler hält das Programm an.

### Beispiel

Anwendungsbeispiele findest du auf den Seiten [OnError](./onerror.md) und [ThrowError](./throwerror.md).

### Siehe auch

[Fehlercodes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Versionsgeschichte

|        |                |
|--------|----------------|
| 0.9.6z | Neu in dieser Version |
