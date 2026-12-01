---
title: "SoundLoad"
sidebar_label: "SoundLoad"
---

## SoundLoad (Função)

### Formato

**soundload** ( *nome_do_ficheiro* )\
**soundload** ( *url* )\
**soundload** ( *frequência*, *duração* )\
**soundload** ( [array\[](./arrays.md)\] )

devolve [expressão_string](./stringexpressions.md)

### Descrição

Cria antecipadamente um recurso de som reutilizável, sem o tocar. O ficheiro é lido inteiro para a memória (ou o URL é descarregado) **uma vez**, os bytes são guardados com um identificador, e esse identificador é devolvido como string. Nada é tocado e não é criada nenhuma instância de player.

A string de recurso devolvida pode ser passada a [Sound](./sound.md), [SoundPlay](./soundplay.md) ou [SoundPlayer](./soundplayer.md), para que o mesmo som não tenha de ser lido ou descarregado outra vez de cada vez. É a ferramenta certa para um efeito sonoro disparado muitas vezes num ciclo de jogo, ou para um URL que não quer voltar a descarregar. O custo é que os bytes ficam na memória.

- **soundload(** *nome_do_ficheiro* **)** — carrega de um caminho de ficheiro local.
- **soundload(** *url* **)** — carrega de um URL http, https ou ftp.
- **soundload(** *frequência*, *duração* **)** — gera um recurso de tom (frequência em Hz, duração em milissegundos). Também é aceite um array de pares frequência/duração.

Se o ficheiro não for encontrado ou não puder ser obtido, é devolvida uma string vazia e é provocado o erro ERROR_SOUNDFILE.

### Exemplo

    boing$ = soundload("bounce.mp3")
    for n = 1 to 3
        soundplay boing$    # toca diretamente da RAM de cada vez
        pause 1.0
    next n

### Ver também

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
