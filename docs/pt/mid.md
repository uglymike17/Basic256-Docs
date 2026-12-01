---
title: "Mid"
sidebar_label: "Mid"
---

## Mid (Função)

### Formato

**mid**( [expressão_string](./stringexpressions.md), [expressão_início](./integerexpressions.md), [expressão_comprimento](./integerexpressions.md))

devolve [expressão_string](./stringexpressions.md)

### Descrição

Devolve uma parte da [expressão_string](./stringexpressions.md), a começar no *carácter inicial* e com [expressão_comprimento](./integerexpressions.md) caracteres, ou até ao fim da [expressão_string](./stringexpressions.md).

### Exemplo

    print mid("Hello", 2, 3)
    print mid("Hello", 2, 999)

vai mostrar

    ell
    ello

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|            |                           |
|------------|---------------------------|
| 0.9.5b | Novo nesta versão |
| 1.99.99.53 | Acrescentado o comprimento \< 0 |
| 1.99.99.53 | Acrescentada a posição inicial \< 0 |
