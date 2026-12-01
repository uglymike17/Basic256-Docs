---
title: "Count"
sidebar_label: "Count"
---

## Count (Função)

### Formato

**count** ( [expressão_string_palheiro](./stringexpressions.md) , [expressão_string_agulha](./stringexpressions.md) )\
**count** ( [expressão_string_palheiro](./stringexpressions.md) , [expressão_string_agulha](./stringexpressions.md) , [expressão_booleana](./booleanexpressions.md))

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve quantas vezes a string *agulha* aparece na string *palheiro*. Pode também indicar um terceiro valor opcional, um booleano que faz a pesquisa tratar as letras maiúsculas e minúsculas como iguais.

### Exemplo

    print count("Hello", "lo")
    print count("Buffalo buffalo buffalo.","BUFFALO",true)

vai mostrar

    1
    3

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.55 | Novo nesta versão |
