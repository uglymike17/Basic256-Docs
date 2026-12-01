---
title: "Cross"
sidebar_label: "Cross"
---

## Cross (Operador)

### Formato

[vetorA](./arrays.md) **cross** [vetorB](./arrays.md)

devolve um [array](./arrays.md) quando os dois vetores têm três elementos, e uma [expressão_decimal](./floatexpressions.md) ou [expressão_inteira](./integerexpressions.md) quando ambos têm dois.

### Descrição

Devolve o produto vetorial de dois vetores guardados em [arrays](./arrays.md).

Quando os dois vetores têm **três** elementos, a resposta é o vetor perpendicular a ambos, e tem a forma do vetor da esquerda — uma linha dá uma linha, uma coluna dá uma coluna.

Quando os dois vetores têm **dois** elementos, a resposta é um único número: o que seria o terceiro elemento da resposta tridimensional. O seu sinal diz para que lado rodam os dois vetores, que é a forma de um programa bidimensional calcular um binário (momento), um sentido de enrolamento, ou de que lado de uma reta fica um ponto. É zero quando os dois vetores são paralelos.

Os dois vetores têm de ter o mesmo número de elementos, e esse número tem de ser dois ou três. Se todos os elementos de ambos forem números inteiros, a resposta é feita de números inteiros.

**cross** liga com mais força do que **[dot](./dot.md)**, por isso `a cross b dot c` é `(a cross b) dot c` e `a dot b cross c` é `a dot (b cross c)`.

### Exemplo

    c = {1,2,3} cross {4,5,6}
    print c[0,0]; ","; c[0,1]; ","; c[0,2]
    print c dot {1,2,3}

    print {3,4} cross {5,6}
    print {2,4} cross {1,2}

vai mostrar

    -3,6,-3
    0
    -2
    0

O zero da segunda linha mostra que o produto vetorial é perpendicular aos vetores que o geraram, e o zero da última vem de dois vetores paralelos.

### Erros

| Erro | Causa |
|----|----|
| 136 | Um operando não é um array. |
| 137 | Os dois vetores têm números de elementos diferentes. |
| 138 | Os vetores têm um número de elementos diferente de dois ou três. |
| 139 | Um elemento do vetor nunca recebeu um valor. |

### Ver também

[Arrays](./arrays.md), [Dot](./dot.md), [Mat](./mat.md), [Norm](./norm.md), [Unit](./unit.md), [Vector Operators](./vectoroperators.md)

### Histórico

|         |                |
|---------|----------------|
| 2.2 | Novo nesta versão |
