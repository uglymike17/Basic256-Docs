---
title: "Maximize"
sidebar_label: "Maximize"
---

## Maximize (Instrução)

### Formato

**maximize** ( [expressão_booleana](./booleanexpressions.md) )\
**maximize** [expressão_booleana](./booleanexpressions.md)

### Descrição

Maximiza ou restaura, a partir de um programa, a janela principal do BASIC-256 — a que contém as janelas de edição, de texto e de gráficos.

**maximize 1** faz exatamente o que faz o botão de maximizar da própria janela, e **maximize 0** faz o que faz o botão de restaurar, devolvendo à janela o tamanho e a posição que tinha antes de ser maximizada.

As janelas lá dentro repartem o espaço extra da mesma forma que quando maximiza à mão: a janela de edição fica com no máximo dois terços da largura, e as janelas de gráficos e de texto repartem o resto.

Como este é o estado normal da janela e não uma definição própria, é memorizado com o resto da geometria das janelas quando o BASIC-256 fecha, tal como quando carrega nesses botões. Um programa que maximiza a janela deixa-a, portanto, maximizada da próxima vez que o BASIC-256 arrancar. Acrescente um **maximize 0** no fim do programa se não for isso que pretende.

Ao contrário de [EditVisible](./editvisible.md), [GraphVisible](./graphvisible.md) e [OutputVisible](./outputvisible.md), que mostram e escondem os painéis dentro da janela principal, **maximize** muda a própria janela principal. As duas coisas podem combinar-se — esconda os painéis de que não precisa e maximize o que sobra.

Há dois casos em que a instrução não faz nada:

- Um programa iniciado com a [opção da linha de comandos](./commandline.md) **-f** (**--full**) é redimensionado para encher o ecrã disponível sem nunca ser maximizado, por isso **maximize 0** não encontra nada para restaurar. **maximize 1** continua a funcionar.
- Um programa iniciado com **-s** (**--silent**) não tem nenhuma janela no ecrã, por isso nenhum dos valores tem onde atuar.

### Exemplo

    print "filling the screen"
    editvisible 0
    maximize 1
    pause 2

    print "and back the way it was found"
    maximize 0
    editvisible 1

### Ver também

[Opções da linha de comandos](./commandline.md), [EditVisible](./editvisible.md), [Graphsize](./graphsize.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md), [MainToolbarVisible](./maintoolbarvisible.md), [Ostype](./ostype.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [System](./system.md), [Version](./version.md)

### Novo na versão

2.1.0.0
