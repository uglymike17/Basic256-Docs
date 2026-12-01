---
title: "Opções da linha de comandos"
sidebar_label: "Opções da linha de comandos"
---

## Opções da linha de comandos

### Descrição

Quando executa o BASIC256 a partir da linha de comandos (shell ou cmd), pode indicar opções que mudam a interface (UI) e a forma como ela se comporta. As opções estão na tabela abaixo. Cada opção tem uma forma curta e uma ou mais formas longas; ambas fazem exatamente o mesmo.

|  |  |
|----|----|
| Opção | Descrição/Utilização |
| -h, --help | Mostra a lista de opções e termina. No Windows, -? faz o mesmo. |
| --help-all | Como --help, mas também lista as opções que o próprio Qt entende. |
| -v, --version | Mostra a versão do BASIC256 e termina. |
| -l, --lang, --language *idioma* | Define o idioma/região. Há traduções para “de”, “en”, “es”, “fr”, “it”, “nl”, “pt” e “ru”. Uma região com país, como “pt_BR”, recorre à parte do idioma. Sem esta opção é usada a região do sistema. |
| -r, --run | Carrega e executa o programa, mostrando o código e permitindo ao utilizador voltar a executá-lo. |
| -a, --app, --application | Carrega e executa o programa em modo de aplicação, fechando o BASIC-256 quando o programa termina. |
| -g, --graph | Carrega e executa o programa mostrando só a janela da área de gráficos. |
| -t, --text | Carrega e executa o programa mostrando só a janela da área de texto. |
| -f, --full | Com -r, -a, -g ou -t: ajusta a janela a todo o ecrã disponível. Sozinha, é ignorada. |
| -s, --silent | Executa o programa sem qualquer interface gráfica. A saída de PRINT vai para a saída padrão, os erros vão para a saída de erro padrão e o código de saída do processo indica se o programa teve êxito. Exige um nome de ficheiro e não pode ser combinada com -r, -a, -g ou -t. |

Também se pode indicar na linha de comandos o nome de um programa BASIC256, mas este tem de terminar com a extensão <u>*.kbs*</u>. Esse ficheiro é carregado na janela de edição e executado automaticamente se também for indicada a opção -r.

As opções -a, -g e -t são as que deve usar para executar um programa como uma aplicação, sem mostrar o código. Tenha em atenção que as instruções [GraphVisible](./graphvisible.md), [EditVisible](./editvisible.md) e [OutputVisible](./outputvisible.md) dentro de um programa são executadas enquanto ele corre, por isso um programa pode voltar a mostrar uma janela que a opção tinha escondido.

Sem um nome de ficheiro para executar, -r, -a, -g e -t são ignoradas e abre-se o IDE normal. -s é mais exigente: indica o problema na saída de erro padrão e termina com o código de saída 1, que é também o que acontece quando o ficheiro não pode ser carregado ou o programa termina com um erro. Um programa que corre até ao fim termina com o código de saída 0.

No Windows, o BASIC256 é um programa com janelas e não um programa de consola. Escreve a saída de --help e --version, e as mensagens e a saída de PRINT de -s, na consola a partir da qual foi iniciado; se for iniciado a partir do Explorador ou de um atalho, essa consola não existe e o texto não vai para lado nenhum.

### Exemplo

    basic256 -r hello.kbs

    basic256 -g -f Mandelbrot-256.kbs

    basic256 -s makeindex.kbs > index.txt

executa um programa no IDE, depois enche o ecrã só com os gráficos de um programa e, por fim, executa um programa sem nenhuma janela e guarda num ficheiro aquilo que ele mostra.

### Ver também

[EditVisible](./editvisible.md), [GraphVisible](./graphvisible.md), [OutputVisible](./outputvisible.md)

### Histórico

|            |                     |
|------------|---------------------|
| 0.9.6.67 | Novo nesta versão |
| 1.99.99.55 | Acrescentada a opção -a |
| 2.1 | Acrescentadas as opções -g, -t, -f e -s, e documentadas --help, --version e as formas longas das opções mais antigas |
