---
title: "Version"
sidebar_label: "Version"
---

## Version (Función)

### Formato

**version**\
**version** ( )\
devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve un número entero que representa el número de versión del entorno BASIC-256 que se está ejecutando.

El número codifica la versión de cuatro partes como `mayor * 1000000 + menor * 10000 + revisión * 100 + subversión`, así que BASIC-256 2.1.0.0 devuelve 2010000.

### Ejemplo

    print "You are using version " + version()

Mostrará algo parecido a

    You are using version 2010000

### Véase también

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.9.32 | Nuevo en esta versión  |
