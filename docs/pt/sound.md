---
title: "Sound"
sidebar_label: "Sound"
---

## Sound (Instrução)

### Formato

**sound** *frequência*, *duração*\
**sound** ( *frequência*, *duração* )\
**sound** [array\[](./arrays.md)\]\
**sound** ( [array\[](./arrays.md)\] )\
**sound** [{ frequência1, duração1, frequência2, duração2, ... }](./lists.md)\
**sound** *nome_do_ficheiro*\
**sound** *url*\
**sound** *recurso*\
**sound** *player#*

#### Sons polifónicos

**sound** [array\[,](./arrays.md)\]\
**sound** ( [array\[,](./arrays.md)\] )\
**sound** [{ { frequência1, duração1 }, { frequência2, duração2 }, ... }](./lists.md)

### Descrição

Toca um som nas colunas do computador. A frequência é dada em Hz e a duração em milissegundos (1000 num segundo). Também se pode passar um array ou uma lista com frequências e durações. Isto elimina os estalidos entre sons quando se tocam vários seguidos.

Os arrays unidimensionais e as listas têm de ter um número par de valores. Um array bidimensional pode ter qualquer número de linhas, mas tem de ter duas colunas.

Também se pode passar um *nome_do_ficheiro* ou um *url* de um ficheiro multimédia, uma string *recurso* de [SoundLoad](./soundload.md), ou um *player#* de [SoundPlayer](./soundplayer.md). **Sound** é o gémeo bloqueante de [SoundPlay](./soundplay.md) — os mesmos argumentos, mas espera que a reprodução termine antes de a linha seguinte ser executada.

### Ver também

[Say](./say.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md), [Volume](./volume.md)

### Histórico

|  |  |
|----|----|
| 0.9.5g | Acrescentado o suporte de som para sistemas LINUX |
| 0.9.5h | O som no Windows passou a usar o dispositivo de som predefinido |
| 1.99.99.55 | Acrescentado o suporte para listas bidimensionais |
| 1.99.99.72 | Acrescentados os sons polifónicos; os \[\] nas variáveis array passaram a ser obrigatórios |
