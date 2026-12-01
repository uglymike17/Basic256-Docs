---
title: "Try / Catch / EndTry"
sidebar_label: "Try / Catch / EndTry"
---

## Try / Catch / EndTry (Instrução)

### Formato

**try**\
(tab)[instrução(ões)](./programsyntax.md)\
**catch**\
(tab)[instrução(ões)](./programsyntax.md)\
**end try**

### Descrição

Executa as [instruções](./programsyntax.md) dentro do try. Se acontecer um erro ou um aviso de execução, o resto da parte try é saltado e o programa salta para o código do catch. Se nada correr mal, a parte catch é saltada. Em qualquer dos casos, o programa continua depois de **end try**, que também se pode escrever **endtry**.

- Os erros que acontecem dentro de uma [Subroutine](./subroutine.md) ou de uma [Function](./function.md) chamada a partir do try também são apanhados.
- Um try pode estar dentro de outro try. Um erro na parte catch do interior vai para o catch exterior.
- Um try tem prioridade sobre uma rotina [OnError](./onerror.md): um erro dentro de um try vai para o seu catch.

No catch, [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md) e [LastErrorMessage](./lasterrormessage.md) dizem que erro foi.

### Exemplo

    for t = -1 to 1
       try
          print "9/"+t + "= " + (9/t)
       catch
          print "division by zero"
       end try
    next t

vai mostrar

    9/-1= -9.0
    division by zero
    9/1= 9.0

### Ver também

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Histórico

|         |                |
|---------|----------------|
| 1.0.0.2 | Novo nesta versão |
