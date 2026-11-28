---
title: "Ref"
sidebar_label: "Ref"
---

## Ref (Fonction)

### Format

subroutine subroutinename ( ***ref(**variable**)**,variable* )\
call subroutinename ( // ref(variable),variable// )\
\
function functionname ( ***ref(**variable**)**,variable* )\
functionname ( *ref(variable),variable* )\
retourne une [expression_entière](./integerexpressions.md)

### Description

Par défaut, les valeurs sont passées aux [sous-routines](./subroutine.md) et aux [fonctions](./function.md) par valeur : la valeur indiquée à l’appel est copiée dans une variable qui appartient à la routine et lui est entièrement locale.\
La déclaration **ref()** permet de passer à la routine une référence vers une variable ou un tableau. Quand la routine modifie la valeur d’une variable passée par référence, c’est en fait la variable d’origine, utilisée dans l’appel, qui est modifiée.

### Exemple

    dim a(10)
    call assignarray(ref(a),10)
    print "total="+totalarray(ref(a),10)
    end

    subroutine assignarray(ref(array), arraylen)
       # remplit les éléments du tableau
       for t = 0 to arraylen-1
          array[t]= t*t
        print array[t]
       next t
    end subroutine

    function totalarray(ref(array),arraylen)
       totalarray = 0
       for t = 0 to arraylen-1
          totalarray += array[t]
       next t
    end function

affiche\

    0
    1
    4
    9
    16
    25
    36
    49
    64
    81
    total=285

### Voir Aussi

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historique

|          |                         |
|----------|-------------------------|
| 0.9.9.13 | Nouveau dans la version |
