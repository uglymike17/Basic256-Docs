---
title: "Operadores bit a bit"
sidebar_label: "Operadores bit a bit"
---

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

Os dois operadores de deslocamento ligam com mais força do que `&` e `|`, mas com menos força do que `+` e `-`, por isso `a + b << c` significa `(a + b) << c`. Veja a [ordem das operações](./orderofoperators.md).

Um número de posições negativo desloca no sentido contrário, por isso `a << -2` dá o mesmo resultado que `a >> 2`. Deslocar 64 ou mais posições devolve 0.

O deslocamento atua sobre o padrão de bits do valor e não estende o sinal. Um deslocamento à direita nunca arrasta o bit de sinal, por isso `-8 >> 1` devolve um número positivo grande em vez de -4 — use `\` ([divisão inteira](./arithmeticoperators.md)) quando quiser reduzir a metade mantendo o sinal. Um deslocamento à esquerda pode levar um bit para a posição do sinal e produzir um resultado negativo.
