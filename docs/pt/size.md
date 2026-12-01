---
title: "Size"
sidebar_label: "Size"
---

## Size (Função)

### Formato

**size**\
**size ( )**\
**size** ( [número_de_ficheiro_aberto](./integerexpressions.md) )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve o comprimento, em bytes, de um ficheiro aberto. Se o número de ficheiro não for indicado, é usado o número de ficheiro zero (0).

Numa porta série, size devolve o número de bytes recebidos mas ainda não lidos. Isto pode servir para dimensionar um array que vai guardar os dados recebidos, ou para garantir que já foi recebido um certo número de bytes.

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|         |                   |
|---------|-------------------|
| 0.9.4 | Novo nesta versão |
| 1.1.4.0 | Acrescentada a porta série |
