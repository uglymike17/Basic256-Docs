---
title: "Changedir"
sidebar_label: "Changedir"
---

## Changedir (Instrução)

### Formato

**changedir** [expressão_string](./stringexpressions.md)\
**changedir** ( [expressão_string](./stringexpressions.md) )

### Descrição

Muda o diretório de trabalho atual para o caminho indicado na [expressão](./expressions.md). Em todos os sistemas (incluindo o Windows), as pastas de um caminho completo são separadas por uma barra (/).

### Permissões

O changedir não é verificado e **não** alarga aquilo que um programa pode usar. A pasta em que um programa pode ler e escrever é fixada quando o programa arranca e não acompanha o diretório de trabalho. Depois de um `changedir` para fora da pasta do próprio programa, um nome de ficheiro simples é procurado no novo diretório de trabalho, e usá-lo pede autorização ao utilizador, como qualquer outro ficheiro fora da pasta do programa. Veja [Permissões de ficheiros e pastas](./filepermissions.md).

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|        |                |
|--------|----------------|
| 0.9.6r | Novo nesta versão |
