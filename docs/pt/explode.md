---
title: "Explode"
sidebar_label: "Explode"
---

## Explode (Função)

### Formato

variável = **explode** ( [expressão_string](./stringexpressions.md) , [expressão_delimitador](./stringexpressions.md) )\
variável = **explode** ( [expressão_string](./stringexpressions.md) , [expressão_delimitador](./stringexpressions.md) , [expressão_booleana](./booleanexpressions.md) )\
devolve uma [lista](./lists.md) de strings. Normalmente, esta função é usada para criar um array.

### Descrição

Divide a [expressão_string](./stringexpressions.md) em partes (substrings) em cada sítio onde aparece a [expressão_delimitador](./stringexpressions.md).

Pode também indicar um valor booleano opcional que faz a pesquisa tratar as letras maiúsculas e minúsculas como iguais.

### Exemplo

    # dividir nos espaços
    a$ = "We all live in a yellow submarine."
    print a$
    w$ = explode(a$," ")
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # dividir em A ou a
    a$ = "klj;lkjalkjAlkj;"
    print a$
    w$ = explode(a$,"A",true)
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # dividir números nas vírgulas
    a$="1,2,3,77,foo,9.987,6.45"
    print a$
    n = explode(a$,",")
    for t = 0 to n[?]-1
       print "n["+t+"]=" + n[t]
    next t

vai mostrar

    We all live in a yellow submarine.
    w$[0]=We
    w$[1]=all
    w$[2]=live
    w$[3]=in
    w$[4]=a
    w$[5]=yellow
    w$[6]=submarine.
    klj;lkjalkjAlkj;
    w$[0]=klj;lkj
    w$[1]=lkj
    w$[2]=lkj;
    1,2,3,77,foo,9.987,6.45
    n[0]=1
    n[1]=2
    n[2]=3
    n[3]=77
    n[4]=foo
    n[5]=9.987
    n[6]=6.45

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|            |                                                          |
|------------|----------------------------------------------------------|
| 0.9.6.55 | Novo nesta versão |
| 1.99.99.55 | explode pode agora ser usado em qualquer sítio onde se pode usar uma lista |
