---
title: "Mat"
sidebar_label: "Mat"
---

## Mat Add, Mat Sub, Mat Mul, Mat Trn, Mat Inv (Instruções)

### Formato

**mat add** [destino](./variables.md) = [matrizA](./arrays.md) + [matrizB](./arrays.md)\
**mat add** [destino](./variables.md) = [matrizA](./arrays.md) + [número](./numericexpressions.md)\
**mat sub** [destino](./variables.md) = [matrizA](./arrays.md) - [matrizB](./arrays.md)\
**mat sub** [destino](./variables.md) = [matrizA](./arrays.md) - [número](./numericexpressions.md)\
**mat mul** [destino](./variables.md) = [matrizA](./arrays.md) \* [matrizB](./arrays.md)\
**mat mul** [destino](./variables.md) = [matrizA](./arrays.md) \* [número](./numericexpressions.md)\
**mat trn** [destino](./variables.md) = [matrizA](./arrays.md)\
**mat inv** [destino](./variables.md) = [matrizA](./arrays.md)

O espaço no nome da instrução é opcional, por isso **matadd** e **mat add** são a mesma instrução.

### Descrição

As instruções **mat** fazem aritmética com [arrays](./arrays.md) inteiros de uma só vez. Não são um novo tipo de variável — as matrizes são arrays normais do BASIC-256, criados com [Dim](./dim.md) e lidos com parênteses retos, como qualquer outro array.

Um array é lido como **linhas por colunas**, tal como o [Dim](./dim.md) o escreve. Assim,

    dim Position(200,2)

é uma matriz de 200 linhas e 2 colunas:

    x1    y1
    x2    y2
    ...
    x200  y200

[a\[?,\]](./arraylength.md) dá o número de linhas e [a\[,?\]](./arraylength.md) o número de colunas. Um array unidimensional, **dim** a(10), conta como uma linha de dez colunas.

O destino não precisa de existir antes, nem de ter a forma certa — recebe a forma da resposta. O destino pode também ser uma das origens, por isso **mat add** Position = Position + Velocity é permitido e faz o que diz.

Os números inteiros continuam inteiros. Somar duas matrizes de inteiros dá uma matriz de inteiros, exatamente como **a + b** faz para dois valores simples, e uma fração em qualquer das matrizes torna a resposta uma fração. A única exceção é **mat inv**, cuja resposta é sempre um número decimal.

#### Mat Add e Mat Sub

Somam ou subtraem elemento a elemento. As duas matrizes têm de ter o mesmo número de linhas e o mesmo número de colunas.

    mat add C = A + B

|                 |     |                   |     |                   |
|-----------------|-----|-------------------|-----|-------------------|
| A =             |     | B =               |     | C =               |
| 1&nbsp;&nbsp;2  |  +  | 10&nbsp;&nbsp;20  |  =  | 11&nbsp;&nbsp;22  |
| 3&nbsp;&nbsp;4  |     | 30&nbsp;&nbsp;40  |     | 33&nbsp;&nbsp;44  |

Quando o segundo operando é um único número em vez de uma matriz, esse número é somado a (ou subtraído de) todos os elementos.

    mat add C = A + 100
    mat sub C = A - offset

#### Mat Mul

**mat mul** é o produto de matrizes dos matemáticos, e não uma multiplicação elemento a elemento. A primeira matriz tem de ter tantas colunas quantas as linhas da segunda, e a resposta tem as linhas da primeira e as colunas da segunda.

    mat mul C = A * B

|                 |     |                 |     |                   |
|-----------------|-----|-----------------|-----|-------------------|
| A =             |  \* | B =             |  =  | C =               |
| 1&nbsp;&nbsp;2  |     | 5&nbsp;&nbsp;6  |     | 19&nbsp;&nbsp;22  |
| 3&nbsp;&nbsp;4  |     | 7&nbsp;&nbsp;8  |     | 43&nbsp;&nbsp;50  |

Um vetor é simplesmente uma matriz com uma coluna, por isso uma matriz de 3 por 3 multiplicada por um vetor de 3 por 1 dá um vetor de 3 por 1.

Quando o segundo operando é um único número, todos os elementos são multiplicados por ele.

    mat mul C = A * 2

#### Mat Trn

Transposta. A linha r, coluna c da resposta é a linha c, coluna r da origem, por isso uma matriz de n por m passa a uma matriz de m por n.

    mat trn T = Position

|                 |     |                          |
|-----------------|-----|--------------------------|
| Position =      |     | T =                      |
| 1&nbsp;&nbsp;2  |     | 1&nbsp;&nbsp;3&nbsp;&nbsp;5 |
| 3&nbsp;&nbsp;4  |     | 2&nbsp;&nbsp;4&nbsp;&nbsp;6 |
| 5&nbsp;&nbsp;6  |     |                          |

#### Mat Inv

A inversa de uma matriz quadrada — a matriz que, multiplicada pela original, dá a matriz identidade. É calculada por eliminação de Gauss com pivotagem parcial, por isso é tão exata quanto a aritmética decimal permite.

    mat inv Inverse = Transformation

A matriz tem de ser quadrada e não pode ser singular. Uma matriz singular (que não tem inversa) é comunicada como erro, em vez de ser preenchida com números sem sentido.

### Erros

