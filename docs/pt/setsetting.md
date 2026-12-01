---
title: "Setsetting"
sidebar_label: "Setsetting"
---

## SetSetting (Instrução)

### Formato

**setsetting** [nome_do_programa](./stringexpressions.md), [nome_da_chave](./stringexpressions.md), [expressão_string](./stringexpressions.md)\
**setsetting** ( [nome_do_programa](./stringexpressions.md), [nome_da_chave](./stringexpressions.md), [expressão_string](./stringexpressions.md) )

### Descrição

Guarda uma [expressão_string](./stringexpressions.md) no registo do sistema (ou noutro armazenamento persistente). O [nome_do_programa](./stringexpressions.md) e o [nome_da_chave](./stringexpressions.md) servem para organizar as definições e garantir que são encontradas quando são precisas e que não são alteradas por engano por outro programa.

O valor guardado fica disponível para outros programas BASIC-256 e deve continuar disponível durante bastante tempo.

Esta instrução pode estar desativada por razões de segurança do sistema. A disponibilidade pode ser configurada no IDE, no menu Editar\>Preferências.

### Exemplo

    setsetting "thisprogram", "testsetting", "value of setting"
    print getsetting("thisprogram", "testsetting")

vai mostrar

    value of setting

### Ver também

[GetSetting](./getsetting.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.38 | Novo nesta versão |
