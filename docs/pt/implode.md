---
title: "Implode"
sidebar_label: "Implode"
---

## Implode (Função)

### Formato

**implode** ( [variável\[](./arrays.md)\] )\
**implode** ( [variável\[](./arrays.md)\] , [expressão_delimitador](./stringexpressions.md) )\
**implode** ( [variável\[](./arrays.md)\] , [delimitador_de_linhas](./stringexpressions.md), [delimitador_de_colunas](./stringexpressions.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) , [expressão_delimitador](./stringexpressions.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) , [delimitador_de_linhas](./stringexpressions.md), [delimitador_de_colunas](./stringexpressions.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) , [expressão_delimitador](./stringexpressions.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) , [delimitador_de_linhas](./stringexpressions.md), [delimitador_de_colunas](./stringexpressions.md) )

devolve [expressão_string](./stringexpressions.md)

### Descrição

Junta os elementos de um array numa string, pondo opcionalmente a [expressão_delimitador](./stringexpressions.md) entre os elementos. Faz o contrário da função [Explode](./explode.md).

### Exemplo

    dim a$(1)
    dim b(1)
    a$ = Explode("How now brown cow"," ")
    print implode(a$[],"-")
    print implode(a$[])
    b = Explode("1,2,3.33,4.44,5.55",",")
    print implode(b[],", ")
    print implode(b[])

vai mostrar

    How-now-brown-cow
    Hownowbrowncow
    1, 2, 3.33, 4.44, 5.55
    123.334.445.55

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|            |                                                   |
|------------|---------------------------------------------------|
| 0.9.6.57 | Novo nesta versão |
| 1.99.99.55 | Acrescentados os delimitadores de dimensões e o suporte para listas |
| 1.99.99.72 | Os \[\] passaram a ser obrigatórios ao passar uma variável array |
