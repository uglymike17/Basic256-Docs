---
title: "Eof"
sidebar_label: "Eof"
---

## Eof (Função)

### Formato

eof\
eof()\
eof([número_de_ficheiro_aberto](./integerexpressions.md))

devolve [expressão_booleana](./booleanexpressions.md)

### Descrição

Devolve um indicador binário (verdadeiro/falso) que diz se a leitura chegou ao fim do ficheiro (End Of File, EOF). Se o número de ficheiro não for indicado, é usado o número de ficheiro zero (0).

Se o número de ficheiro aberto for uma porta série (aberta com [OpenSerial](./openserial.md)), EOF devolve verdadeiro quando há dados à espera de serem recebidos. EOF indica que chegámos ao fim dos dados, mas com este tipo de fonte de dados podem chegar dados novos a qualquer momento. Este comportamento é diferente do de um ficheiro.

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|         |                         |
|---------|-------------------------|
| 0.9.4 | Novo nesta versão |
| 1.1.4.0 | Acrescentado o suporte para a porta série |
