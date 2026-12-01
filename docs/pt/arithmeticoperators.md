---
title: "Operadores aritméticos"
sidebar_label: "Operadores aritméticos"
---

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

### Histórico

|         |                                             |
|---------|---------------------------------------------|
| 2.0.0.0 | Acrescentado o alias “mod” para o módulo. |
| 2.2 | “mod” pode ser escrito com maiúsculas ou minúsculas. |
