---
title: "Replace"
sidebar_label: "Replace"
---

## Replace (Função)

### Formato

**replace** ( [expressão_string_palheiro](./stringexpressions.md) , *expressão_de* , *expressão_para* )\
**replace** ( [expressão_string_palheiro](./stringexpressions.md) , *expressão_de* , *expressão_para* , *ignorar_maiúsculas*)

devolve uma *string*

### Descrição

Devolve uma nova string em que todas as ocorrências de *de* na string *palheiro* são substituídas por *para*. Pode também indicar um valor booleano opcional, *ignorar_maiúsculas*, que faz a pesquisa tratar as letras maiúsculas e minúsculas como iguais.

### Exemplo

    a$ = "We all live in a yellow submarine, yellow submarine, yellow submarine."
    print Replace(a$,"yellow","blue")
    print Replace(a$, "we", "Beatles", true)

vai mostrar

    We all live in a blue submarine, blue submarine, blue submarine.
    Beatles all live in a yellow submarine, yellow submarine, yellow submarine.

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.55 | Novo nesta versão |
