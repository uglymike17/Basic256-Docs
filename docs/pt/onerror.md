---
title: "OnError"
sidebar_label: "OnError"
---

## OnError (Instrução)

### Formato

**onerror** [etiqueta](./labelprogramsyntax.md)\
**onerror** *nome_da_subrotina* **( )**

### Descrição

Define uma rotina de tratamento de erros. A partir daí, quando acontece um erro ou um aviso de execução, o BASIC-256 executa essa rotina em vez de parar o programa.

- **onerror** *etiqueta* executa o código na [etiqueta](./labelprogramsyntax.md), como um [Gosub](./gosubreturn.md). Esse código tem de terminar com um [Return](./gosubreturn.md).
- **onerror** *nome_da_subrotina*() chama a [Subroutine](./subroutine.md). Os parênteses são obrigatórios: sem eles, o nome é tomado como uma etiqueta. A subrotina não pode ter parâmetros.

Quando a rotina termina, o programa continua na instrução que teve o erro. A operação que falhou dá um valor vazio: 0 num cálculo, uma string vazia numa string. Dentro da rotina, [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md), [LastErrorMessage](./lasterrormessage.md) e [LastErrorExtra](./lasterrorextra.md) dizem o que correu mal.

As rotinas de tratamento são guardadas numa pilha, por isso a ativa é a última definida que não foi removida com [OffError](./offerror.md). Um erro dentro de um [Try / Catch / End Try](./try.md) vai para o catch desse bloco, e não para a rotina.

Se a própria rotina provocar um erro, ela é chamada outra vez para esse erro, e outra: o programa não para sozinho. Mantenha a rotina simples.

### Exemplo

    # apanhar erros com uma etiqueta
    onerror nicetrap
    print 1
    print 10 / 0
    open 99, "bogus.file"
    print "Runs Anyway"

    # desligar o tratamento, e parar no próximo erro (o comportamento predefinido)
    offerror
    print 2
    print 10 / 0
    print "never get here"
    end

    nicetrap:
    print "trap - line " + lasterrorline + " - error " + lasterror + " - " + lasterrormessage
    return

vai mostrar

    1
    trap - line 4 - error 50 - Division by zero
    0.0
    trap - line 5 - error 5 - Invalid File Number
    Runs Anyway
    2
    ERROR on line 11: Division by zero.

O mesmo com uma subrotina:

    # apanhar erros com uma subrotina
    onerror trap()
    print "z = " + z
    x = 10 / 0
    print "x = " + x
    end

    subroutine trap()
       print "error " + lasterror + " on line " + lasterrorline + ": " + lasterrormessage
    end subroutine

vai mostrar

    error 13 on line 3: Variable z has not been assigned a value
    z =
    error 50 on line 4: Division by zero
    x = 0.0

Veja mais um exemplo de utilização na página [ThrowError](./throwerror.md).

### Ver também

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Histórico

|        |                |
|--------|----------------|
| 0.9.6z | Novo nesta versão |
