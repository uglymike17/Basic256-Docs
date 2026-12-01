---
title: "Expressões numéricas"
sidebar_label: "Expressões numéricas"
---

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
