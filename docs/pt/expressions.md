---
title: "Expressões"
sidebar_label: "Expressões"
---

## Expressões

Uma expressão pode ser vista como uma combinação de constantes (inteiras, decimais e strings), funções (da linguagem ou definidas pelo utilizador) e operadores que, ao ser avaliada, produz um único valor.

### Expressões numéricas

As expressões numéricas do BASIC-256 são de dois tipos: 1) inteiras e 2) decimais (de vírgula flutuante). Constroem-se usando [operadores aritméticos](./arithmeticoperators.md) e funções com [constantes numéricas](./numericconstants.md) e [variáveis](./variables.md).

#### Expressões inteiras

As expressões inteiras são expressões que devolvem um número inteiro.

Exemplos:

| Expressões inteiras |
|---------------------|
| 10                  |
| ABS(-2345)          |
| int(9.987)          |
| 5\*8                |

Os valores inteiros positivos também podem ser escritos em binário (base 2), octal (base 8) e hexadecimal (base 16). Os valores binários começam por 0b (0b1110 = 14), os octais por 0o (0o177 = 127) e os hexadecimais por 0x (0xff = 255).

#### Expressões decimais

As expressões que devolvem um número decimal, mesmo que termine em .0, chamam-se expressões decimais (de vírgula flutuante).

Exemplos:

| Expressões decimais |
|----------------------------|
| 3/7                        |
| float(56)                  |
| sin(2\*pi)                 |

Números decimais muito grandes ou muito pequenos também podem ser representados em notação científica E (acrescentada na versão 0.9.9.46). <https://pt.wikipedia.org/wiki/Nota%C3%A7%C3%A3o_cient%C3%ADfica>

| Notação científica E |                |
|-----------------------|----------------|
| Notação E             | Número decimal |
| 2e0                   | 2              |
| 3e2                   | 300            |
| 1.234e10              | 12340000000    |
| -5.3e4                | -53000         |
| 2e-1                  | 0.2            |
| 5.12e-9               | 0.00000000512  |

### Expressões string

As expressões string devolvem texto. Constroem-se com os [operadores de strings](./stringoperators.md) e as funções que devolvem texto, a partir de [constantes de string](./stringconstants.md) e de [variáveis](./variables.md). Veja [Expressões string](./stringexpressions.md).

### Expressões booleanas

As expressões booleanas respondem a uma pergunta de verdadeiro ou falso. Constroem-se com os [operadores de comparação](./comparisonoperators.md) e os [operadores lógicos](./logicaloperators.md). Não há um tipo booleano à parte: verdadeiro é o número 1 e falso é o número 0. Veja [Expressões booleanas](./booleanexpressions.md).

### Expressões regulares

As expressões regulares são apenas strings normais, mas com um formato próprio usado para procurar e substituir texto.
