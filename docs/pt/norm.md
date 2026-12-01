---
title: "Norm"
sidebar_label: "Norm"
---

## Norm (Função)

### Formato

**norm** ( [vetor](./arrays.md) )

devolve [expressão_decimal](./floatexpressions.md).

### Descrição

Devolve o comprimento de um vetor guardado num [array](./arrays.md) — a raiz quadrada da soma dos quadrados dos seus elementos, que é o mesmo que a raiz quadrada de **v [dot](./dot.md) v**.

Serve qualquer número de elementos, e a forma não interessa: os elementos são lidos pela ordem em que estão guardados, por isso uma linha, uma coluna ou o que [Mat Trn](./mat.md) devolver contam todos como vetores.

A resposta é sempre um número decimal, mesmo quando dá um valor inteiro, porque uma raiz quadrada só é um número inteiro por acaso.

**norm** dá o comprimento; **[unit](./unit.md)** dá a direção.

### Exemplo

    print norm({3,4})
    print norm({2,3,6})
    print norm({0,0,0})

    # um comprimento é a raiz quadrada do produto escalar de um vetor consigo próprio
    v = {1,2,3}
    print norm(v)
    print sqr(v dot v)

vai mostrar

    5.0
    7.0
    0.0
    3.74165738677
    3.74165738677

### Erros

| Erro | Causa |
|----|----|
| 136 | O valor passado não é um array. |
| 139 | Um elemento do vetor nunca recebeu um valor. |

### Ver também

[Arrays](./arrays.md), [Cross](./cross.md), [Dot](./dot.md), [Sqr](./sqr.md), [Unit](./unit.md), [Vector Operators](./vectoroperators.md)

### Histórico

|         |                |
|---------|----------------|
| 2.2 | Novo nesta versão |
