---
title: "Tohex"
sidebar_label: "Tohex"
---

## ToHex (Função)

### Formato

ToHex ( [expressão_numérica](./numericexpressions.md) )

devolve [expressão_string](./stringexpressions.md)

### Descrição

Esta função converte a parte inteira do número passado numa string hexadecimal (base 16). O hexadecimal representa 16 valores diferentes por algarismo e usa os símbolos 0-9 e a-f.

### Exemplo

    For t = 1 to 10
    print ToHex(t)
    next t

dá como resultado

    1
    2
    3
    4
    5
    6
    7
    8
    9
    a

### Ver também

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.9.45 | Novo nesta versão |
