---
title: "Instructions composées"
sidebar_label: "Instructions composées"
---

#### Instruction composée

Plusieurs instructions peuvent figurer sur une même ligne si on les sépare par un : (deux-points) ; c’est ce qu’on appelle une instruction composée. Dans le langage, une instruction seule est elle aussi considérée comme une « instruction composée ».

    total= 0: for t=1 to 10: total = total + t: next t: print "le total de 1 à 10 est " + total

Faites particulièrement attention quand une ligne composée contient une instruction [if/then](./if.md) : tout ce qui suit le **then** sur la ligne n’est exécuté que si la condition est vraie.
