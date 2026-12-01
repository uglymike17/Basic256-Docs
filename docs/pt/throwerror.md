---
title: "ThrowError"
sidebar_label: "ThrowError"
---

## ThrowError (Instrução)

### Formato

**throwerror** *expressão_inteira*\
**throwerror** ( *expressão_inteira* )

### Descrição

Provoca um erro de execução com o número indicado. É tratado como qualquer outro erro: pode ser apanhado com [Try / Catch / EndTry](./try.md) ou com uma rotina [OnError](./onerror.md), e sem nenhuma delas o programa para. Provocado dentro de uma [Subroutine](./subroutine.md) ou de uma [Function](./function.md), salta logo para fora dela até ao catch.

Use um número que o próprio BASIC-256 não use (veja [Códigos de erro](./errorcodes.md)), por exemplo 1000 ou mais: [LastErrorMessage](./lasterrormessage.md) devolve então "User thrown error number". Um número que o BASIC-256 já usa recebe a mensagem desse erro.

### Exemplo

    for speed = 50 to 150 step 50
       try
          call setspeed(speed)
       catch
          print "error " + lasterror + ": " + lasterrormessage
       end try
    next speed
    end

    subroutine setspeed(s)
       if s > 100 then throwerror 1001
       print "speed set to " + s
    end subroutine

vai mostrar

    speed set to 50
    speed set to 100
    error 1001: User thrown error number

Com uma rotina [OnError](./onerror.md):

    onerror errortrap
    print "before error"
    throwerror 99
    print "after error"
    end

    errortrap:
    print "error " + lasterror + " happened"
    return

vai mostrar

    before error
    error 99 happened
    after error

### Ver também

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.75 | Novo nesta versão |
