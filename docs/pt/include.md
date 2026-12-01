---
title: "Include"
sidebar_label: "Include"
---

## Include (Instrução)

### Formato

**include** ["nome_do_ficheiro"](./stringconstants.md)

### Descrição

Insere no programa um ficheiro de código externo, no momento da compilação (quando se carrega no botão Executar). O argumento da instrução Include tem de ser uma constante string.

### Exemplo

##### guardado como smilerandom.kbs

    include "smilesubroutine.kbs"
    clg
    while true
       call drawsmile(300*rand, 300*rand, 50*rand+5)
    end while
    end

##### guardado como smilesubroutine.kbs

    subroutine drawsmile(x,y,r)
       # desenhar um sorriso com centro em x,y e raio r
       # posicionar e dimensionar tudo com frações do raio
       color black, yellow
       penwidth 1
       circle x, y, r
       color black
       circle x, y+.2*r, .5*r
       color yellow
       circle x, y, .5*r
       color black
       eye = int(.1*r)
       if eye=0 then eye = 1
       circle x-.35*r, y-.3*r, eye
       circle x+.35*r, y-.3*r, eye
    end subroutine

### Ver também

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.9.69 | Novo nesta versão |
