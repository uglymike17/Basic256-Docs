---
title: "Unit"
sidebar_label: "Unit"
---

## Unit (Função)

### Formato

**unit** ( [vetor](./arrays.md) )

devolve um [array](./arrays.md).

### Descrição

Devolve o mesmo vetor reduzido ao comprimento um — uma direção sem a distância. Cada elemento do vetor guardado no [array](./arrays.md) é dividido pelo comprimento do vetor, que é o que **[norm](./norm.md)** dá.

A resposta mantém a forma do vetor recebido, e todos os seus elementos são números decimais.

É disto que um programa precisa sempre que algo deve mover-se a uma velocidade fixa, por mais longe que esteja o destino: **unit** da distância entre dois pontos é um passo de exatamente um na direção do destino, por isso multiplicá-lo por uma velocidade avança essa distância e nada mais.

**unit** de um vetor sem comprimento — com todos os elementos a zero — é um erro, porque não há direção para devolver. Onde isso possa acontecer, verifique primeiro o comprimento com **[norm](./norm.md)**, ou apanhe o erro com [Try](./try.md).

### Exemplo

    u = unit({3,4})
    print u[0,0]; ","; u[0,1]
    print norm(u)

    # mover ball_x, ball_y três píxeis na direção de target_x, target_y
    gap = {target_x - ball_x, target_y - ball_y}
    if norm(gap) > 0 then
       step = unit(gap)
       ball_x = ball_x + step[0,0] * 3
       ball_y = ball_y + step[0,1] * 3
    end if

vai mostrar

    0.6,0.8
    1.0

### Erros

| Erro | Causa |
|----|----|
| 136 | O valor passado não é um array. |
| 139 | Um elemento do vetor nunca recebeu um valor. |
| 140 | O vetor não tem comprimento, por isso não tem direção. |

### Ver também

[Arrays](./arrays.md), [Cross](./cross.md), [Dot](./dot.md), [Norm](./norm.md), [Try](./try.md), [Vector Operators](./vectoroperators.md)

### Histórico

|         |                |
|---------|----------------|
| 2.2 | Novo nesta versão |
