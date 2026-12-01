---
title: "Kill"
sidebar_label: "Kill"
---

## Kill (Instrução)

### Formato

**kill** [nome_do_ficheiro](./stringexpressions.md)\
**kill** ( [nome_do_ficheiro](./stringexpressions.md) )\

### Descrição

Apaga do sistema o ficheiro [nome_do_ficheiro](./stringexpressions.md) indicado.

### Permissões

O ficheiro que está a ser apagado é verificado. Um ficheiro na pasta do próprio programa, ou abaixo dela, é apagado sem perguntas; um ficheiro noutro sítio do computador pede autorização ao utilizador, e a instrução falha com `ERROR_PERMISSION` se esta for recusada. Veja [Permissões de ficheiros e pastas](./filepermissions.md).

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

