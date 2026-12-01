---
title: "Pause"
sidebar_label: "Pause"
---

## Pause (Instrução)

### Formato

**pause** [expressão_numérica](./numericexpressions.md)\
**pause** ([expressão_numérica](./numericexpressions.md))

### Descrição

Suspende a execução durante o número de segundos indicado. O número de segundos pode ser decimal, por isso é possível uma precisão inferior ao segundo.

A espera é medida até um instante fixo, por isso **pause** nunca volta antes do tempo e é exata até cerca de um milissegundo. Nenhum computador dorme com exatidão — uma máquina ocupada pode sempre devolver o controlo ao programa um pouco tarde — mas o atraso não se acumula numa série de pausas, porque cada uma é contada a partir de quando começou e não de quando a anterior acabou.

Uma pausa igual ou inferior a zero não faz nada. Qualquer duração até um dia é respeitada.

Carregar no botão Stop termina logo um programa que está parado num **pause**, em vez de esperar que a pausa acabe.

Para dar o ritmo a um ciclo de desenho, use [FrameRate](./framerate.md) em vez de **pause**. **pause** espera *durante* um certo tempo, por isso um ciclo que termina com **pause** 1/60 leva o desenho de uma imagem *mais* um sexagésimo de segundo e corre sempre a menos de sessenta imagens por segundo. [FrameRate](./framerate.md) espera *até* ao momento da próxima imagem, o que tem em conta o tempo de desenho.

### Exemplo

    print "Starting the wait"
    pause 0.5
    print "Half a second later"

### Ver também

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [FrameRate](./framerate.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Msec](./msec.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Histórico

|         |                                                                       |
|---------|-----------------------------------------------------------------------|
| 2.2 | Espera até um instante fixo, por isso já não fica aquém do tempo pedido, e o botão Stop interrompe-a. |
