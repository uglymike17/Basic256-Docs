---
title: "SoundEnvelope"
sidebar_label: "SoundEnvelope"
---

## SoundEnvelope (Instrução)

### Formato

**soundenvelope** *ataque*, *decaimento*, *sustentação*, *libertação*\
**soundenvelope** [array\[](./arrays.md)\]\
**soundenvelope**

### Descrição

Molda o volume dos tons gerados ao longo da sua duração, em vez de os tocar a um nível constante. Afeta os tons gerados *depois* de ser chamada.

**Forma com quatro valores (ADSR)** — o envelope de amplitude clássico:

- *ataque* — tempo, em milissegundos, para subir do silêncio até à amplitude máxima.
- *decaimento* — tempo, em milissegundos, para descer da amplitude máxima até ao nível de sustentação.
- *sustentação* — a amplitude mantida, de 0.0 a 1.0.
- *libertação* — tempo, em milissegundos, para descer do nível de sustentação até ao silêncio no fim.

**Forma com array** — um envelope personalizado, dado como pontos alternados *nível, duração* e terminado com um nível e depois um tempo de libertação: `nível0, dur0, nível1, dur1, ..., nívelN, libertação`. Os níveis vão de 0.0 a 1.0 e as durações são em milissegundos. Por isso, o array tem sempre um número par de valores, pelo menos quatro. A amplitude varia em linha reta entre níveis sucessivos.

**Sem argumentos** — remove o envelope, e os tons voltam a tocar com amplitude constante.

### Exemplo

    soundenvelope 50, 100, 0.6, 200    # ataque 50ms, decaimento 100ms,
                                       # sustentação 0.6, libertação 200ms
    sound 440, 1000
    soundenvelope                      # de volta a tons constantes

### Ver também

[Sound](./sound.md), [SoundHarmonics](./soundharmonics.md), [SoundWaveform](./soundwaveform.md), [Volume](./volume.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
