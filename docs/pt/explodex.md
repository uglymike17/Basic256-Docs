---
title: "Explodex"
sidebar_label: "Explodex"
---

## Explodex (Função)

### Formato

variável = **explodex** ( [expressão_string](./stringexpressions.md) , [expressão_regular](./regularexpressions.md) )

devolve uma [lista](./lists.md) de strings, que tem de ser atribuída a uma [variável](./variables.md) ou usada em qualquer sítio onde se pode usar uma lista.

### Descrição

Divide a [expressão_string](./stringexpressions.md) em partes (substrings) em cada sítio onde a [expressão_regular](./regularexpressions.md) encontra correspondência. As partes são guardadas no array indicado na instrução de atribuição, que é redimensionado para o tamanho exato necessário para as guardar todas. Ao contrário de EXPLODE, EXPLODEX permite ignorar variações específicas (maiúsculas e minúsculas, grafia, etc.); veja no exemplo abaixo ”\[Aa\]\[Nn\]\[Dd\]”.

Se a expressão regular tiver grupos de captura, com parênteses, o array devolvido contém no índice 0 toda a string que corresponde à expressão regular e, nos elementos seguintes, cada um dos grupos capturados.

### Exemplo

    # dividir com a regex //[,]* //
    a$ = "We all live in a yellow submarine, yellow submarine, yellow, submarine."
    w$ = explodex(a$,"[,]* ")
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # dividir com a regex //[Aa][Nn][Dd]//
    a$="1 and 2 AND 3 and 5 aND 99 AND 8.88 aNd 6.45"
    n = explodex(a$,"[Aa][Nn][Dd]")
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
    w$[6]=submarine
    w$[7]=yellow
    w$[8]=submarine
    w$[9]=yellow
    w$[10]=submarine.
    n[0]=1
    n[1]=2
    n[2]=3
    n[3]=5
    n[4]=99
    n[5]=8.88
    n[6]=6.45

### Notas

Por predefinição, as expressões regulares são “gulosas” (greedy). Este comportamento pode ser alterado com a instrução [RegexMinimal](./regexminimal.md).

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|            |                                                          |
|------------|----------------------------------------------------------|
| 0.9.6.56 | Novo nesta versão |
| 1.99.99.9 | Acrescentada a captura de expressões regulares |
| 1.99.99.55 | explode pode agora ser usado em qualquer sítio onde se pode usar uma lista |
