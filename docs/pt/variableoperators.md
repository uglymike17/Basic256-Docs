---
title: "Operadores de variáveis"
sidebar_label: "Operadores de variáveis"
---

#### Operadores de variáveis

A maior parte dos operadores trabalha com uma ou duas expressões (inteiros, decimais, strings e valores booleanos), mas há alguns operadores que trabalham especificamente com variáveis, arrays e elementos de arrays. Estes operadores mudam diretamente o valor guardado numa variável.

| Operadores de variáveis |  |  |  |
|----|----|----|----|
| Operador | Nome | Exemplo | Comentários |
| = | Atribuir um valor a uma variável | a = 9 |  |
|  |  | z = “Hola.” |  |
|  |  | q\$ = 9.9 |  |
| += | Somar a uma variável | a += 7 | O mesmo que a = a + 7 |
|  | Concatenar a uma variável | f += “.” | O mesmo que f = f + “.” |
| -= | Subtrair de uma variável | a -= 9 | O mesmo que a = a - 9 |
| \*= | Multiplicar uma variável | a \*= 2 | O mesmo que a = a \* 2 |
| /= | Dividir uma variável | a /= 8 | O mesmo que a = a / 8 |
| &= | E bit a bit numa variável | a &= 12 | O mesmo que a = a & 12. Se um dos valores não for um número, o & concatena, por isso s\$ &= "x" acrescenta a uma string. |
| ;= | Concatenar a uma variável | f\$ ;= 9 | O mesmo que f\$ = f\$ ; 9. Concatena sempre, convertendo os números em strings. |
| ++ | Incremento prefixo | ++a | Incrementa (soma um à) a variável e devolve o valor depois do incremento. (Só pode ser aplicado a variáveis numéricas ou elementos de arrays) |
| ++ | Incremento sufixo | a++ | Devolve o valor da variável e depois incrementa a variável de um para a próxima vez que for acedida. (Só pode ser aplicado a variáveis numéricas ou elementos de arrays) |
| – | Decremento prefixo | –a | Decrementa (subtrai um à) a variável e devolve o valor depois do decremento. (Só pode ser aplicado a variáveis numéricas ou elementos de arrays) |
| – | Decremento sufixo | a– | Devolve o valor da variável e depois decrementa a variável de um para a próxima vez que for acedida. (Só pode ser aplicado a variáveis numéricas ou elementos de arrays) |
| [fill](./fill.md) | Preencher array | a fill 99 | Preenche um array (previamente [dim](./dim.md)ensionado) com um único valor (pode ser uma expressão string ou numérica) |
