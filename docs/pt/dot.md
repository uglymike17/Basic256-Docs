---
title: "Dot"
sidebar_label: "Dot"
---

## Dot (Operador)

### Formato

[vetorA](./arrays.md) **dot** [vetorB](./arrays.md)

devolve [expressão_decimal](./floatexpressions.md) ou [expressão_inteira](./integerexpressions.md), conforme o tipo dos elementos.

### Descrição

Devolve o produto escalar de dois vetores — os dois [arrays](./arrays.md) multiplicados elemento a elemento e somados. É zero exatamente quando os dois vetores são perpendiculares.

Os dois vetores têm de ter o mesmo número de elementos, mas não precisam de ter a mesma forma: uma linha, uma coluna ou o que [Mat Trn](./mat.md) devolver contam todos como vetores, porque os elementos são lidos pela ordem em que estão guardados.

Se todos os elementos dos dois vetores forem números inteiros, a resposta é um número inteiro; uma fração em qualquer lado torna a resposta uma fração.

**dot** liga com mais força do que uma comparação e com menos força do que **[cross](./cross.md)**, por isso `a dot b cross c` é `a dot (b cross c)` e `a dot b = 0` é `(a dot b) = 0`.

### Exemplo

    print {1,2,3} dot {4,5,6}
    print {3,4} dot {3,4}

    # o cosseno do ângulo entre dois vetores
    a = {1,0}
    b = {0,1}
    print (a dot b) / (norm(a) * norm(b))

vai mostrar

    32
    25
    0

### Erros

| Erro | Causa |
|----|----|
| 136 | Um operando não é um array. |
| 137 | Os dois vetores têm números de elementos diferentes. |
| 139 | Um elemento do vetor nunca recebeu um valor. |

### Ver também

[Arrays](./arrays.md), [Cross](./cross.md), [Mat](./mat.md), [Norm](./norm.md), [Unit](./unit.md), [Vector Operators](./vectoroperators.md)

### Histórico

|         |                |
|---------|----------------|
| 2.2 | Novo nesta versão |
