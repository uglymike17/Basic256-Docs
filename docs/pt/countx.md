---
title: "Countx"
sidebar_label: "Countx"
---

## Countx (Função)

### Formato

**countx** ( [expressão_string_palheiro](./stringexpressions.md) , [expressão_regular](./regularexpressions.md) )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve quantas vezes a expressão regular *regex* encontra correspondência na string *palheiro*.

### Exemplo

    print countx("Hello", "[hH]")
    print countx("Buffalo buffalo buffalo.","[Bb]uffalo")

vai mostrar

    1
    3

### Notas

Por predefinição, as expressões regulares são “gulosas” (greedy). Este comportamento pode ser alterado com a instrução [RegexMinimal](./regexminimal.md).

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.56 | Novo nesta versão |
