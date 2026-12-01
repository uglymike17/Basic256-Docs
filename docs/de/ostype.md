---
title: "Ostype"
sidebar_label: "Ostype"
---

## Ostype (Funktion)

### Format

**ostype**\
**ostype** ( )\
gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt eine Zahl zurück, die für das Betriebssystem bzw. die Softwareumgebung steht, für die diese BASIC256-Programmdatei übersetzt wurde.

| Rückgabewerte    |       |
|------------------|-------|
| Konstante        | Wert  |
| OSTYPE_WINDOWS   | 0     |
| OSTYPE_LINUX     | 1     |
| OSTYPE_MACINTOSH | 2     |
| OSTYPE_ANDROID   | 3     |

### Beispiel

    print "You are using a ";
    if ostype() = 0 then
       print "windows";
    else
       print "non-windows";
    end if
    print " machine."

zeigt etwa

    You are using a non-windows machine.

### Siehe auch

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Versionsgeschichte

|            |                                  |
|------------|----------------------------------|
| 0.9.6.58   | Neu in dieser Version            |
| 1.0.1.0    | Android hinzugefügt              |
| 1.99.99.58 | Benannte Konstanten hinzugefügt  |
