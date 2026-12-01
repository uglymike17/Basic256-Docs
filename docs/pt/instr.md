---
title: "Instr"
sidebar_label: "Instr"
---

## Instr (Função)

### Formato

**instr** ( [expressão_string_palheiro](./stringexpressions.md) , [expressão_string_agulha](./stringexpressions.md) )\
**instr** ( [expressão_string_palheiro](./stringexpressions.md) , [expressão_string_agulha](./stringexpressions.md) , [expressão_início](./integerexpressions.md) )\
**instr** ( [expressão_string_palheiro](./stringexpressions.md) , [expressão_string_agulha](./stringexpressions.md) , [expressão_início](./integerexpressions.md) , [expressão_booleana](./booleanexpressions.md))

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Verifica se a string [expressão_string_agulha](./stringexpressions.md) está contida na string [expressão_string_palheiro](./stringexpressions.md). Se estiver, a função devolve a posição do primeiro carácter do primeiro sítio onde a [expressão_string_agulha](./stringexpressions.md) aparece. Caso contrário, devolve 0.

Pode, opcionalmente, indicar com a [expressão_início](./integerexpressions.md) a posição onde a pesquisa começa. Se o início for 1 ou maior, a pesquisa começa nesse carácter, a contar do princípio. Se o início for \< 0, a pesquisa começa no n-ésimo carácter a contar do fim. A pesquisa avança SEMPRE para a frente.

Uma [expressão_booleana](./booleanexpressions.md) opcional faz a pesquisa tratar as letras maiúsculas e minúsculas como iguais.

### Nota

As posições numa string começam em 1.

### Exemplo

    print instr("Hello", "lo")
    print instr("101,222,333",",",5)

vai mostrar

    4
    8

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|            |                           |
|------------|---------------------------|
| 0.9.6.55 | Novo nesta versão |
| 1.99.99.53 | Acrescentada a posição inicial \< 0 |
