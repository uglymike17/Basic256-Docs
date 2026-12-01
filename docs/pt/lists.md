---
title: "Listas"
sidebar_label: "Listas"
---

## Listas de array - valores em 1 e 2 dimensões

Uma lista de array é um conjunto unidimensional de valores separados por vírgulas e entre chavetas { }, ou uma lista de listas de array com dados em duas dimensões. Pode usar listas de array em muitas instruções que esperam arrays, e também para criar arrays sem a instrução dim.

As funções [Explode](./explode.md) e [Explodex](./explodex.md) também devolvem uma lista, que pode ser usada em qualquer sítio onde as listas são permitidas.

### Exemplo

    words = {"how","now","brown","cow"}
    for n = 0 to words[?]-1
     print words[n]
    next n

    sound {{200,200},{400,300},{200,200}}

### Escrever uma lista em várias linhas

Uma lista pode ocupar as linhas que forem precisas para se ler bem. Dentro das chavetas { }, o fim de uma linha não termina a instrução, por isso as linhas de uma lista bidimensional podem ser escritas uma por linha. As próprias chavetas podem ficar em linhas só para elas, e as linhas em branco entre as linhas da lista são ignoradas.

    level = {{1,1,1,1,1},
             {1,0,0,0,1},
             {1,0,2,0,1},
             {1,1,1,1,1}}

Também se pode escrever um [comentário](./rem.md) dentro das chavetas, para anotar as linhas à medida que são escritas.

    grid = {              # os seis primeiros números inteiros
       # a linha de cima
       {1,2,3},
       # e a linha de baixo
       {4,5,6}
    }

O mesmo se aplica a uma [lista de map](./maplist.md).

### Histórico

|  |  |
|----|----|
| 1.99.99.55 | Acrescentadas as listas bidimensionais |
| 2.0.0.0 | Esclarecida a diferença entre lista de valores (array) e [lista de map - chaves e valores](./maplist.md) |
| 2.1.2 | As listas podem ser escritas em várias linhas, com comentários dentro das chavetas |
