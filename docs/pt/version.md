---
title: "Version"
sidebar_label: "Version"
---

## Version (Função)

### Formato

**version**\
**version** ( )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve um número inteiro que representa o número da versão do ambiente BASIC-256 que está a correr.

O número codifica a versão de quatro partes como `principal * 1000000 + secundária * 10000 + correção * 100 + sub`, por isso o BASIC-256 2.1.0.0 devolve 2010000.

### Exemplo

    print "You are using version " + version()

vai mostrar algo como

    You are using version 2010000

### Ver também

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.9.32 | Novo nesta versão |
