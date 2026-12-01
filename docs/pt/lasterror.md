---
title: "LastError"
sidebar_label: "LastError"
---

## LastError (Função)

### Formato

**lasterror**\
**lasterror** ( )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve o número do último erro ou aviso de execução que foi apanhado com [Try / Catch / EndTry](./try.md) ou [OnError](./onerror.md). Mantém esse valor até ao próximo erro, mesmo depois de o catch ou a rotina de tratamento terminarem. Antes de qualquer erro, devolve 0.

Os avisos têm números a partir de 65536. Os números estão listados na página [Códigos de erro](./errorcodes.md), e a maior parte tem uma constante, por isso um programa pode testar, por exemplo, `lasterror = error_divzero`.

### Exemplo

    print lasterror
    try
       print 1 / 0
    catch
       print "caught"
    end try
    print lasterror + " on line " + lasterrorline + ": " + lasterrormessage

vai mostrar

    0
    caught
    50 on line 3: Division by zero

Veja mais exemplos de utilização nas páginas [OnError](./onerror.md) e [ThrowError](./throwerror.md).

### Ver também

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Histórico

|        |                |
|--------|----------------|
| 0.9.6z | Novo nesta versão |
