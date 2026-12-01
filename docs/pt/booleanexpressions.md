---
title: "Expressões booleanas"
sidebar_label: "Expressões booleanas"
---

## Expressões booleanas

Uma expressão booleana é uma expressão que responde a uma pergunta de verdadeiro ou falso.

O BASIC-256 não tem um tipo booleano à parte. Verdadeiro é o número inteiro **1** e falso é o número inteiro **0** (veja [Constantes booleanas](./booleanconstants.md)), por isso uma expressão booleana é uma expressão inteira cujo valor é um desses dois. A resposta pode, portanto, ser guardada numa variável, mostrada ou até somada.

    print 3 > 2
    print 3 = 2
    print (3 > 2) + (4 > 3)

mostra

    1
    0
    2

As expressões booleanas constroem-se com [operadores de comparação](./comparisonoperators.md), [operadores lógicos](./logicaloperators.md), as constantes **true** e **false**, e qualquer função que responda a uma pergunta de verdadeiro ou falso, como [Exists](./exists.md) ou [IsNumeric](./isnumeric.md).

### Quando um valor conta como verdadeiro

Em qualquer sítio onde se espera um valor verdadeiro ou falso — num [If](./if.md), num [While](./while.md) ou num [Until](./do.md), ou de qualquer lado de NOT, AND, OR e XOR — pode usar-se qualquer valor. É avaliado assim:

|  |  |
|----|----|
| Valor | Conta como |
| Um número inteiro | Verdadeiro quando não é zero. |
| Um número decimal | Verdadeiro quando difere de zero mais de 0.00000001. Um número mais pequeno, como 0.000000001, conta como **falso**. |
| Uma string | Verdadeira quando não está vazia. Qualquer string não vazia é verdadeira, incluindo “0” e “false”. |
| Uma variável a que nunca foi atribuído um valor | Falso. |
| Um array ou um map | Não é permitido. O programa para com “Unable to convert to a Boolean”. |

### Como se comparam dois valores

O que uma comparação compara realmente depende dos tipos dos dois valores:

|  |  |
|----|----|
| Os dois valores | São comparados |
| Dois números inteiros | Exatamente. |
| Duas strings | Carácter a carácter, pelos códigos dos caracteres. A comparação distingue maiúsculas de minúsculas e “Z” vem antes de “a”. |
| Qualquer outra combinação | Como números decimais, e contam como iguais quando não diferem mais de 0.00000001. |

A última linha também cobre uma string comparada com um número: a string é primeiro convertida num número, e uma string que não é um número conta como 0 e dá o aviso “Unable to convert to a number”.

    print "10" = 10
    print "abc" < "abd"
    print "Z" < "a"
    print 0.1 + 0.2 = 0.3

mostra

    1
    1
    1
    1

A última linha não é o que a maioria das linguagens de programação dá. Em aritmética binária, 0.1 + 0.2 não é exatamente 0.3, mas a diferença é muito menor do que 0.00000001, por isso o BASIC-256 considera os dois iguais.

### Os dois lados são sempre avaliados

AND e OR não param a meio. Os dois lados são calculados antes de o operador ser aplicado, mesmo quando o lado esquerdo já decidiu a resposta. Por isso, uma chamada de função à direita de um AND acontece sempre.

### Não é o mesmo que os operadores bit a bit

NOT, AND, OR e XOR trabalham com a verdade de um valor inteiro. Os [operadores bit a bit](./bitwiseoperators.md) trabalham com os bits individuais de um número. Não são intercambiáveis:

    print 6 and 3
    print 6 & 3

mostra

    1
    2

Seis e três são ambos diferentes de zero, por isso ambos são verdadeiros e “6 and 3” é verdadeiro. Os bits de seis (110) e de três (011) só têm um bit em comum, por isso “6 & 3” é dois.

### Ver também

[Bitwise Operators](./bitwiseoperators.md), [Boolean Constants](./booleanconstants.md), [Case](./case.md), [Comparison Operators](./comparisonoperators.md), [Do / Until](./do.md), [Expressions](./expressions.md), [If](./if.md), [IsNumeric](./isnumeric.md), [Logical Operators](./logicaloperators.md), [String Expressions](./stringexpressions.md), [Variables](./variables.md), [While](./while.md)

### Disponibilidade

Existia no BASIC-256 mas nunca tinha sido descrito — esta página estava vazia. Escrita a partir do código-fonte do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
