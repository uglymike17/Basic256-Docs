---
title: "Open"
sidebar_label: "Open"
---

## Open e Openb (Instrução)

### Formato

**open** [nome_do_ficheiro](./stringexpressions.md)\
**open**([nome_do_ficheiro](./stringexpressions.md))\
**open** [número_de_ficheiro_aberto](./integerexpressions.md), [nome_do_ficheiro](./stringexpressions.md)\
**open**([número_de_ficheiro_aberto](./integerexpressions.md), [nome_do_ficheiro](./stringexpressions.md))\
**openb** [nome_do_ficheiro](./stringexpressions.md)\
**openb**([nome_do_ficheiro](./stringexpressions.md))\
**openb** [número_de_ficheiro_aberto](./integerexpressions.md), [nome_do_ficheiro](./stringexpressions.md)\
**openb**([número_de_ficheiro_aberto](./integerexpressions.md), [nome_do_ficheiro](./stringexpressions.md))

### Descrição

Abre um ficheiro para leitura e escrita. O [nome_do_ficheiro](./stringexpressions.md) é dado como string e pode ser um caminho absoluto ou relativo. Se o número de ficheiro não for indicado, é usado o número de ficheiro zero (0).\
Openb abre o ficheiro em modo “seguro para binário”. Este tipo de abertura é recomendado para ficheiros em que se usam as instruções [Readbyte](./readbyte.md) e [Writebyte](./writebyte.md) para entrada/saída.

### Nota

O BASIC256 pode ter até 8 ficheiros abertos ao mesmo tempo. Os ficheiros são numerados de 0 a 7. Abrir um ficheiro num número que já tem outro ficheiro aberto fecha esse ficheiro.

### Permissões

O ficheiro que está a ser aberto é verificado. Um ficheiro na pasta do próprio programa, ou abaixo dela, abre-se sem perguntas; um ficheiro noutro sítio do computador pede autorização ao utilizador, e a instrução falha com `ERROR_PERMISSION` se esta for recusada. A decisão é tomada aqui, e uma só vez — as instruções que depois leem ou escrevem no ficheiro aberto não voltam a ser verificadas. Um caminho que veio de [OpenFileDialog ou SaveFileDialog](./opensavefiledialog.md) foi escolhido pelo utilizador e abre-se sem mais perguntas. Veja [Permissões de ficheiros e pastas](./filepermissions.md).

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|       |                                      |
|-------|--------------------------------------|
| 0.9.? | Acrescentado openb para abrir ficheiros binários |
