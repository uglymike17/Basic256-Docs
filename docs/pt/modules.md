---
title: "Módulos"
sidebar_label: "Módulos"
---

## Módulos

Um **módulo** é um ficheiro de código BASIC-256 normal (`.kbs`) com funções e subrotinas que se trazem para um programa com a instrução [Include](./include.md). Em vez de copiar as mesmas rotinas auxiliares para todos os programas, guarda-as num ficheiro e inclui-o:

    include "math.kbs"

O `include` acontece **no momento da compilação** — quando carrega em Executar, o texto do módulo é inserido no programa antes de este correr, exatamente como se o tivesse escrito. Tudo o que o módulo define (funções, subrotinas e as variáveis a que dá valor) fica disponível para o resto do programa.

### Onde se encontram os módulos

Quando escreve `include "math.kbs"`, o BASIC-256 procura o ficheiro em três sítios, por esta ordem:

1. O caminho exatamente como foi escrito (relativo ao programa, ou um caminho absoluto).
2. Ao lado do programa BASIC-256 (a pasta do executável).
3. A pasta **Modules** que vem com o BASIC-256.

Graças ao terceiro passo, os módulos que vêm com o BASIC-256 — `math.kbs`, `turtle.kbs` e `toolkit.kbs` — podem ser incluídos só pelo nome a partir de qualquer programa, onde quer que esteja guardado. Os seus próprios módulos podem ser postos nessa pasta, ou ficar ao lado do programa e ser incluídos com um caminho relativo.

Uma instrução `include` tem de estar sozinha na sua linha, e os programas podem encaixar includes até dez níveis de profundidade.

### Porque é que cada nome tem um prefixo {#why-every-name-has-a-prefix}

Todas as funções e subrotinas de um módulo incluído com o BASIC-256 começam com duas letras e um traço baixo, que indicam o módulo de onde vêm:

| Prefixo | Módulo | Exemplo |
|--------|--------|---------|
| `ma_` | `math.kbs` | `ma_clamp(x, 0, 255)` |
| `tu_` | `turtle.kbs` | `call tu_forward(100)` |
| `tk_` | `toolkit.kbs` | `call tk_button(10, 10, 80, 24, "OK", 0)` |

A razão é que um módulo incluído não tem um espaço de nomes próprio. O seu texto é colado no programa, por isso as rotinas dele e as suas vivem todas **numa única lista partilhada de nomes** — e, no BASIC-256, essa lista também tem as suas variáveis, porque uma função e uma variável não podem ter o mesmo nome. Sem prefixo, cada rotina que um módulo acrescenta tira-lhe um nome:

- um programa que incluísse um módulo que definisse `max` não poderia escrever o seu próprio `max`, nem usar `max` como variável;
- dois módulos que quisessem ambos uma rotina `help` ou `reset` nunca poderiam ser incluídos no mesmo programa;
- cada novo módulo incluído no BASIC-256 arriscaria estragar programas que já usassem um dos seus nomes.

Um prefixo resolve as três coisas de uma vez. Nomes como `ma_max` ou `tu_reset` dificilmente aparecem num programa por acaso, os módulos não podem colidir entre si, e podem ser acrescentados módulos novos mais tarde — cada um com as suas duas letras — sem mexer nos nomes dos antigos. Também torna o programa mais fácil de ler: `ma_lerp` diz-lhe logo que a rotina não faz parte da linguagem, e de que `include` vem.

Se escrever os seus próprios módulos, siga a mesma regra: escolha um prefixo curto que nenhum módulo incluído use, e ponha-o à frente de cada rotina e de cada variável global que o módulo define.

### Perguntar a um módulo o que contém

Cada módulo incluído tem uma rotina de ajuda que mostra o seu conteúdo na [área de texto](./textoutputwindow.md):

    include "math.kbs"
    call ma_help()

| Módulo | Rotina de ajuda |
|--------|--------------|
| `math.kbs` | `call ma_help()` |
| `turtle.kbs` | `call tu_help()` |
| `toolkit.kbs` | `call tk_help()` |

### O módulo math

`math.kbs` acrescenta rotinas matemáticas comuns, construídas sobre as que a linguagem já tem ([Abs](./abs.md), [Atan](./atan.md), [Sqr](./sqr.md), [Rand](./rand.md) e as restantes). Ao incluí-lo, todas as suas funções ficam disponíveis:

    include "math.kbs"

    print ma_hypot(3, 4)            # 5.0 -- comprimento da hipotenusa
    print ma_clamp(15, 0, 10)       # 10  -- limitar a um intervalo
    print ma_randint(1, 6)          # um lançamento de dado, de 1 a 6
    print ma_map(5, 0, 10, 0, 100)  # 50.0 -- mudar a escala de 0..10 para 0..100

