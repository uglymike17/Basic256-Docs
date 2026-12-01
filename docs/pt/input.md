---
title: "Input"
sidebar_label: "Input"
---

## Input (Instrução)

### Formato

**input** [mensagem](./expressions.md), [variável](./variables.md)\
**input** [variável](./variables.md)\
**input** [mensagem](./expressions.md), [variável_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input** [variável_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input** [mensagem](./expressions.md), [variável_array](./arrays.md) \[ [índice_da_linha](./integerexpressions.md), [índice_da_coluna](./integerexpressions.md) \]\
**input** [variável_array](./arrays.md) \[ [índice_da_linha](./integerexpressions.md), [índice_da_coluna](./integerexpressions.md) \]\
**input float** [mensagem](./expressions.md), [variável](./variables.md)\
**input float** [variável](./variables.md)\
**input float** [mensagem](./expressions.md), [variável_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input float** [variável_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input float** [mensagem](./expressions.md), [variável_array](./arrays.md) \[ [índice_da_linha](./integerexpressions.md), [índice_da_coluna](./integerexpressions.md) \]\
**input float** [variável_array](./arrays.md) \[ [índice_da_linha](./integerexpressions.md), [índice_da_coluna](./integerexpressions.md) \]\
**input integer** [mensagem](./expressions.md), [variável](./variables.md)\
**input integer** [variável](./variables.md)\
**input integer** [mensagem](./expressions.md), [variável_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input integer** [variável_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input integer** [mensagem](./expressions.md), [variável_array](./arrays.md) \[ [índice_da_linha](./integerexpressions.md), [índice_da_coluna](./integerexpressions.md) \]\
**input integer** [variável_array](./arrays.md) \[ [índice_da_linha](./integerexpressions.md), [índice_da_coluna](./integerexpressions.md) \]\
**input string** [mensagem](./expressions.md), [variável](./variables.md)\
**input string** [variável](./variables.md)\
**input string** [mensagem](./expressions.md), [variável_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input string** [variável_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input string** [mensagem](./expressions.md), [variável_array](./arrays.md) \[ [índice_da_linha](./integerexpressions.md), [índice_da_coluna](./integerexpressions.md) \]\
**input string** [variável_array](./arrays.md) \[ [índice_da_linha](./integerexpressions.md), [índice_da_coluna](./integerexpressions.md) \]\

### Descrição

Espera que o utilizador escreva uma linha de texto na área de texto. Quando o utilizador carrega na tecla Enter, o que escreveu é guardado numa [variável](./variables.md).\
Com INPUT simples, se o utilizador escrever um número válido, este é convertido e guardado como inteiro ou como decimal. Se INPUT não conseguir converter o que foi escrito, guarda-o como string.\
Pode forçar a conversão de tipo com INPUT FLOAT, INPUT INTEGER ou INPUT STRING.\
Opcionalmente, pode ser mostrada ao utilizador uma [mensagem](./expressions.md) a pedir o valor.\
Também se podem indicar elementos de arrays.

### Ver também

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Histórico

|  |  |
|----|----|
| 1.99.99.14 | Acrescentados INPUT FLOAT, INPUT INTEGER e INPUT STRING; INPUT passou a tentar dar à variável o tipo certo (inteiro, decimal ou string) conforme o que o utilizador escreve. |
