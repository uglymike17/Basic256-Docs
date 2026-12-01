---
title: "Serialize"
sidebar_label: "Serialize"
---

## Serialize (Função)

### Formato

**serialize** ( [variável\[](./arrays.md)\] )\
**serialize** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )

devolve [expressão_string](./stringexpressions.md)

### Descrição

A instrução serialize cria uma string que codifica as dimensões, os tipos e os valores de um array. A função [Unserialize](./unserialize.md) recebe uma string “serializada” e devolve um array ou uma lista.

Muitas vezes, os programadores criam uma string serializada para poderem guardar os valores de um array num ficheiro de dados ou numa tabela de uma base de dados.

#### Formato do array serializado

A string que representa os dados do array é uma série de valores separados por dois pontos ‘:’. O primeiro valor é o número de linhas e o segundo o número de colunas. Um array unidimensional tem uma única linha (1), com o comprimento no segundo valor. Seguem-se os elementos do array. O primeiro carácter de cada valor é um byte marcador que define o tipo de dados (‘0’ - sem valor, ‘1’ - inteiro, ‘2’ - decimal e ‘3’ - string). Seguem-se os dados propriamente ditos. As strings são convertidas para hexadecimal, para que quaisquer caracteres Unicode ou especiais sejam guardados sem alterações. As strings devolvidas contêm APENAS ‘:’, ‘.’, ‘0’-‘9’ e ‘a’-‘f’.

O array {1,2,3,4,5.555,“six”} seria serializado como “1:6:11:12:13:14:25.555:3736978”, e o array {{1,2},{3,4}} como “2:2:11:12:13:14”.

### Exemplo

    dim a(3,4)
    a[0,0] = 0
    a[1,1] = 1
    a[2,2] = 2
    a[0,1] = 'string with "quotes"'
    a[1,2] = 1.234

    stuff = serialize(a[])
    print stuff

    dim c = unserialize(stuff)
    # o array c é uma cópia exata do array a

vai mostrar

    3:4:10:3737472696e672077697468202271756f74657322:0:0:0:11:21.234:0:0:0:12:0

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|            |                                               |
|------------|-----------------------------------------------|
| 1.99.99.66 | Novo nesta versão |
| 1.99.99.72 | Os \[\] passaram a ser obrigatórios ao passar uma variável array |
