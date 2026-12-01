---
title: "Expressões string"
sidebar_label: "Expressões string"
---

## Expressões string

Uma expressão string é uma expressão cujo valor é texto. Constrói-se a partir de [constantes de string](./stringconstants.md), [variáveis](./variables.md), dos [operadores de strings](./stringoperators.md) e das muitas funções que devolvem texto.

### Escrever o próprio texto

Uma constante string pode ser escrita entre aspas ou entre plicas. Uma constante não pode conter o carácter de aspas que a abriu nem passar do fim da linha, por isso é o segundo tipo de aspas que permite pôr um carácter de aspas dentro do texto:

    print "it's a nice day"
    print 'she said "hello"'

mostra

    it's a nice day
    she said "hello"

### Juntar texto

Há quatro operadores que constroem strings mais compridas. A tabela completa está na página [Operadores de strings](./stringoperators.md); o que interessa ao ler uma expressão é que três deles fazem dois trabalhos diferentes:

|  |  |
|----|----|
| Operador | O que faz |
| ; | Junta sempre. Os números são primeiro convertidos em texto. |
| \+ | Junta quando um dos lados é uma string, soma quando os dois lados são números. |
| & | Junta quando um dos lados é uma string, faz o E dos bits quando os dois lados são números. |
| \* | Repete uma string um certo número de vezes. |

A decisão é tomada pelo **tipo** de cada valor, e não pelo seu aspeto. Uma string de algarismos continua a ser uma string:

    print 12 + 3
    print "12" + 3
    a = "12" ; 3
    print a

mostra

    15
    123
    123

A repetição funciona com a string à esquerda e o número de vezes à direita. Escrito ao contrário, é uma multiplicação e o texto conta como zero:

    print "ab" * 3

mostra

    ababab

Um número de repetições igual ou inferior a zero dá uma string vazia.

### Números convertidos em texto

Quando um número é juntado a uma string, é convertido exatamente como [String](./string.md) o converteria, respeitando o número de casas decimais definido nas Preferências (doze por predefinição), por isso um valor calculado pode não aparecer com todos os algarismos que tem.

### Que comprimento pode ter uma string

Uma string pode ter até 16777216 caracteres. Uma operação que produziria uma string mais comprida dá um erro, e o resultado é cortado nesse comprimento.

### Comparar texto

Comparar duas strings com =, \<\>, \<, \>, \<= ou \>= dá uma resposta verdadeira ou falsa, e não texto; as regras, incluindo o que acontece quando se compara uma string com um número, estão na página [Expressões booleanas](./booleanexpressions.md).

### Funções que devolvem texto

[Chr](./chr.md), [Implode](./implode.md), [Left](./left.md), [Lower](./lower.md), [Ltrim](./ltrim.md), [Mid](./mid.md), [Replace](./replace.md), [Right](./right.md), [Rtrim](./rtrim.md), [String](./string.md), [ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToRadix](./toradix.md), [Trim](./trim.md) e [Upper](./upper.md) devolvem todas uma string. [Instr](./instr.md), [Length](./length.md) e [Asc](./asc.md) recebem strings mas devolvem um número.

Algumas funções de strings aceitam uma [expressão regular](./regularexpressions.md) em vez de texto simples para procurar.

### Ver também

[Asc](./asc.md), [Boolean Expressions](./booleanexpressions.md), [Chr](./chr.md), [Expressions](./expressions.md), [Explode](./explode.md), [Instr](./instr.md), [IsNumeric](./isnumeric.md), [Left](./left.md), [Length](./length.md), [Mid](./mid.md), [Print](./print.md), [Regular Expressions](./regularexpressions.md), [Right](./right.md), [String](./string.md), [String Constants](./stringconstants.md), [String Operators](./stringoperators.md), [Variables](./variables.md)

### Disponibilidade

Existia no BASIC-256 mas nunca tinha sido descrito — esta página estava vazia. Escrita a partir do código-fonte do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
