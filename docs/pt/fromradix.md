---
title: "Fromradix"
sidebar_label: "Fromradix"
---

## FromRadix (Função)

### Formato

**fromradix** ( [expressão_string](./stringexpressions.md), [base_numérica](./integerexpressions.md) )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Converte uma string numa base qualquer, de 2 a 36, num valor inteiro.

### Exemplo

    print fromradix("ffef",16)
    print fromradix("1001101", 2)
    print fromradix("a1z9",36)

mostra

    65519
    77
    469125

### Ver também

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.9.45 | Novo nesta versão |
