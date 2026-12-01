---
title: "Regexminimal"
sidebar_label: "Regexminimal"
---

## RegexMinimal (Anweisung)

### Format

**regexminimal** ( [boolescher_Ausdruck](./booleanexpressions.md) )\
**regexminimal** [boolescher_Ausdruck](./booleanexpressions.md)

### Beschreibung

Die zugrunde liegende Bibliothek für reguläre Ausdrücke (QRegExp) unterstützt kein ‚?‘, um festzulegen, ob eine Wiederholung gierig oder genügsam ist; diese Eigenschaft lässt sich aber für jede Verwendung eines regulären Ausdrucks einstellen. Die Anweisung **regexminimal** legt das Verhalten für alle Anweisungen mit regulären Ausdrücken bis zum Ende des Programms fest. Der Standardwert ist *false*, also das „gierige“ Verhalten.

### Beispiel

    a$ = "abcdefgabcdefgabcdefg"

    regexminimal false
    print midx(a$,"e.*g")

    regexminimal true
    print midx(a$,"e.*g")

zeigt

    efgabcdefgabcdefg
    efg

### Siehe auch

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 1.1.2.7 | Neu in dieser Version |
