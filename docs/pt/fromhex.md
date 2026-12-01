---
title: "Fromhex"
sidebar_label: "Fromhex"
---

## FromHex (Função)

### Formato

**fromhex** ( [expressão_string](./stringexpressions.md) )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Esta função devolve o número inteiro representado pela string hexadecimal (base 16). O hexadecimal representa 16 valores diferentes por algarismo e usa os símbolos 0-9 e a-f.

### Exemplo

    print fromhex("10")
    print fromhex("ff")

mostra

    16
    255

### Ver também

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.9.45 | Novo nesta versão |
