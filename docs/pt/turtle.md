---
title: "Gráficos de tartaruga"
sidebar_label: "Gráficos de tartaruga"
---

## Gráficos de tartaruga

`turtle.kbs` é um [módulo](./modules.md) que vem com o BASIC-256. Acrescenta uma **tartaruga**: uma caneta imaginária que se guia com instruções como *anda em frente* e *vira à direita*, em vez de se calcularem coordenadas. Desenhar um quadrado passa a ser quatro repetições de uma instrução, em vez de quatro conjuntos de pontos.

Inclui-se num programa com uma só linha:

    include "turtle.kbs"

Todos os comandos que acrescenta começam por `tu_`, por isso o vocabulário da tartaruga nunca colide com o da linguagem, com o do seu programa nem com o de outro módulo (veja [porque é que cada nome tem um prefixo](./modules.md#why-every-name-has-a-prefix)). Como é um módulo e não faz parte da linguagem, estes nomes só existem nos programas que incluem o ficheiro.

### Convenções

Os ângulos são em **graus**, medidos **no sentido dos ponteiros do relógio a partir do norte**, como sempre se fez nos gráficos de tartaruga:

|     |     |
|-----|-----|
| 0 | norte / para cima |
| 90 | este / para a direita |
| 180 | sul / para baixo |
| 270 | oeste / para a esquerda |

As funções [Sin](./sin.md) e [Cos](./cos.md) da linguagem recebem radianos, mas a tartaruga não — se já tiver um ângulo em radianos, converta-o com [Degrees](./degrees.md):

    call tu_right(degrees(a))

A tartaruga começa **no meio da janela de gráficos, virada para norte, com a caneta em baixo**. Nada desenha a própria tartaruga: ela deixa um rasto, não é um cursor no ecrã.

### Mover a tartaruga

| Comando | Efeito |
|-------------------------|--------------------------------------------------|
| `call tu_forward(d)` | anda *d* píxeis na direção atual |
| `call tu_backward(d)` | anda *d* píxeis no sentido contrário à direção atual |
| `call tu_goto(x, y)` | vai para o ponto (*x*, *y*) |
| `call tu_home()` | volta ao meio da janela de gráficos |
| `call tu_reset()` | volta ao início: ao centro, virada para norte, caneta em baixo |

Cada um destes desenha uma linha se a caneta estiver em baixo, e move-se sem desenhar se estiver em cima — exceto `tu_reset`, que nunca desenha.

`tu_backward` faz a tartaruga andar para trás; não a vira, por isso a direção não muda. Do mesmo modo, `tu_goto` leva a tartaruga ao novo ponto sem a virar para esse lado. `tu_home` repõe só a posição, deixando a direção e a caneta como estão; é `tu_reset` que repõe tudo.

### Virar

| Comando | Efeito |
|-------------------------|--------------------------------------------------|
| `call tu_right(a)` | vira *a* graus no sentido dos ponteiros do relógio, sem andar |
| `call tu_left(a)` | vira *a* graus no sentido contrário aos ponteiros do relógio, sem andar |
| `call tu_setheading(a)` | fica virada *a* graus, no sentido dos ponteiros do relógio, a partir do norte |

`tu_right` e `tu_left` são relativos — viram a tartaruga a partir da direção para onde já aponta. `tu_setheading` é absoluto e ignora completamente a direção anterior.

### A caneta

| Comando | Efeito |
|-------------------------|--------------------------------------------------|
| `call tu_pendown()` | a partir daqui, a tartaruga deixa rasto |
| `call tu_penup()` | a partir daqui, a tartaruga move-se sem desenhar |

Só *se* a caneta desenha é que fica no módulo. *Com o que* desenha continua a ser decidido pelas instruções da própria linguagem, que se aplicam às linhas da tartaruga exatamente como a tudo o resto: [Color](./color.md) define a cor da caneta, [PenWidth](./penwidth.md) a sua espessura, e [Clg](./clg.md) limpa a tela.

### Ler o estado da tartaruga

| Função | Devolve |
|-------------------------|--------------------------------------------------|
| `tu_x()` | a posição x da tartaruga |
| `tu_y()` | a posição y da tartaruga |
| `tu_getheading()` | a direção em graus, de 0 até pouco menos de 360 |
| `tu_getpen()` | 1 se a caneta estiver em baixo, 0 se estiver em cima |

Permitem a um programa fazer contas com a posição da tartaruga, misturar o desenho da tartaruga com o desenho normal por coordenadas, ou pôr a tartaruga de volta onde estava. Para pôr um círculo onde a tartaruga está:

    circle tu_x(), tu_y(), 5

São também o que torna possíveis as figuras com ramos: uma rotina que desenha um ramo pode tomar nota da posição e da direção de onde partiu, e repô-las antes de começar o ramo seguinte.

### Ajuda

`call tu_help()` mostra na área de texto um resumo de todos os comandos.

### Nomes curtos

| Nome curto | O mesmo que |
|-------------------------|--------------------------------------------------|
| `tu_fw(d)` | `tu_forward(d)` |
| `tu_bw(d)` | `tu_backward(d)` |
| `tu_r(a)` | `tu_right(a)` |
| `tu_l(a)` | `tu_left(a)` |
| `tu_pd()` | `tu_pendown()` |
| `tu_pu()` | `tu_penup()` |

Limitam-se a chamar o nome longo, por isso tudo o que vale para o nome longo vale para o curto. Repare que estes nomes deixam de estar disponíveis para o seu programa: um programa que inclui `turtle.kbs` não pode usar também `tu_r` ou `tu_l` como variável.

### Exemplo

Doze quadrados, cada um rodado um pouco mais do que o anterior:

    include "turtle.kbs"

    clg white
    color blue

    for n = 1 to 12
       for side = 1 to 4
          call tu_forward(140)
          call tu_right(90)
       next side
       call tu_right(30)
    next n

desenha\
![Gráficos de tartaruga](@site/static/img/wiki/turtle.png)

O ciclo interior desenha um quadrado — avançar e virar, quatro vezes, sendo a viragem 360 / 4. O ciclo exterior vira 30 graus entre quadrados, que é 360 / 12. Não se calcula uma única coordenada em todo o programa.

Uma visita mais longa ao módulo, incluindo uma árvore recursiva, vem como `Examples/Turtle/turtle_demo.kbs`.

### Quando é colocada a tartaruga

A tartaruga é colocada no **primeiro comando `tu_` que o programa dá**, e não quando o ficheiro é incluído. Isto importa porque o ponto de partida é o meio da janela de gráficos, e [GraphSize](./graphsize.md) costuma ser chamado depois do include. Colocar a tartaruga na primeira utilização quer dizer que os dois podem vir por qualquer ordem e a tartaruga começa sempre no meio da tela em que realmente desenha.

Se mudar o tamanho da janela de gráficos *depois* de a tartaruga já se ter movido, chame `tu_reset()` para a voltar a centrar no novo tamanho.

### Notas

No BASIC-256, o y do ecrã cresce **para baixo**, tal como em [Line](./line.md) e em todas as outras instruções gráficas, por isso o norte é a direção em que y diminui. O módulo trata disso; os programas que usam a tartaruga não precisam de se preocupar.

O estado da tartaruga está guardado nas variáveis `tu_state_x`, `tu_state_y`, `tu_state_h`, `tu_state_pen` e `tu_state_ready`. São [Global](./global.md), por isso evite esses cinco nomes num programa que inclua o módulo, e altere-os só através dos comandos acima.

### Ver também

[Modules](./modules.md), [Include](./include.md), [Call](./call.md), [Subroutine](./subroutine.md), [Color](./color.md), [PenWidth](./penwidth.md), [Clg](./clg.md), [GraphSize](./graphsize.md), [Line](./line.md), [Degrees](./degrees.md)

### Disponibilidade

A biblioteca de módulos incluída faz parte do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256). `turtle.kbs` foi acrescentado no BASIC-256 2.2. Na 2.3.1, os seus comandos mudaram de nome, de `t_` para `tu_`, e foi acrescentado `tu_help`; os programas escritos para uma versão anterior precisam dos novos nomes.
