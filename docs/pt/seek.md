---
title: "Seek"
sidebar_label: "Seek"
---

## Seek (Instrução)

### Formato

**seek** *posição*\
**seek** ( *posição* )\
**seek** [número_de_ficheiro_aberto](./integerexpressions.md), *posição*\
**seek** ( [número_de_ficheiro_aberto](./integerexpressions.md), *posição* )

### Descrição

Muda a posição de leitura/escrita num ficheiro aberto para uma posição determinada (distância em bytes a partir do início do ficheiro). Se o número de ficheiro não for indicado, é usado o número de ficheiro zero (0).

Para as portas série, a instrução seek não está implementada.

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|         |                   |
|---------|-------------------|
| 0.9.4 | Novo nesta versão |
| 1.1.4.0 | Acrescentada a porta série |
