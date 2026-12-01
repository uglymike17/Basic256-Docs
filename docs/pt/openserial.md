---
title: "Openserial"
sidebar_label: "Openserial"
---

## OpenSerial (Instrução)

### Formato

**openserial** [número_de_ficheiro_aberto](./integerexpressions.md), *nome_da_porta*\
**openserial** [número_de_ficheiro_aberto](./integerexpressions.md), *nome_da_porta*, *velocidade*\
**openserial** [número_de_ficheiro_aberto](./integerexpressions.md), *nome_da_porta*, *velocidade*, *bits_de_dados*\
**openserial** [número_de_ficheiro_aberto](./integerexpressions.md), *nome_da_porta*, *velocidade*, *bits_de_dados*, *bits_de_paragem*\
**openserial** [número_de_ficheiro_aberto](./integerexpressions.md), *nome_da_porta*, *velocidade*, *bits_de_dados*, *bits_de_paragem*, *paridade*\
**openserial** [número_de_ficheiro_aberto](./integerexpressions.md), *nome_da_porta*, *velocidade*, *bits_de_dados*, *bits_de_paragem*, *paridade*, *controlo_de_fluxo*\

### Descrição

Esta instrução abre uma porta série do computador para entrada e saída. Usa a mesma numeração de ficheiros que [open](./open.md) e [openb](./open.md), e a maior parte das instruções de controlo de ficheiros pode ser usada para receber e enviar dados por uma porta série.

#### Velocidades (baud)

|                     |              |
|---------------------|--------------|
| 300                 |              |
| 1200                |              |
| 9600                | PREDEFINIÇÃO |
| 19200               |              |
| 38400               |              |
| Há outras possíveis |              |

#### Bits de dados

|     |              |
|-----|--------------|
| 5   |              |
| 6   |              |
| 7   |              |
| 8   | PREDEFINIÇÃO |

#### Bits de paragem

|     |              |
|-----|--------------|
| 1   | PREDEFINIÇÃO |
| 2   |              |

#### Paridade

|     |                 |              |
|-----|-----------------|--------------|
| 0   | Nenhuma (None)  | PREDEFINIÇÃO |
| 1   | Ímpar (Odd)     |              |
| 2   | Par (Even)      |              |
| 3   | Espaço (Space)  |              |
| 4   | Marca (Mark)    |              |

#### Controlo de fluxo

|     |                     |              |
|-----|---------------------|--------------|
| 0   | Nenhum (None)       | PREDEFINIÇÃO |
| 1   | Hardware            |              |
| 2   | Software            |              |

### Nota

O BASIC256 pode ter até 8 ficheiros abertos ao mesmo tempo. Os ficheiros são numerados de 0 a 7. Abrir um ficheiro num número que já tem outro ficheiro aberto fecha esse ficheiro.

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|         |     |
|---------|-----|
| 1.1.4.0 | Novo |
