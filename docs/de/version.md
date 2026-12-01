---
title: "Version"
sidebar_label: "Version"
---

## Version (Funktion)

### Format

**version**\
**version** ( )\
gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt eine ganze Zahl zurück, die für die Versionsnummer der gerade laufenden BASIC-256-Umgebung steht.

Die Zahl kodiert die vierteilige Version als `major * 1000000 + minor * 10000 + patch * 100 + sub`; BASIC-256 2.1.0.0 gibt also 2010000 zurück.

### Beispiel

    print "You are using version " + version()

zeigt etwa

    You are using version 2010000

### Siehe auch

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.9.32 | Neu in dieser Version |
