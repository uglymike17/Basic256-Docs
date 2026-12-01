---
title: "Portin"
sidebar_label: "Portin"
---

## PortIn (Função)

### Formato

**portin** ( *número_da_porta_es* )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Lê uma porta de E/S do sistema e devolve o seu valor (0-255).

Ler e escrever portas de E/S do sistema pode ser perigoso e dar resultados imprevisíveis. Esta instrução pode estar desativada por razões de segurança do sistema. A disponibilidade pode ser configurada no IDE, no menu Editar\>Preferências.

Só está disponível na versão para Windows. Está desativada por predefinição desde a versão 2.0.0. Se precisar desta funcionalidade, pode instalar as bibliotecas inpout32.dll de <http://www.highrez.co.uk/Downloads/InpOut32/> e compilar a partir do código-fonte.

### Exemplo

Veja o exemplo na página [PortOut](./portout.md).

### Ver também

[PortIn](./portin.md), [PortOut](./portout.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.41 | Novo nesta versão |
