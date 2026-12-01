---
title: "Opensavefiledialog"
sidebar_label: "Opensavefiledialog"
---

## OpenFileDialog (Função) e SaveFileDialog (Função)

### Formato

**openfiledialog** ( [mensagem](./stringexpressions.md), [caminho](./stringexpressions.md), [filtro](./stringexpressions.md) )\
**savefiledialog** ( [mensagem](./stringexpressions.md), [caminho](./stringexpressions.md), [filtro](./stringexpressions.md) )

devolve [nome_do_ficheiro](./stringexpressions.md), ou “” se não tiver sido escolhido nenhum ficheiro.

### Descrição

Mostra uma caixa de diálogo do sistema que permite ao utilizador escolher um ficheiro existente (abrir/guardar) ou um nome de ficheiro novo (guardar). A função tem três parâmetros: 1) uma mensagem que aparece no topo da caixa de diálogo, 2) o caminho ou nome de ficheiro onde a caixa de diálogo abre, e 3) uma string com filtros para tipos de ficheiro específicos.

Se o caminho for a string vazia ’’, é aberta a pasta atual. Os filtros podem ser indicados no formato “nome (\*.ext \*.ext…)”; se quiser vários filtros, tem de os separar com dois pontos e vírgulas seguidos (;;).

#### - Exemplo

    f = openfiledialog("",".","Images (*.png *.xpm *.jpg);;Text files (*.txt);;XML files (*.xml)")
    print f

### Permissões

Um caminho devolvido por qualquer destas funções foi escolhido pelo utilizador, e pode depois ser aberto sem mais perguntas, mesmo que fique fora da pasta do próprio programa. É a forma arrumada de um programa trabalhar com um ficheiro noutro sítio do computador. Veja [Permissões de ficheiros e pastas](./filepermissions.md).

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Novo na versão

2.0.0.6
