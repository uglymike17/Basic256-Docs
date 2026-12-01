---
title: "Getsetting"
sidebar_label: "Getsetting"
---

## GetSetting (Função)

### Formato

**getsetting** ( [nome_do_programa](./stringexpressions.md), [nome_da_chave](./stringexpressions.md) )

devolve [expressão_string](./stringexpressions.md)

### Descrição

Lê uma definição do registo do sistema (ou de outro armazenamento persistente). Esta função precisa do [nome_do_programa](./stringexpressions.md) e do [nome_da_chave](./stringexpressions.md) para aceder a uma definição guardada anteriormente. Se a definição pedida nunca tiver sido guardada, é devolvida a string vazia “”.

O valor guardado fica disponível para outros programas BASIC-256 e deve continuar disponível durante bastante tempo.

Esta instrução pode estar desativada por razões de segurança do sistema. A disponibilidade pode ser configurada no IDE, no menu Editar\>Preferências.

### Exemplo

    setsetting "thisprogram", "testsetting", "value of setting"
    print getsetting("thisprogram", "testsetting")

vai mostrar

    value of setting

### Ver também

[SetSetting](./setsetting.md)

### Novo na versão

0.9.6.38
