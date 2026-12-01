---
title: "Mkdir"
sidebar_label: "Mkdir"
---

## MkDir (Instrução)

### Formato

**mkdir** [expressão_string](./stringexpressions.md)\
**mkdir** ( [expressão_string](./stringexpressions.md) )

### Descrição

Cria um diretório/pasta no diretório de trabalho atual. Se o diretório já existir, não é mostrado nenhum erro.

### Permissões

A pasta que está a ser criada é verificada. Uma pasta dentro da pasta do próprio programa é criada sem perguntas; uma pasta noutro sítio do computador pede autorização ao utilizador, e a instrução falha com `ERROR_PERMISSION` se esta for recusada. Veja [Permissões de ficheiros e pastas](./filepermissions.md).

Não existe uma instrução `rmdir` correspondente para voltar a remover uma pasta; use [System](./system.md).

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|          |                |
|----------|----------------|
| 2.0.0.12 | Novo nesta versão |
