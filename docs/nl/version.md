---
title: "Version"
sidebar_label: "Version"
---

## Version (Functie)

### Formaat

**version**\
**version** ( )\
geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Geeft een geheel getal terug dat het versienummer voorstelt van de BASIC-256 die nu draait.

Het getal bevat de vier delen van de versie als `major * 1000000 + minor * 10000 + patch * 100 + sub`; BASIC-256 2.1.0.0 geeft dus 2010000.

### Voorbeeld

    print "Je gebruikt versie " + version()

Toont iets als

    You are using version 2010000

### Zie ook

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Geschiedenis

|          |                      |
|----------|----------------------|
| 0.9.9.32 | Nieuw in deze versie |