**Funções para arrays**

| Função | Para que serve |
|-----------------------------|-----------------------------------------------|
| `ma_sumarr(a)` | soma de todos os elementos do array *a* |
| `ma_avgarr(a)` | média aritmética do array *a* |
| `ma_minarr(a)` | menor elemento do array *a* |
| `ma_maxarr(a)` | maior elemento do array *a* |

**Funções para valores simples**

| Função | Para que serve |
|-----------------------------|-----------------------------------------------|
| `ma_min(a, b)`, `ma_max(a, b)` | o menor / o maior de dois valores |
| `ma_hypot(a, b)` | comprimento da hipotenusa, `sqrt(a*a + b*b)` |
| `ma_dist(x1, y1, x2, y2)` | distância entre os pontos (*x1*, *y1*) e (*x2*, *y2*) |
| `ma_clamp(x, lo, hi)` | *x* limitado ao intervalo *lo* .. *hi* |
| `ma_wrap(x, lo, hi)` | *x* dado a volta ciclicamente para *lo* <= *x* < *hi*, por exemplo `ma_wrap(angle, 0, 2 * pi)` |
| `ma_lerp(a, b, t)` | interpolação linear: *a* em *t* = 0, *b* em *t* = 1 |
| `ma_map(x, a1, a2, b1, b2)` | *x* passado da escala *a1* .. *a2* para *b1* .. *b2* |
| `ma_sign(x)` | -1, 0 ou 1, conforme *x* seja negativo, zero ou positivo |
| `ma_fmod(a, b)` | resto decimal de *a* / *b*; mantém a fração e tem o sinal de *a* |
| `ma_cbrt(x)` | raiz cúbica, definida também para *x* negativo |
| `ma_atan2(y, x)` | ângulo do ponto (*x*, *y*) em radianos, de pouco acima de -pi até pi — repare na ordem (*y*, *x*) |

**Números aleatórios**

| Função | Para que serve |
|-----------------------------|-----------------------------------------------|
| `ma_randint(lo, hi)` | inteiro aleatório de *lo* a *hi*, inclusive |
| `ma_gaussian(mean, sd)` | número aleatório com distribuição normal, com a média e o desvio padrão indicados |

### O módulo turtle

`turtle.kbs` acrescenta uma tartaruga: uma caneta imaginária que se guia com instruções como *anda em frente* e *vira à direita*, em vez de se calcularem coordenadas.

    include "turtle.kbs"

    for n = 1 to 4
       call tu_forward(80)
       call tu_right(90)
    next n

Os seus comandos começam todos por `tu_`. Veja [Gráficos de tartaruga](./turtle.md) para a lista completa.

### O módulo toolkit

`toolkit.kbs` desenha na área de gráficos elementos de interface ao estilo clássico — botões, caixas de verificação, botões de opção, cursores deslizantes, caixas numéricas, separadores, caixas de grupo, campos de desenho e campos de texto de uma linha — cada um com uma função de teste correspondente que diz ao programa se um clique do rato lhe acertou.

    include "toolkit.kbs"

    clg rgb(192,192,192)
    call tk_button(20, 20, 80, 24, "Click me", 0)

As suas rotinas começam todas por `tk_`. Veja [Toolkit de interface gráfica](./toolkit.md) para a lista completa e um exemplo desenvolvido.

### Programas escritos para a 2.3.0

No BASIC-256 2.3.0, as rotinas dos módulos não tinham prefixo (`clamp`, `hypot`, `randint`) ou tinham um prefixo de uma letra (`t_forward`, `t_right`). Um programa escrito para essa versão para com um erro no primeiro nome antigo que chama. Para o atualizar, ponha `ma_` à frente dos nomes de math e mude `t_` para `tu_` na tartaruga. Dois nomes de math mudaram além do prefixo: `remap` passou a ser `ma_map`, e `fround` desapareceu — a função [Round](./round.md) da linguagem faz o mesmo, `round(x, 2)`.

### Ver também

[Gráficos de tartaruga](./turtle.md), [Toolkit de interface gráfica](./toolkit.md), [Include](./include.md), [Function](./function.md), [Subroutine](./subroutine.md), [Call](./call.md), [Global](./global.md), [Program Syntax](./programsyntax.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. A biblioteca de módulos incluída faz parte do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256). Os prefixos dos módulos, as rotinas de ajuda e `toolkit.kbs` foram acrescentados no BASIC-256 2.3.1.
