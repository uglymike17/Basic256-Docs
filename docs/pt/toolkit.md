---
title: "Toolkit de interface gráfica"
sidebar_label: "Toolkit de interface gráfica"
---

## Toolkit de interface gráfica

`toolkit.kbs` é um [módulo](./modules.md) que vem com o BASIC-256. Desenha na área de gráficos elementos de interface ao estilo clássico — botões, caixas de verificação, botões de opção, cursores deslizantes, caixas numéricas, separadores, caixas de grupo, campos de desenho e campos de texto de uma linha — para que um programa possa oferecer um painel de controlo conhecido em vez de pedir ao utilizador que escreva números em [Input](./input.md).

Inclui-se num programa com uma só linha:

    include "toolkit.kbs"

Todas as rotinas que acrescenta começam por `tk_`, por isso o vocabulário do toolkit nunca colide com o da linguagem, com o do seu programa nem com o de outro módulo (veja [porque é que cada nome tem um prefixo](./modules.md#why-every-name-has-a-prefix)). Como é um módulo e não faz parte da linguagem, estes nomes só existem nos programas que incluem o ficheiro. `call tk_help()` mostra na área de texto um resumo de todas as rotinas.

### Como funciona: desenhar e depois testar o clique

O toolkit **não se lembra de nada**. Não tem variáveis globais nem uma lista dos elementos no ecrã: cada rotina desenha um elemento no sítio que lhe indicar, no estado que lhe indicar, e termina. É o seu programa que guarda os valores — se uma caixa está marcada, onde está um cursor deslizante, o que contém um campo de texto — nas suas próprias variáveis, e que volta a desenhar um elemento sempre que o seu valor muda.

Por isso, quase todos os elementos vêm aos pares:

- uma **subrotina de desenho**, chamada com `call`, que pinta o elemento: `tk_button`, `tk_checkbox`, `tk_slider`, …
- uma **função de teste**, que recebe a mesma posição e um ponto do rato e diz se esse ponto está no elemento: `tk_buttonhit`, `tk_checkhit`, `tk_sliderhit`, …

Um programa com o toolkit é então um ciclo que espera um clique com [ClickB](./clickb.md), pergunta a cada elemento, um de cada vez, se o clique ([ClickX](./clickx.md), [ClickY](./clicky.md)) lhe acertou, atualiza a variável correspondente e volta a desenhar esse elemento. Como a função de teste recebe os mesmos argumentos que a rotina de desenho, vale a pena guardar a posição de cada elemento em variáveis, em vez de repetir os números.

### Os elementos num relance

| Desenhar | Testar | Elemento |
|------|----------|---------|
| `tk_button(x, y, w, h, caption$, state)` | `tk_buttonhit(x, y, w, h, px, py)` | botão |
| `tk_checkbox(x, y, caption$, state)` | `tk_checkhit(x, y, caption$, px, py)` | caixa de verificação com etiqueta |
| `tk_radio(x, y, caption$, state)` | `tk_radiohit(x, y, caption$, px, py)` | botão de opção com etiqueta |
| `tk_slider(x, y, len, orient, value, maxval, bg)` | `tk_sliderhit(x, y, len, orient, px, py)` | cursor deslizante |
| `tk_spinner(x, y, w, h, caption$, state)` | `tk_spinhit(x, y, w, h, px, py)` | caixa numérica com setas para cima/baixo |
| `tk_drawtabs(x, y, w, h, captions$, active, pageh)` | `tk_tabhit(x, y, w, h, captions$, px, py)` | fila de separadores e página |
| `tk_textfield(x, y, w, h, text$, caret, state)` | `tk_texthit(x, y, w, h, px, py)` | campo de edição de uma linha |
| `tk_drawing(x, y, w, h, nx, ny, gapx, gapy, fillcol)` | `tk_drawhit(x, y, w, h, nx, ny, gapx, gapy, px, py)` | campo rebaixado (ou grelha de campos) para desenhar |
| `tk_grouper(x, y, w, h, caption$)` | — | caixa de grupo ou linha separadora |

Todas as rotinas de desenho são subrotinas, chamadas com `call`; as de teste são funções. Todas as rotinas chamam elas próprias [Refresh](./refresh.md), por isso o toolkit funciona com [FastGraphics](./fastgraphics.md) ligado — a escolha habitual, porque evita que o ecrã tremeluza quando os elementos são redesenhados.

### Botões

`call tk_button(x, y, w, h, caption$, state)` desenha um botão com o canto superior esquerdo em (*x*, *y*). O texto fica centrado, no maior tipo de letra, até 12 pontos, que caiba.

| state | Botão |
|-------|--------|
| 0 | levantado (normal) |
| 1 | afundado (premido) |
| 2 | animação de clique: afundado, uma pequena pausa, e levantado outra vez |
| 3 | desativado: levantado, com o texto cinzento em relevo |

O estado 2 é o que se usa quando um botão foi clicado — dá ao utilizador, numa só chamada, a sensação de premir e largar. `tk_buttonhit(x, y, w, h, px, py)` é verdadeiro quando (*px*, *py*) está no botão.

### Caixas de verificação e botões de opção

`call tk_checkbox(x, y, caption$, state)` desenha uma caixa de 13 × 13 em (*x*, *y*), com a etiqueta à direita; `call tk_radio(x, y, caption$, state)` desenha da mesma maneira um círculo de 12 × 12. Ambas aceitam os mesmos estados:

| state | Caixa de verificação | Botão de opção |
|-------|----------|--------------|
| 0 | desmarcada | não selecionado |
| 1 | marcada | selecionado |
| 2 | desativada, desmarcada | desativado, não selecionado |
| 3 | desativada, marcada | desativado, selecionado |

`tk_checkhit` e `tk_radiohit` são verdadeiros quando o ponto está na caixa **ou na sua etiqueta**, como na maior parte dos programas de computador, por isso o utilizador não tem de acertar no quadradinho.

O toolkit não agrupa os botões de opção por si: um grupo de botões de opção é um ciclo no seu programa. Guarde os textos num array e o índice do selecionado numa variável; quando um clique acerta noutro botão, volte a desenhar o antigo com o estado 0 e o novo com o estado 1. O [exemplo](#example) abaixo faz exatamente isso.

### Cursores deslizantes

`call tk_slider(x, y, len, orient, value, maxval, bg)` desenha uma calha afundada com um botão levantado na posição de *value*.

| Argumento | Significado |
|----------|---------|
| *x*, *y* | início da calha, na sua linha central — a ponta esquerda de um cursor horizontal, o topo de um vertical |
| *len* | comprimento da calha em píxeis |
| *orient* | 1 = horizontal (0 à esquerda), 0 = vertical (0 em cima) |
| *value* | valor atual, de 0 a *maxval* (os valores fora do intervalo são limitados a ele) |
| *maxval* | maior valor; *len* = *maxval* + 1 dá um píxel por passo |
| *bg* | cor de fundo, usada para apagar o botão antigo |

O cursor ocupa 21 píxeis na transversal da calha e *len* + 10 ao longo dela. `tk_sliderhit(x, y, len, orient, px, py)` é verdadeiro em qualquer ponto dessa área, e `tk_sliderval(x, y, len, orient, maxval, px, py)` converte uma posição do rato num valor. Para um cursor que siga o rato enquanto é arrastado, teste [MouseB](./mouseb.md), [MouseX](./mousex.md) e [MouseY](./mousey.md), em vez das funções de clique.

### Caixas numéricas

`call tk_spinner(x, y, w, h, caption$, state)` desenha um campo afundado com botões de seta para cima e para baixo dentro da sua borda direita. O campo mostra *caption$*, que é formatado por si, por isso a mesma rotina serve para números, meses, nomes ou qualquer outra coisa que se percorra passo a passo.

| state | Caixa numérica |
|-------|--------------|
| 0 | normal |
| 1 | botão para cima premido |
| 2 | botão para baixo premido |
| 3 | desativada |

`tk_spinhit(x, y, w, h, px, py)` devolve 1 no botão para cima, -1 no botão para baixo e 0 em qualquer outro sítio — a própria direção do passo, por isso `value = value + tk_spinhit(x, y, w, h, clickx, clicky)` é toda a aritmética necessária.

### Separadores

`call tk_drawtabs(x, y, w, h, captions$, active, pageh)` desenha uma fila de separadores com *w* de largura e *h* de altura em (*x*, *y*). Os textos são dados numa só string, separados por `|`, como `"General|Colours|Advanced"`, e os separadores repartem a largura por igual. *active* é o índice do separador selecionado, a contar de 0. Quando *pageh* é maior do que 0, é desenhada por baixo dos separadores uma página levantada com *pageh* de altura, o que também apaga o que a página anterior mostrava; com 0, só é desenhada a fila de separadores.

`tk_tabhit(x, y, w, h, captions$, px, py)` devolve o índice do separador sob o ponto, ou -1. Ao mudar de separador, volte a desenhar com o novo *active* e depois desenhe o conteúdo dessa página.

### Campos de texto

`call tk_textfield(x, y, w, h, text$, caret, state)` desenha um campo de edição de uma linha que mostra *text$*. *caret* é a posição do cursor de escrita, como índice de carácter, de 0 (antes do primeiro carácter) até ao comprimento do texto.

| state | Campo de texto |
|-------|------------|
| 0 | sem foco, sem cursor |
| 1 | com foco, cursor visível |
| 2 | com foco, cursor escondido — alterne 1 e 2 para o cursor piscar |
| 3 | desativado |

Um texto mais largo do que o campo desloca-se para que o cursor fique à vista. A edição é feita por quatro funções, a que o seu programa dá o rato e os códigos de teclas de [Key](./key.md):

| Função | Devolve |
|----------|---------|
| `tk_texthit(x, y, w, h, px, py)` | verdadeiro quando o ponto está dentro do campo — dê-lhe o foco |
| `tk_textcaretat(x, y, w, h, text$, caret, px)` | o índice do cursor mais próximo da posição x do rato *px*, para pôr o cursor com um clique |
| `tk_textedit$(text$, caret, k)` | o texto depois de aplicado o código de tecla *k* |
| `tk_textcaret(text$, caret, k)` | a posição do cursor depois de aplicado o código de tecla *k* |

Tratam dos caracteres imprimíveis (Shift dá maiúsculas), Retrocesso, Delete, Esquerda, Direita, Home e End. Chame `tk_textcaret` **antes** de guardar o resultado de `tk_textedit$`: ambas têm de ver o texto como estava antes da tecla.

### Campos de desenho e caixas de grupo

`call tk_drawing(x, y, w, h, nx, ny, gapx, gapy, fillcol)` desenha uma área rebaixada preenchida com *fillcol*, onde o seu programa pode desenhar — uma tela, uma pré-visualização, um tabuleiro de jogo. (*x*, *y*) e *w* × *h* são o **interior**, a parte onde se desenha; a borda afundada de 2 píxeis é acrescentada por fora. Com *nx* e *ny* maiores do que 1, desenha uma grelha desses campos, separados por *gapx* e *gapy* píxeis, e `tk_drawhit` devolve o índice (linha × *nx* + coluna, a contar de 0) do campo sob um ponto, ou -1. Chamá-la outra vez apaga o campo.

`call tk_grouper(x, y, w, h, caption$)` desenha uma moldura gravada com um título na borda de cima, para agrupar elementos relacionados. Com *h* = 0 desenha, em vez disso, uma linha separadora horizontal com *w* de comprimento, e com *w* = 0 uma vertical. Passe `""` para não ter título. Uma caixa de grupo é só decoração e não tem função de teste.

### Exemplo {#example}

Um pequeno painel de controlo: uma caixa de verificação, um cursor deslizante, um grupo de três botões de opção e um botão, todos a controlar um círculo num campo de desenho.

    include "toolkit.kbs"

    graphsize 500, 500
    fastgraphics
    face = rgb(192,192,192)
    clg face

    # o programa guarda todos os valores -- o toolkit só desenha e testa
    csize = 80
    filled = 1
    colours$ = {"Red", "Green", "Blue"}
    picked = 2

    call tk_grouper(20, 20, 300, 130, "Circle")
    call tk_checkbox(40, 45, "Filled", filled)
    font "Tahoma", 9, 50
    color black
    text 40, 85, "Size"
    call tk_slider(80, 92, 201, 1, csize, 200, face)
    call tk_grouper(340, 20, 140, 130, "Colour")
    for i = 0 to 2
       call tk_radio(360, 45 + i * 30, colours$[i], i = picked)
    next i
    call tk_button(380, 440, 100, 30, "Reset", 0)
    gosub picture

    while true
       if clickb then
          px = clickx : py = clicky
          clickclear
          if tk_checkhit(40, 45, "Filled", px, py) then
             filled = 1 - filled
             call tk_checkbox(40, 45, "Filled", filled)
             gosub picture
          end if
          for i = 0 to 2
             if tk_radiohit(360, 45 + i * 30, colours$[i], px, py) then
                call tk_radio(360, 45 + picked * 30, colours$[picked], 0)
                picked = i
                call tk_radio(360, 45 + picked * 30, colours$[picked], 1)
                gosub picture
             end if
          next i
          if tk_buttonhit(380, 440, 100, 30, px, py) then
             call tk_button(380, 440, 100, 30, "Reset", 2)
             csize = 80
             call tk_slider(80, 92, 201, 1, csize, 200, face)
             gosub picture
          end if
       end if
       if mouseb then
          if tk_sliderhit(80, 92, 201, 1, mousex, mousey) then
             csize = tk_sliderval(80, 92, 201, 1, 200, mousex, mousey)
             call tk_slider(80, 92, 201, 1, csize, 200, face)
             gosub picture
          end if
       end if
       pause 0.02
    end while

    picture:
       call tk_drawing(22, 172, 456, 254, 1, 1, 0, 0, white)
       c = rgb(255 * (picked = 0), 160 * (picked = 1), 255 * (picked = 2))
       if filled then color c else color c, clear
       penwidth 3
       circle 250, 299, 10 + csize / 2
       penwidth 1
       refresh
    return

desenha\
![Toolkit de interface gráfica](@site/static/img/wiki/toolkit.png)

Tudo o que o painel mostra está em quatro variáveis — `csize`, `filled`, `picked` e os textos constantes — e o único trabalho do ciclo é mudar uma delas quando um clique acerta no seu elemento, e depois voltar a desenhar esse elemento e a imagem. `i = picked` passa 1 para o botão de opção selecionado e 0 para os outros, porque uma comparação é ela própria um número. Os cliques são lidos com [ClickB](./clickb.md) e apagados com [ClickClear](./clickclear.md), enquanto o cursor deslizante usa [MouseB](./mouseb.md) para seguir o rato enquanto o botão estiver premido.

A pasta `Examples/GUI-Demo` tem um pequeno programa para cada elemento, incluindo um campo de texto com cursor a piscar e uma página com separadores, e `Examples/Demo/tk_gui_demo.kbs` junta-os todos numa janela com separadores. Ambos estão também na lista de exemplos (File/Open Example) da versão para o navegador.

### Notas

O toolkit muda a [Color](./color.md) e o [Font](./font.md) atuais quando desenha — e `tk_checkhit`, `tk_radiohit` e `tk_textcaretat` também mudam o tipo de letra, porque medem texto. Volte a definir a sua cor e o seu tipo de letra antes de desenhar alguma coisa sua depois de uma chamada ao toolkit, como o exemplo faz antes da etiqueta "Size" e do círculo.

Os elementos são desenhados no cinzento-claro dos programas de computador clássicos, `rgb(192,192,192)`; limpe a janela com essa cor usando [Clg](./clg.md) para que fiquem sobre um fundo a condizer. Os textos usam o tipo de letra Tahoma.

`tk_outline(x1, y1, x2, y2)` é uma rotina auxiliar usada por `tk_grouper` que desenha um retângulo sem preenchimento, com um píxel de espessura, entre dois cantos; um programa também a pode usar.

### Ver também

[Modules](./modules.md), [Include](./include.md), [Call](./call.md), [ClickB](./clickb.md), [ClickClear](./clickclear.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [MouseB](./mouseb.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [Key](./key.md), [FastGraphics](./fastgraphics.md), [Refresh](./refresh.md), [Color](./color.md), [Font](./font.md)

### Disponibilidade

A biblioteca de módulos incluída faz parte do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256). `toolkit.kbs` foi acrescentado no BASIC-256 2.3.1.
