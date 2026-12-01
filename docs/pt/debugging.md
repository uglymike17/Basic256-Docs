---
title: "Depurar no IDE"
sidebar_label: "Depurar no IDE"
---

## Depurar no IDE

Quando um programa não faz o que esperas, o depurador do IDE deixa-te vê-lo a trabalhar. Executa o programa uma linha de cada vez, realça a linha que vai ser executada a seguir e mostra cada variável na janela de visualização de variáveis à medida que muda.

### O menu Executar

| Comando | Tecla | O que faz |
|---------------------------------------|-------------|--------------------------------------------------------|
| Executar | F5 | executa o programa normalmente |
| Depurar | Ctrl+F5 | inicia o programa no depurador, parado antes da primeira linha |
| Passo | F11 | executa uma linha e volta a parar |
| Executar até | Ctrl+F11 | continua até ao próximo ponto de paragem |
| Pausa | F6 | para um programa em execução na próxima linha a que chegar |
| Stop | Shift+F5 | termina o programa |
| Remover todos os pontos de paragem | | retira todos os pontos de paragem do programa |

Depurar, Passo, Executar até, Pausa e Stop também estão na barra de ferramentas principal.

### Pontos de paragem

Clica na faixa cinzenta ao lado do número de uma linha para pôr um ponto de paragem: aparece um ponto vermelho, e **Executar até** para mesmo antes de essa linha ser executada. Clica de novo no ponto para o retirar. Os pontos de paragem podem ser postos antes de uma execução e enquanto o depurador está parado, mas não durante uma execução normal.

### A janela de visualização de variáveis

**Ver ▸ Janela de visualização de variáveis** mostra-a. Cada variável tem uma linha com três colunas:

- **Nível - Nome**: o nível 0 é o programa principal. As variáveis de uma [Function](./function.md) ou de uma [Subroutine](./subroutine.md) têm nível 1, as de uma função chamada a partir dela nível 2, e assim por diante; desaparecem quando esta termina.
- **Ti**: **I** inteiro, **F** decimal, **S** string, **A** array, **M** map, **REF** uma variável passada com [Ref](./ref.md).
- **Valor**: um array mostra o seu tamanho, como [3] ou [10,4], e um map quantas chaves tem; clica na seta à frente para ver os elementos.

Para a janela continuar rápida, um array ou um map mostra os seus primeiros 1000 elementos, seguidos de uma linha que diz quantos há a mais, e uma string mostra os seus primeiros 1000 caracteres.

Durante uma execução normal a janela não é atualizada. A instrução [VariableWatch](./variablewatch.md) mostra lá uma variável enquanto o programa corre sem o depurador, o que dá jeito no ciclo de um jogo, onde andar passo a passo seria demasiado lento.

### Velocidade de depuração

**Editar ▸ Preferências** tem um controlo deslizante **Velocidade de depuração** no separador **Utilizador**. Decide como **Executar até** avança a caminho de um ponto de paragem. Em qualquer posição exceto no extremo **Rápido**, realça cada linha enquanto é executada e espera um pouco depois de cada uma, para poderes acompanhar o programa. No extremo **Rápido**, **Executar até** corre à velocidade máxima e a janela de visualização de variáveis é atualizada quando o programa para. É a definição a usar quando há muito trabalho antes de um ponto de paragem, como desenhar um fractal.

### Pausa

**Pausa** para um programa em execução na próxima linha a que chegar, quer tenha sido iniciado com **Executar** quer com **Depurar**. A partir daí é uma execução no depurador: a janela de visualização de variáveis enche-se com todas as variáveis, e podes avançar passo a passo, pôr pontos de paragem, executar até um deles ou parar. É a maneira mais rápida de descobrir onde um programa ficou preso num ciclo.

### Quando o programa para num erro

Numa execução no depurador, um erro não termina o programa de imediato. O programa para na linha do erro, que fica realçada, e a barra de estado indica que parou num erro, para poderes primeiro ver as variáveis que levaram a ele. Carrega em **Stop** para terminar a execução. Os erros apanhados com [Try](./try.md) ou [OnError](./onerror.md) são tratados como sempre, e uma execução normal continua a terminar num erro.

### Um programa que esconde o editor

Um programa pode esconder a janela de edição com [EditVisible](./editvisible.md) 0. Sempre que o depurador para, num ponto de paragem, depois de um passo, numa pausa ou num erro, a janela de edição volta a aparecer, com à vista a linha onde parou.

### Ficheiros incluídos

O depurador percorre apenas o programa principal. O código de um ficheiro trazido com [Include](./include.md) corre sem parar, também nos seus pontos de paragem, e uma **Pausa** só tem efeito quando o programa volta ao programa principal.

### Exemplo

Este programa devia mostrar a média de cinco notas, 79.8, mas mostra 17.6:

    scores = {72, 85, 90, 64, 88}
    for i = 0 to 4
       total = 0
       total = total + scores[i]
    next i
    print "Average: " + total / 5

Inicia-o com **Depurar** e carrega algumas vezes em **Passo** enquanto vês total na janela de visualização de variáveis. Em cada volta do ciclo, a linha 3 volta a pôr total a 0, por isso no fim só guarda a última nota, e 88 / 5 dá 17.6. Passar total = 0 para cima do for resolve o problema.

### Ver também

[Opções da linha de comandos](./commandline.md), [EditVisible](./editvisible.md), [Include](./include.md), [OnError](./onerror.md), [Ref](./ref.md), [Try](./try.md), [VariableWatch](./variablewatch.md)

### Disponibilidade

A pausa, a paragem num erro, Executar até à velocidade máxima e o regresso do editor quando o depurador para fazem parte do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256), e foram acrescentados no BASIC-256 2.4.
