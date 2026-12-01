---
title: "Operadores"
sidebar_label: "Operadores"
---

## Operadores

O que é uma operação e um operador…

#### Operadores aritméticos

Os operadores aritméticos são simplesmente as operações da matemática básica com números inteiros e decimais (de vírgula flutuante).

| Operadores aritméticos |  |  |  |
|----|----|----|----|
| Operador | Nome | Exemplo | Comentários |
| \+ | Adição | a + b | Soma dois valores numéricos. Se ambos forem inteiros, o resultado é inteiro. Se um ou ambos forem decimais, o resultado é decimal. Se um ou ambos os valores forem strings, o operador mais junta (concatena) as strings. |
| \- | Subtração | a - b | Subtrai dois valores numéricos. Se ambos forem inteiros e a operação não transbordar, é devolvido um inteiro; caso contrário, o resultado é um número decimal. |
| \* | Multiplicação | a \* b | Multiplica os dois números. Se ambos forem inteiros e a operação não transbordar, é devolvido um inteiro; caso contrário, o resultado é um número decimal. |
| / | Divisão | a / b | Devolve, como número decimal, quantas vezes b cabe em a. |
| \\ | Divisão inteira | a \\ b | Devolve quantas vezes inteiras b cabe em a. |
| % | Módulo | a % b | Devolve o resto da divisão inteira de a por b. |
| mod | Módulo | a mod b | Devolve o resto da divisão inteira de a por b. Forma por extenso de `%`. |

#### Operadores de strings

Os operadores de strings fazem uma operação chamada concatenação. Concatenar é juntar duas ou mais strings para formar uma string mais comprida. Veja [Operadores de strings](./stringoperators.md).

### Histórico

|         |                                              |
|---------|----------------------------------------------|
| 2.0.0.0 | Acrescentada a repetição de strings com o operador “\*”. |

#### Operadores de comparação

Os operadores de comparação comparam dois valores e devolvem um valor [booleano](./booleanconstants.md) (verdadeiro/falso). São usados sobretudo em instruções como [If](./if.md), [Case](./case.md) e [While](./while.md).

| Operadores de comparação |  |  |  |
|----|----|----|----|
| Operador | Nome | Exemplo | Comentários |
| = | Igual | a = b | Devolve verdadeiro se os dois valores forem iguais |
| \< | Menor que | a \< b |  |
| \> | Maior que | a \> b |  |
| \<= | Menor ou igual | a \<= b |  |
| \>= | Maior ou igual | a \>= b |  |
| \<\> | Diferente | a \<\> b |  |

#### Operadores lógicos

Os operadores lógicos trabalham com valores booleanos (verdadeiro/falso). Estes valores vêm muitas vezes de [constantes booleanas](./booleanconstants.md) e de [operadores de comparação](./comparisonoperators.md).

| Operadores lógicos |                               |         |          |
|-------------------|-------------------------------|---------|----------|
| Operador          | Nome                          | Exemplo | Comentários |
| NOT               | Negação lógica                | NOT a   |          |
| AND               | Conjunção lógica              | a AND b |          |
| OR                | Disjunção lógica              | a OR b  |          |
| XOR               | Disjunção lógica exclusiva    | a XOR b |          |

##### Not

Também conhecido como negação booleana.

|           |       |
|-----------|-------|
| not true  | false |
| not false | true  |

##### And

Também conhecido como produto booleano.

|                 |       |
|-----------------|-------|
| false and false | false |
| false and true  | false |
| true and false  | false |
| true and true   | true  |

##### Or

Também conhecido como soma booleana.

|                |       |
|----------------|-------|
| false or false | false |
| false or true  | true  |
| true or false  | true  |
| true or true   | true  |

##### Xor

O “ou” exclusivo. “Ou guardas o bolo XOR comes o bolo.”

|                 |       |
|-----------------|-------|
| false xor false | false |
| false xor true  | true  |
| true xor false  | true  |
| true xor true   | false |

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

#### Operadores bit a bit

Os operadores bit a bit só funcionam com valores inteiros longos (desde a 1.99.99.19) no intervalo de −9 223 372 036 854 775 808 a 9 223 372 036 854 775 807. Usar um número fora deste intervalo produz avisos, erros e/ou resultados inesperados.

