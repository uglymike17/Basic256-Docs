---
title: "OffError"
sidebar_label: "OffError"
---

## OffError (Instrução)

### Formato

**offerror**

### Descrição

Remove a última rotina de tratamento de erros definida com a instrução [OnError](./onerror.md). As rotinas de tratamento são guardadas numa pilha: se ainda houver uma rotina anterior definida, essa volta a ser a ativa. Se todas tiverem sido removidas, o tratamento de erros volta ao comportamento predefinido, e um erro para o programa.

### Exemplo

Veja exemplos de utilização nas páginas [OnError](./onerror.md) e [ThrowError](./throwerror.md).

### Ver também

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Histórico

|        |                |
|--------|----------------|
| 0.9.6z | Novo nesta versão |
