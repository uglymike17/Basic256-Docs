---
title: "Md5"
sidebar_label: "Md5"
---

## MD5 (Função)

### Formato

**md5** ( [expressão_string](./stringexpressions.md) )

devolve [expressão_string](./stringexpressions.md)

### Descrição

Devolve uma string hexadecimal com o resumo (digest) MD5 do argumento [expressão_string](./stringexpressions.md). Esta função foi derivada do algoritmo RSA Data Security, Inc. MD5 Message-Digest Algorithm.

### Exemplo

    print MD5("Something")
    print MD5("something")

vai mostrar

    73f9977556584a369800e775b48f3dbe
    437b930db84b8079c2dd804a71936b5f

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.37 | Novo nesta versão |
