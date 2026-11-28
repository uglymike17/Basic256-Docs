---
title: "Expressions décimales"
sidebar_label: "Expressions décimales"
---

#### Expressions décimales

Les expressions qui retournent un nombre décimal, même s’il se termine par .0, sont appelées expressions décimales (à virgule flottante).

Quelques exemples :

| Expressions décimales |
|-----------------------|
| 3/7                   |
| float(56)             |
| sin(2\*pi)            |

Les très grands et très petits nombres décimaux peuvent aussi s’écrire en notation scientifique E (ajoutée dans la version 0.9.9.46). <https://fr.wikipedia.org/wiki/Notation_scientifique>

| Notation scientifique E |                |
|-------------------------|----------------|
| Notation E              | Nombre décimal |
| 2e0                     | 2              |
| 3e2                     | 300            |
| 1.234e10                | 12340000000    |
| -5.3e4                  | -53000         |
| 2e-1                    | 0.2            |
| 5.12e-9                 | 0.00000000512  |