| Operadores bit a bit |  |  |  |
|----|----|----|----|
| Operador | Nome | Exemplo | Comentários |
| ~ | Negação bit a bit | ~a |  |
| & | Conjunção bit a bit | a & b | Devolve os bits que estão ligados tanto no inteiro a como no inteiro b. Se um ou ambos os valores forem strings, o operador & junta-as numa só string. |
| \| | Disjunção bit a bit | a \| b | Devolve os bits do inteiro a ou do inteiro b. |
| \<\< | Deslocamento à esquerda | a \<\< b | Devolve os bits do inteiro a deslocados b posições para a esquerda. Cada posição duplica o valor. |
| \>\> | Deslocamento à direita | a \>\> b | Devolve os bits do inteiro a deslocados b posições para a direita. Cada posição reduz o valor a metade, descartando os bits que saem pelo fim. |

Um número de posições negativo desloca no sentido contrário, por isso `a << -2` dá o mesmo resultado que `a >> 2`. Deslocar 64 ou mais posições devolve 0. O deslocamento não estende o sinal, por isso `-8 >> 1` devolve um número positivo grande em vez de -4; um deslocamento à esquerda pode levar um bit para a posição do sinal e produzir um resultado negativo.

#### Operadores vetoriais

Os operadores vetoriais fazem a aritmética de vetores com [arrays](./arrays.md) normais. Um vetor é só um array de números — {x,y} em duas dimensões, {x,y,z} em três — e só o número de elementos tem de coincidir entre os dois lados, não a forma.

| Operadores vetoriais |  |  |  |
|----|----|----|----|
| Operador | Nome | Exemplo | Comentários |
| [dot](./dot.md) | Produto escalar | a dot b | Devolve um único número: os dois vetores multiplicados elemento a elemento e somados. É zero exatamente quando são perpendiculares. |
| [cross](./cross.md) | Produto vetorial | a cross b | Com três elementos cada, devolve o vetor perpendicular a ambos. Com dois elementos cada, devolve o único número que diz para que lado rodam. |
| [norm](./norm.md) | Comprimento do vetor | norm(v) | Devolve o comprimento do vetor. É sempre um número decimal. |
| [unit](./unit.md) | Vetor unitário | unit(v) | Devolve o mesmo vetor reduzido ao comprimento um — uma direção sem a distância. |

Com números inteiros à entrada, **dot** e **cross** dão um número inteiro à saída, tal como **a \* b**. Veja [Operadores vetoriais](./vectoroperators.md) para o quadro completo.

### Histórico

|         |                |
|---------|----------------|
| 2.2     | Novo nesta versão |

#### Ordem das operações

Os operadores são avaliados segundo um conjunto rigoroso de regras. A estas regras chama-se a “ordem das operações”.

| Ordem das operações |  |  |
|----|----|----|
| Nível | Operadores | Categoria/Descrição |
| 1 | ( ) | Agrupamento |
| 2 | ^ | Potência |
| 3 | \- ~ | Menos unário e negação bit a bit (NOT) |
| 4 | \* / \\ % mod | Multiplicação, divisão, divisão inteira e resto (mod) |
| 5 | \+ - | Adição/concatenação e subtração |
| 6 | \<\< \>\> | Deslocamento de bits à esquerda e à direita |
| 7 | & \| | E bit a bit e OU bit a bit |
| 8 | cross | Produto vetorial |
| 9 | dot | Produto escalar |
| 10 | \< \<= \> \>= = \<\> | Comparação (numérica e de strings) |
| 11 | NOT | Negação |
| 12 | AND | E lógico |
| 13 | OR XOR | OU lógico e OU exclusivo lógico |
| 14 | ; | Concatenação |

O operador de concatenação `;` liga com menos força do que todos os outros operadores, por isso `a ; b or c` é avaliado como `a ; (b or c)`. Use parênteses quando quiser dizer `(a ; b) or c`.

#### Ligações para páginas separadas

- [Operadores aritméticos](./arithmeticoperators.md)
- [Operadores de strings](./stringoperators.md)
- [Operadores de comparação](./comparisonoperators.md)
- [Operadores booleanos (lógicos)](./logicaloperators.md)
- [Operadores de variáveis](./variableoperators.md)
- [Operadores bit a bit](./bitwiseoperators.md)
- [Operadores vetoriais](./vectoroperators.md)
- [Ordem das operações](./orderofoperators.md)
