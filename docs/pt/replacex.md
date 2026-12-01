---
title: "Replacex"
sidebar_label: "Replacex"
---

## Replacex (Função)

### Formato

**replacex** ( [expressão_string_palheiro](./stringexpressions.md) , [expressão_regular](./regularexpressions.md) , [expressão_string](./stringexpressions.md) )

devolve [expressão_string](./stringexpressions.md)

### Descrição

Devolve uma nova string em que todas as partes da string [expressão_string_palheiro](./stringexpressions.md) que correspondem à [expressão_regular](./regularexpressions.md) são substituídas pela [expressão_string](./stringexpressions.md).

### Exemplo

    a$ = "Ouvi bossa e saí da fossa"
    print Replacex(a$,"bossa","sopa")
    print Replacex(a$, "[bf]ossa", "sopa")

vai mostrar

    Ouvi sopa e saí da fossa
    Ouvi sopa e saí da sopa

### Notas

Por predefinição, as expressões regulares são “gulosas” (greedy). Este comportamento pode ser alterado com a instrução [RegexMinimal](./regexminimal.md).

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.56 | Novo nesta versão |