|                                                             |                                                    |
|-------------------------------------------------------------|----------------------------------------------------|
| As duas matrizes não têm as mesmas linhas e colunas          | **mat add**, **mat sub**                            |
| A primeira matriz tem um número de colunas diferente do número de linhas da segunda | **mat mul**                  |
| A matriz não é quadrada                                      | **mat inv**                                        |
| A matriz é singular e não tem inversa                        | **mat inv**                                        |
| Uma origem é um valor simples em vez de um array             | todas                                              |
| Um elemento de uma origem nunca recebeu um valor             | todas                                              |

Todos podem ser apanhados com [Try/Catch](./try.md) ou [OnError](./onerror.md).

### Exemplo

    dim A(2,2)
    A[0,0] = 1 : A[0,1] = 2
    A[1,0] = 3 : A[1,1] = 4

    dim B(2,2)
    B[0,0] = 5 : B[0,1] = 6
    B[1,0] = 7 : B[1,1] = 8

    mat add C = A + B
    print "A + B     " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat sub C = B - A
    print "B - A     " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat mul C = A * B
    print "A * B     " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat mul C = A * 10
    print "A * 10    " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat trn C = A
    print "transpose " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat inv C = A
    print "inverse   " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat mul C = A * C
    print "A * A-1   " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

mostra

    A + B     6 8 10 12
    B - A     4 4 4 4
    A * B     19 22 43 50
    A * 10    10 20 30 40
    transpose 1 3 2 4
    inverse   -2.0 1.0 1.5 -0.5
    A * A-1   1.0 0.0 0.0 1.0

### Exemplo - um sistema de partículas

É para isto que serve **mat**. Duzentas partículas são guardadas em duas matrizes, uma linha por partícula: Position guarda um x e um y, Velocity guarda um dx e um dy, e Acceleration guarda a força sobre cada uma. Todo o passo de física das duzentas partículas são duas instruções, sem nenhum ciclo [For](./for.md). O único ciclo que resta em cada imagem é o que desenha.

    N = 200
    W = 500
    H = 500
    R = 2

    graphsize W, H
    fastgraphics

    dim Position(N,2)
    dim Velocity(N,2)
    for i = 0 to N-1
       Position[i,0] = int(rand * W)
       Position[i,1] = int(rand * H)
       Velocity[i,0] = rand * 10 - 5
       Velocity[i,1] = rand * 10 - 5
    next i

    # a gravidade, como uma força sobre cada partícula
    dim Acceleration(N,2)
    for i = 0 to N-1
       Acceleration[i,0] = 0
       Acceleration[i,1] = 0.06
    next i

    # uma matriz de transformação que roda uma direção 3 graus, e a
    # matriz que desfaz essa rotação
    ANGLE = radians(3)
    dim Spin(2,2)
    Spin[0,0] = cos(ANGLE)  : Spin[0,1] = sin(ANGLE)
    Spin[1,0] = -sin(ANGLE) : Spin[1,1] = cos(ANGLE)
    dim Unspin(2,2)
    mat inv Unspin = Spin

    frame = 0
    while true

       # a física: 200 partículas, duas instruções, nenhum ciclo
       mat add Velocity = Velocity + Acceleration
       mat add Position = Position + Velocity

       # e uma multiplicação de matrizes roda as 200 direções de uma vez
       swirl = frame % 300
       if swirl < 40 then mat mul Velocity = Velocity * Spin
       if swirl >= 150 and swirl < 190 then mat mul Velocity = Velocity * Unspin

       # o ressalto precisa de uma resposta diferente para cada partícula, que é a
       # única coisa que uma operação de matrizes não pode dar -- mas tudo o que
       # sobra é um teste e uma troca de sinal
       for i = 0 to N-1
          if Position[i,0] < R then Position[i,0] = R : Velocity[i,0] = abs(Velocity[i,0])
          if Position[i,0] > W-R then Position[i,0] = W-R : Velocity[i,0] = -abs(Velocity[i,0])
          if Position[i,1] < R then Position[i,1] = R : Velocity[i,1] = abs(Velocity[i,1])
          if Position[i,1] > H-R then Position[i,1] = H-R : Velocity[i,1] = -abs(Velocity[i,1]) * 0.92
       next i

       clg
       color rgb(40,120,255)
       for i = 0 to N-1
          circle Position[i,0], Position[i,1], R
       next i
       refresh

       frame = frame + 1
       pause 0.01
    end while

desenha\
![Mat](@site/static/img/wiki/mat.png)

O que interessa não é o programa ser mais curto. É a aritmética acontecer dentro do BASIC-256, em vez de uma instrução interpretada de cada vez, por isso as mesmas duas linhas custam mais ou menos o mesmo, quer haja duzentas partículas quer duas mil. Dê a cada linha de Acceleration um valor diferente e cada partícula passa a ter a sua própria força, sem mudar o ciclo.

O programa vem com o BASIC-256 como **Examples/Simulations/MatrixParticles.kbs**.

### Ver também

[ArrayBase](./arraybase.md), [Comprimento de arrays](./arraylength.md), [Arrays](./arrays.md), [Cross](./cross.md), [Dim](./dim.md), [Dot](./dot.md), [Norm](./norm.md), [OnError](./onerror.md), [Redim](./redim.md), [Try](./try.md), [Unit](./unit.md), [Vector Operators](./vectoroperators.md)

### Histórico

|         |                |
|---------|----------------|
| 2.1.2 | Novo nesta versão |
