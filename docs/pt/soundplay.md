---
title: "SoundPlay"
sidebar_label: "SoundPlay"
---

## SoundPlay (Instrução)

### Formato

**soundplay** *nome_do_ficheiro*\
**soundplay** *url*\
**soundplay** *recurso*\
**soundplay** *player#*\
**soundplay** [array\[](./arrays.md)\]\
**soundplay** [{ frequência1, duração1, frequência2, duração2, ... }](./lists.md)

### Descrição

Cria uma instância de som, começa a tocá-la e volta imediatamente, sem esperar que a reprodução termine. Aceita quatro tipos diferentes de argumento:

1. uma string *recurso* de [SoundLoad](./soundload.md) — toca a partir dos bytes em memória
2. um *nome_do_ficheiro* ou *url* simples — o ficheiro multimédia é lido diretamente do disco ou da rede
3. um *player#* de [SoundPlayer](./soundplayer.md) — começa (ou retoma, se estiver em pausa) essa instância existente
4. um array ou uma lista de pares frequência/duração — toca tons gerados (veja [Sound](./sound.md))

[Sound](./sound.md) é o gémeo bloqueante de **soundplay** — os mesmos argumentos, mas espera que a reprodução termine antes de a linha seguinte ser executada.

**Nota:** cada **soundplay** com um argumento string cria uma *nova* instância de som com um novo id. Chamado num ciclo, as instâncias vão-se acumulando — até 100, a partir das quais é provocado o erro ERROR_TOOMANYSOUNDS. Tocar através de um *player#* de [SoundPlayer](./soundplayer.md) reutiliza sempre a mesma instância.

### Exemplo

    res$ = soundload("bounce.mp3")
    soundplay res$          # volta imediatamente
    print "playing..."
    soundwait               # bloquear até terminar

### Ver também

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
