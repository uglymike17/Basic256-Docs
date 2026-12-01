---
title: "Framerate"
sidebar_label: "Framerate"
---

## FrameRate (Instrução)

### Formato

**framerate** [expressão_numérica](./numericexpressions.md)\
**framerate** ( [expressão_numérica](./numericexpressions.md) )

### Descrição

Mantém o ciclo onde está escrita a um número fixo de imagens (frames) por segundo.

**framerate** espera até ao momento em que a próxima imagem *deve* começar, e não durante um tempo fixo. O tempo que o ciclo já gastou a desenhar é descontado da espera em vez de lhe ser somado, por isso a taxa que pede é a taxa que obtém, por mais pesada que seja a cena e por mais rápido que seja o computador. Um programa escrito numa máquina rápida mantém a velocidade numa lenta, e só fica mais lento quando uma única imagem demora mesmo mais do que a sua parte de um segundo.

Escreva-a uma vez no ciclo, normalmente junto a [Refresh](./refresh.md):

    fastgraphics
    while true
       clg
       gosub draw
       refresh
       framerate 60
    end while

O primeiro **framerate** de uma execução não espera — põe o relógio a andar. Todos os seguintes esperam pela sua vez.

Se uma imagem se atrasar, ou seja, demorar mais do que um a dividir pela taxa, **framerate** não tenta recuperar o tempo com uma série de imagens curtas a seguir. Recomeça a contar a partir do momento em que a imagem lenta terminou, por isso uma imagem pesada custa uma imagem pesada e nada mais.

**framerate 0** tira o limite e esquece a contagem do tempo, por isso um **framerate** *n* posterior recomeça a partir desse ponto. Uma taxa igual ou inferior a zero significa sempre sem limite.

A taxa não precisa de ser um número inteiro e pode ser mudada enquanto o programa corre. Uma taxa maior do que o ciclo consegue atingir simplesmente não tem efeito: **framerate** define um máximo, não consegue tornar rápido um ciclo lento.

Tal como [Pause](./pause.md), a espera termina logo se carregar no botão Stop.

**framerate** não serve só para desenhar. Qualquer ciclo que deva correr a um ritmo constante — ler uma porta, avançar uma simulação, mostrar um ecrã — a pode usar.

### FrameRate ou Pause?

[Pause](./pause.md) espera **durante** um certo tempo. **framerate** espera **até** um certo momento. Num ciclo, é essa toda a diferença:

    pause 1/60          # o desenho de uma imagem MAIS um sexagésimo de segundo
    framerate 60        # um sexagésimo de segundo CONTANDO com o desenho

Por isso, um ciclo que termina com **pause** 1/60 corre sempre a menos de sessenta por segundo, e ainda mais devagar à medida que o desenho cresce. Use [Pause](./pause.md) quando quer esperar um tempo fixo, e **framerate** quando quer que um ciclo corra a um ritmo fixo.

### Exemplo

    # sessenta imagens a trinta por segundo devem demorar dois segundos,
    # mesmo que cada imagem tenha trabalho dentro
    framerate 30
    start = msec
    for frame = 1 to 60
       pause 0.005                  # faz as vezes do desenho
       framerate 30
    next frame
    print "60 frames took " + ((msec - start) / 1000) + " seconds"

    start = msec
    for frame = 1 to 60
       pause 0.005
       pause 1 / 30                 # o mesmo ciclo, com o ritmo dado por pause
    next frame
    print "with pause 1/30 instead: " + ((msec - start) / 1000) + " seconds"

vai mostrar algo parecido com

    60 frames took 2.0 seconds
    with pause 1/30 instead: 2.384 seconds

Os cinco milissegundos de trabalho de cada imagem são descontados da espera no primeiro ciclo e somados a ela no segundo.

### Ver também

[Clg](./clg.md), [FastGraphics](./fastgraphics.md), [Graphsize](./graphsize.md), [Msec](./msec.md), [Pause](./pause.md), [Refresh](./refresh.md)

### Histórico

|         |                |
|---------|----------------|
| 2.2 | Novo nesta versão |
