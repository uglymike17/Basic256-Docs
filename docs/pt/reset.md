---
title: "Reset"
sidebar_label: "Reset"
---

## Reset (Instrução)

### Formato

**reset**\
**reset()**\
**reset**([número_de_ficheiro_aberto](./integerexpressions.md))

### Descrição

Esvazia um ficheiro aberto. Todos os dados guardados no ficheiro perdem-se. Se o número de ficheiro não for indicado, é usado o número de ficheiro zero (0).

Para as portas série, a instrução reset não está implementada.

### Permissões

Reset não é verificada. Esvazia um ficheiro que [Open](./open.md) já abriu, e a autorização para esse ficheiro foi decidida quando ele foi aberto. Veja [Permissões de ficheiros e pastas](./filepermissions.md).

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|         |                   |
|---------|-------------------|
| 1.1.4.0 | Acrescentada a porta série |
