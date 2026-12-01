---
title: "Instrx"
sidebar_label: "Instrx"
---

## Instrx (Função)

### Formato

**instrx** ( [expressão_string_palheiro](./stringexpressions.md) , [expressão_regular](./regularexpressions.md) )\
**instrx** ( [expressão_string_palheiro](./stringexpressions.md) , [expressão_regular](./regularexpressions.md) , [expressão_início](./integerexpressions.md) )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Verifica se o texto descrito pela [expressão_regular](./regularexpressions.md) está contido na string [expressão_string_palheiro](./stringexpressions.md). Se estiver, a função devolve a posição do primeiro carácter do primeiro sítio onde há correspondência. Caso contrário, devolve 0.

Pode, opcionalmente, indicar com a [expressão_início](./integerexpressions.md) a posição onde a pesquisa começa. Se o início for 1 ou maior, a pesquisa começa nesse carácter, a contar do princípio. Se o início for \< 0, a pesquisa começa no n-ésimo carácter a contar do fim. A pesquisa avança SEMPRE para a frente.

### Nota

As posições numa string começam em 1.

### Exemplo

    print instrx("HeLLo", "[Ll]o")
    print instrx("Hello, Kitti","[Ii]",10)

vai mostrar

    4
    12

### Notas

**instrx** pode ser usada para testar se uma string corresponde a uma expressão regular. No exemplo seguinte, a função isnumber devolve verdadeiro se a string passada tiver o formato de um número decimal, e falso se não tiver.

    function isnumber(s$)
       # devolve verdadeiro se for um número - falso se não for
       return instrx(s$,"^-?\d+\.?\d*$") <> 0
    end function

Por predefinição, as expressões regulares são “gulosas” (greedy). Este comportamento pode ser alterado com a instrução [RegexMinimal](./regexminimal.md).

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|            |                           |
|------------|---------------------------|
| 0.9.6.56 | Novo nesta versão |
| 1.99.99.53 | Acrescentada a posição inicial \< 0 |
