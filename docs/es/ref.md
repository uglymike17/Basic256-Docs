---
title: "Ref"
sidebar_label: "Ref"
---

## Ref (Función)

### Formato

subroutine nombre_de_subrutina ( ***ref(**variable**)**,variable* )\
call nombre_de_subrutina ( // ref(variable),variable// )\
\
function nombre_de_función ( ***ref(**variable**)**,variable* )\
nombre_de_función ( *ref(variable),variable* )\
devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Por defecto, los valores se pasan a las [subrutinas](./subroutine.md) y [funciones](./function.md) por valor. Esto significa que el valor que indicas al llamar a la rutina se copia en una variable que pertenece a la rutina y es totalmente local a ella.\
La declaración **ref()** permite pasar a la rutina una referencia a una variable o a un array. Cuando la rutina cambia el valor de una variable referenciada, el cambio se hace en realidad sobre la variable original usada en la llamada.

### Ejemplo

    dim a(10)
    call assignarray(ref(a),10)
    print "total="+totalarray(ref(a),10)
    end

    subroutine assignarray(ref(array), arraylen)
       # asignar los elementos del array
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

muestra\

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

### Véase también

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.9.13 | Nuevo en esta versión  |
