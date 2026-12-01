---
title: "Operadores vetoriais"
sidebar_label: "Operadores vetoriais"
---

## Dot, Cross, Norm, Unit

### Formato

[vetorA](./arrays.md) **dot** [vetorB](./arrays.md)\
[vetorA](./arrays.md) **cross** [vetorB](./arrays.md)\
**norm** ( [vetor](./arrays.md) )\
**unit** ( [vetor](./arrays.md) )

### Descrição

Os operadores vetoriais fazem a aritmética de vetores com [arrays](./arrays.md) normais do BASIC-256. Não são um novo tipo de variável — um vetor é só um array com os números do vetor, criado com [Dim](./dim.md) ou escrito como uma [lista literal](./arrays.md).

    Velocity = {3, 4}          # um vetor bidimensional
    Facing = {0, 0, 1}         # um tridimensional

Um array é lido como uma simples lista dos seus elementos, pela ordem em que estão guardados, por isso uma linha, uma coluna ou o que [Mat Trn](./mat.md) devolver funcionam todos como vetores. Só o **número** de elementos tem de coincidir entre os dois lados — não a forma.

| Operador | Dá | Descrição |
|----|----|----|
| a **dot** b | um número | O produto escalar. Quanto é que os dois vetores apontam no mesmo sentido. |
| a **cross** b | um vetor, ou um número | O produto vetorial. Um vetor quando os dois lados têm três elementos; o único número que indica a rotação quando ambos têm dois. |
| **norm**(v) | um número | O comprimento do vetor. |
| **unit**(v) | um vetor | O mesmo vetor reduzido ao comprimento um. |

Os números inteiros continuam inteiros. O produto escalar de dois vetores de inteiros é um inteiro, exatamente como **a \* b** é para dois valores simples, e uma fração em qualquer lado torna a resposta uma fração. **norm** e **unit** são a exceção — uma raiz quadrada só é um número inteiro por acaso, por isso as suas respostas são sempre números decimais.

#### Dot

**a dot b** multiplica os dois vetores elemento a elemento e soma os resultados.

    print {1,2,3} dot {4,5,6}

mostra

    32

porque 1×4 + 2×5 + 3×6 é 32.

O produto escalar é o mesmo seja qual for a ordem em que se escreve, e é zero exatamente quando os dois vetores são perpendiculares. É também **norm**(a) × **norm**(b) × o cosseno do ângulo entre eles, que é a forma habitual de obter esse ângulo:

    cosine = (a dot b) / (norm(a) * norm(b))
    print degrees(acos(cosine))

Os dois vetores têm de ter o mesmo número de elementos. Serve qualquer número de elementos — dois, três ou cem.

#### Cross

**a cross b** em três dimensões dá o vetor perpendicular a ambos:

    c = {1,2,3} cross {4,5,6}
    print c[0,0]; ","; c[0,1]; ","; c[0,2]

mostra

    -3,6,-3

A resposta tem a forma do vetor da esquerda, por isso uma linha cruzada com qualquer coisa dá uma linha, e uma coluna dá uma coluna.

**a cross b** em duas dimensões dá um único número em vez de um vetor — o número que seria o terceiro elemento da resposta tridimensional:

    print {3,4} cross {5,6}

mostra

    -2

O sinal desse número diz para que lado rodam os dois vetores, que é a forma de um programa bidimensional calcular um binário (momento), um sentido de enrolamento, ou de que lado de uma reta fica um ponto. É zero quando os dois vetores são paralelos.

Um produto vetorial com um número de elementos diferente de dois ou três é um erro.

#### Norm

**norm**(v) é o comprimento do vetor — a raiz quadrada da soma dos quadrados dos seus elementos, que é o mesmo que a raiz quadrada de **v dot v**.

    print norm({3,4})

mostra

    5.0

Funciona com qualquer número de elementos, e a resposta é sempre um número decimal.

#### Unit

**unit**(v) é o mesmo vetor reduzido ao comprimento um, com a forma que tinha. É uma direção sem a distância, que é o que um programa quer sempre que algo deve mover-se a uma velocidade fixa, por mais longe que esteja o destino.

    u = unit({3,4})
    print u[0,0]; ","; u[0,1]

mostra

    0.6,0.8

Todos os elementos da resposta são números decimais. **unit** de um vetor sem comprimento — com todos os elementos a zero — é um erro, porque não há direção para devolver.

#### Ordem das operações

**cross** liga com mais força do que **dot**, e ambos ligam com mais força do que uma comparação, por isso os dois produtos triplos leem-se como se escrevem no papel, e um produto escalar pode ser comparado sem parênteses:

    a dot b cross c        é    a dot (b cross c)
    a cross b dot c        é    (a cross b) dot c
    if a dot b = 0 then    é    if (a dot b) = 0 then

Veja a [ordem das operações](./orderofoperators.md) para saber onde ficam entre os restantes.

### Exemplo

    # o ângulo entre dois vetores, e a direção perpendicular a ambos

    a = {1, 0, 0}
    b = {0, 1, 0}

    print "a dot b       = "; a dot b
    print "angle         = "; degrees(acos((a dot b) / (norm(a) * norm(b)))); " degrees"

    c = a cross b
    print "a cross b     = "; c[0,0]; ","; c[0,1]; ","; c[0,2]
    print "at right angles to a  "; (c dot a) = 0
    print "at right angles to b  "; (c dot b) = 0

    print "length of {3,4,12} = "; norm({3,4,12})

    u = unit({3, 4})
    print "unit of {3,4} = "; u[0,0]; ","; u[0,1]
    print "and its length = "; norm(u)

vai mostrar

    a dot b       = 0
    angle         = 90 degrees
    a cross b     = 0,0,1
    at right angles to a  1
    at right angles to b  1
    length of {3,4,12} = 13.0
    unit of {3,4} = 0.6,0.8
    and its length = 1.0

### Erros

Todos podem ser apanhados com [Try](./try.md) ou [OnError](./onerror.md).

| Erro | Causa |
|----|----|
| 136 | Um operando não é um array. |
| 137 | **dot** ou **cross** recebeu dois vetores com números de elementos diferentes. |
| 138 | **cross** recebeu vetores com um número de elementos diferente de dois ou três. |
| 139 | Um elemento do vetor nunca recebeu um valor. |
| 140 | **unit** recebeu um vetor de comprimento zero. |

### Um exemplo mais longo

O programa **Examples/Physics/VectorProducts.kbs**, que vem com o BASIC-256, mostra os quatro operadores, um de cada vez: o ângulo entre duas setas com **dot**, de que lado de uma reta fica um ponto com o **cross** bidimensional, uma bola que persegue o rato a velocidade constante com **unit**, e um triângulo a rodar, iluminado conforme a direção para onde está virado — que é **unit** do produto **cross** de duas das suas arestas, sombreado pelo seu produto **dot** com a luz.

### Ver também

[Comprimento de arrays](./arraylength.md), [Arrays](./arrays.md), [Dim](./dim.md), [Mat](./mat.md), [OnError](./onerror.md), [Operators](./operators.md), [Ordem das operações](./orderofoperators.md), [Sqr](./sqr.md), [Try](./try.md)

### Histórico

|         |                |
|---------|----------------|
| 2.2 | Novo nesta versão |
