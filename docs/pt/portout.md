---
title: "Portout"
sidebar_label: "Portout"
---

## PortOut (Instrução)

### Formato

**portout** *número_da_porta_es*, [expressão_inteira](./integerexpressions.md)\
**portout** ( *número_da_porta_es*, [expressão_inteira](./integerexpressions.md) )

### Descrição

Escreve um valor (0-255) numa porta de E/S do sistema.

Ler e escrever portas de E/S do sistema pode ser perigoso e dar resultados imprevisíveis. Esta instrução pode estar desativada por razões de segurança do sistema. A disponibilidade pode ser configurada no IDE, no menu Editar\>Preferências.

Só está disponível na versão para Windows. Está desativada por predefinição desde a versão 2.0.0. Se precisar desta funcionalidade, pode instalar as bibliotecas inpout32.dll de <http://www.highrez.co.uk/Downloads/InpOut32/> e compilar a partir do código-fonte.

### Exemplo

    for y = 0 to 255
       portout 0x378,y
       print y + " " + portin(0x379)
       pause .1
    next

envia os números de 0 a 255 para a primeira porta paralela de impressora padrão e mostra o valor do registo de estado.

### Ver também

[PortIn](./portin.md), [PortOut](./portout.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.41 | Novo nesta versão |
