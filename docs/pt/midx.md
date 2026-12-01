---
title: "Midx"
sidebar_label: "Midx"
---

## MidX (Função)

### Formato

**midx** ( [expressão_string_palheiro](./stringexpressions.md) , [expressão_regular](./regularexpressions.md) )\
**midx** ( [expressão_string_palheiro](./stringexpressions.md) , [expressão_regular](./regularexpressions.md) , [expressão_início](./integerexpressions.md) )

devolve [expressão_string](./stringexpressions.md)

### Descrição

Devolve a primeira parte da string que corresponde à expressão regular. Se a expressão não corresponder a nada, é devolvida a string vazia “”. Pode também indicar, com a [expressão_início](./integerexpressions.md), uma posição opcional onde a pesquisa começa.

### Nota

As posições numa string começam em 1.

### Exemplo

    print midx("HeLLo", "[Ll]o")
    print midx("Hello, Kitti","[Ii]",10)

vai mostrar

    Lo
    i

### Notas

Por predefinição, as expressões regulares são “gulosas” (greedy). Este comportamento pode ser alterado com a instrução [RegexMinimal](./regexminimal.md).

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|            |                           |
|------------|---------------------------|
| 1.1.2.7 | Novo nesta versão |
| 1.99.99.53 | Acrescentada a posição inicial \< 0 |
