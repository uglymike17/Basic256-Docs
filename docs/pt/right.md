---
title: "Right"
sidebar_label: "Right"
---

## Right (Função)

### Formato

**right**( [expressão_string](./stringexpressions.md), [expressão_comprimento](./integerexpressions.md))

devolve [expressão_string](./stringexpressions.md)

### Descrição

Se o comprimento for maior ou igual a zero, devolve uma parte da [expressão_string](./stringexpressions.md), a começar no primeiro carácter da direita e com [expressão_comprimento](./integerexpressions.md) caracteres. Se o comprimento for menor do que zero, retira [expressão_comprimento](./integerexpressions.md) caracteres à direita da string.

### Exemplo

    print right("Hello", 2)
    print right("Hello", -2)

vai mostrar

    lo
    Hel

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|            |                   |
|------------|-------------------|
| 0.9.5b | Novo nesta versão |
| 1.99.99.53 | Acrescentado o comprimento \< 0 |
