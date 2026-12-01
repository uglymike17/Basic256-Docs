---
title: "Permissões de ficheiros e pastas"
sidebar_label: "Permissões de ficheiros"
---

## Permissões de ficheiros e pastas

### Descrição

Os programas BASIC-256 são partilhados, descarregados e passados de mão em mão, e muitas vezes são executados por alguém que não os escreveu e não os leu. Para que um programa não possa, sem ninguém dar por isso, estragar, apagar ou ler ficheiros noutros sítios do computador, todas as instruções que indicam um ficheiro ou uma pasta são verificadas antes de serem executadas.

**Um programa pode usar livremente a sua própria pasta.** A pasta de onde o programa foi carregado, e todas as pastas abaixo dela, pertencem ao programa. Criar, ler, escrever e apagar ficheiros aí acontece sem perguntas. A maior parte dos programas nunca mexe em mais nada e não é afetada por isto.

Quando o programa é executado a partir do IDE, essa pasta é aquela onde o ficheiro do programa está guardado. Quando é executado a partir da linha de comandos, é a pasta em que estava quando iniciou o BASIC-256.

**Tudo o que está fora dessa pasta é decisão do utilizador**, não do programa.

### Instruções que são verificadas

| Instrução | O que é verificado |
|----|----|
| [Open](./open.md), [Openb](./open.md) | o ficheiro que está a ser aberto |
| [Kill](./kill.md) | o ficheiro que está a ser apagado |
| [MkDir](./mkdir.md) | a pasta que está a ser criada |
| [ImgSave](./imgsave.md) | o ficheiro de imagem que está a ser escrito |
| [DbOpen](./dbopen.md) | o ficheiro de base de dados que está a ser aberto |
| [DbExecute](./dbexecute.md), [DbOpenSet](./dbopenset.md) | o ficheiro indicado numa instrução `ATTACH DATABASE` ou `VACUUM INTO` |

### Instruções que não são verificadas

[Read](./read.md), [Readline](./readline.md), [Readbyte](./readbyte.md), [Write](./write.md), [Writeline](./writeline.md), [Writebyte](./writebyte.md), [Seek](./seek.md), [Reset](./reset.md), [Close](./close.md), [Eof](./eof.md) e [Size](./size.md) **não** são verificadas em separado. Trabalham todas sobre um ficheiro que [Open](./open.md) já abriu, e a decisão foi tomada nesse momento. Um programa que escreve dez mil linhas é questionado no máximo uma vez, quando abre o ficheiro.

[Exists](./exists.md), [Dir](./dir.md), [Currentdir](./currentdir.md) e [Changedir](./changedir.md) não leem nem alteram o conteúdo de nenhum ficheiro e não são verificadas.

### Como é pedida a autorização

Quando é executado no IDE, um programa que tenta chegar fora da sua pasta faz aparecer uma janela com o caminho completo que está a tentar usar e três respostas possíveis:

| Resposta | Significado |
|----|----|
| Não permitir (Don't allow) | A instrução falha com um erro. É a resposta predefinida se a janela for fechada. |
| Permitir uma vez (Allow once) | Esta instrução avança. A próxima volta a perguntar. |
| Permitir durante esta execução (Allow for this run) | Não se pergunta mais nada até o programa parar. |

Aqui não existe, de propósito, um “não voltar a perguntar”: a resposta mais larga que é oferecida termina quando o programa termina.

Uma resposta duradoura define-se em **Preferências**, no separador Avançado, em *Permitir ficheiros fora da pasta do programa*:

| Definição | Significado |
|----|----|
| Não permitir | Chegar fora da pasta falha sempre. |
| Pedir confirmação ao utilizador | Aparece a janela descrita acima. É a predefinição. |
| Permitir | Sem verificação; pode ser usado qualquer ficheiro do computador. |

As Preferências podem ser protegidas com uma palavra-passe, por isso uma escola ou um pai pode definir isto uma vez e fixá-lo.

Quando o programa é executado a partir da linha de comandos com `-s` ou `--silent`, não há ninguém a quem perguntar, por isso um programa que tente chegar fora da sua pasta é recusado.

Na versão para o navegador não há qualquer verificação. Os ficheiros que um programa vê aí são privados do navegador e dessa página, e não conseguem chegar ao resto do computador.

### Coisas que convém saber

**[Changedir](./changedir.md) não muda a fronteira.** A pasta que um programa pode usar é fixada quando o programa arranca. `changedir` muda o diretório de trabalho, por isso um nome de ficheiro simples passa a ser procurado noutro sítio, mas a área que o programa pode usar não o acompanha.

**Os caminhos são resolvidos antes de serem verificados.** `"../../wages.txt"` é resolvido para o ficheiro real que indica, tal como os atalhos e as ligações simbólicas. Um caminho que sai da pasta e volta a entrar nela — por exemplo `"pictures/../notes.txt"` — está dentro da pasta e é permitido.

**Um ficheiro escolhido pelo utilizador já está autorizado.** Quando um caminho vem de [OpenFileDialog ou SaveFileDialog](./opensavefiledialog.md), foi o próprio utilizador que escolheu esse ficheiro, por isso não se pergunta mais nada sobre ele, mesmo que esteja noutro sítio do computador. É a forma arrumada de um programa trabalhar com um ficheiro fora da sua pasta.

**Ser recusado é um erro que o programa pode apanhar.** É o `ERROR_PERMISSION`, número 46, *You do not have permission to use this statement/function*, e a mensagem indica o caminho. Um programa a quem possa ser razoavelmente dito que não pode pôr a instrução num bloco [Try / Catch](./try.md) e continuar.

### Bases de dados

[DbOpen](./dbopen.md) é verificada, mas isso só cobre o primeiro ficheiro. O SQLite pode ser mandado abrir mais ficheiros a partir de uma ligação já aberta, por isso o ficheiro indicado por `ATTACH DATABASE` ou por `VACUUM INTO` é verificado da mesma maneira. Anexar uma segunda base de dados ao lado do programa funciona como sempre; anexar uma noutro sítio é recusado.

Há duas formas que são recusadas logo, em vez de verificadas, porque não é possível saber de antemão o que fariam: um nome escrito como URI `file:`, que traz as suas próprias definições, e um nome construído por uma expressão em vez de escrito como texto. `ATTACH DATABASE ':memory:'` não precisa de ficheiro e é sempre permitido.

### Remover pastas

Não existe uma instrução `rmdir`. Para remover uma pasta, use a instrução [System](./system.md) para executar o comando que o sistema operativo oferece para isso; essa instrução é controlada à parte por *Permitir a instrução SYSTEM* nas Preferências e está desligada por predefinição. No Windows, `rmdir` faz parte do interpretador de comandos e não é um programa à parte, por isso tem de ser executado como `system "cmd /c rmdir myfolder"`.

### Rede

[NetListen](./netlisten.md) só aceita ligações deste computador, a não ser que isso seja alterado nas Preferências. Veja essa página.

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [System](./system.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

Introduzido depois da versão 2.2.0.
