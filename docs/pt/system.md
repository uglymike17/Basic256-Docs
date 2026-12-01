---
title: "System"
sidebar_label: "System"
---

## System (Instrução)

### Formato

**system** [expressão](./expressions.md)\
**system** ( [expressão](./expressions.md) )

### Descrição

Executa um comando ou outro programa e espera até ele terminar. ATENÇÃO: esta instrução pode ser muito perigosa. Use-a só se souber o que está a fazer.

O programa indicado em primeiro lugar na string é iniciado diretamente, com o resto da string como argumentos. Não é aberta nenhuma janela de terminal nem é usado nenhum interpretador de comandos, e o que o comando escrever é deitado fora. Os comandos que fazem parte de um interpretador de comandos em vez de serem programas à parte — **dir**, **copy** e **del** no Windows — precisam que o interpretador seja indicado: system "cmd /c dir > files.txt" escreve a lista de ficheiros em files.txt, enquanto system "dir" não faz nada, sem avisar.

A instrução está desligada, a não ser que Preferências/Avançado/“Permitir a instrução SYSTEM” a permita. Com **Não permitir**, a predefinição, para o programa com o erro “You do not have permission to use this statement/function.” Com **Pedir confirmação ao utilizador**, o BASIC256 mostra o comando e pergunta primeiro; um programa executado com --silent não pode ser questionado e é recusado. **Permitir** executa todos os comandos sem perguntar.

### Exemplo

    system "notepad"
    print "Notepad has been closed."

No Windows, abre o Bloco de Notas e mostra a mensagem quando o Bloco de Notas é fechado.

### Ver também

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Histórico

|        |                |
|--------|----------------|
| 0.9.5h | Novo nesta versão |
