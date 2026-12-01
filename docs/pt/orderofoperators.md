---
title: "Ordem das operações"
sidebar_label: "Ordem das operações"
---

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
