---
title: "Debugging in the IDE"
sidebar_label: "Debugging in the IDE"
---

## Debugging in the IDE

When a program does not do what you expect, the debugger in the IDE lets you watch it work. It runs the program one line at a time, highlights the line that is about to run, and shows every variable in the Variable Watch window as it changes.

### The Run menu

| Command | Key | What it does |
|-----------------------|-----------|--------------------------------------------------------|
| Run | F5 | run the program normally |
| Debug | Ctrl+F5 | start the program in the debugger, stopped before its first line |
| Step | F11 | run one line and stop again |
| Step Over | F10 | run the whole line, including any GOSUB, subroutine or function it calls, and stop on the next line |
| Step Out | Shift+F11 | run on until the GOSUB, subroutine or function the program is in has returned |
| Run to | Ctrl+F11 | run on until the next breakpoint |
| Pause | F6 | stop a running program at the next line it reaches |
| Stop | Shift+F5 | end the program |
| Clear all breakpoints | | remove every breakpoint from the program |

Debug, Step, Run to, Pause and Stop are on the main toolbar too. Step Over and Step Out are in the Run menu only.

### Breakpoints

Click in the grey strip beside a line number to set a breakpoint: a red dot appears, and **Run to** stops just before that line runs. Click the dot again to remove it. Breakpoints can be set before a run and while the debugger is stopped, but not during a normal Run.

### Step, Step Over and Step Out

The three step commands differ only in what they do with a [Gosub](./gosub.md), a [Call](./call.md) to a subroutine or a [Function](./function.md):

- **Step** goes into it, and stops on its first line.
- **Step Over** runs the whole line, including everything it calls, and stops on the next line.
- **Step Out** runs on until the GOSUB, subroutine or function the program is in has returned, and stops back on the line that called it, so you can see what happens to the result. It can only be chosen while the program is stopped inside one.

How it works: the debugger keeps count of how deep the program is in calls. Every GOSUB, CALL or function call adds one, and every RETURN (or END SUBROUTINE, END FUNCTION) takes one away; the main program is at depth 0. When you press **Step Over**, the debugger notes the depth it is stopped at and runs on until it reaches a line at that depth or less. **Step Out** runs on until it reaches a line at a smaller depth. Because only the depth counts, a function that calls itself works too: Step Over on a line that calls it runs all the calls inside, however many there are. Step Over on the last line of a function goes back to the line that called it, just like Step Out.

Both still stop at a breakpoint or an error on the way, and they go at the debugging speed set in Preferences, like **Run to**.

    total = 0
    for i = 1 to 3
       total = total + square(i)
    next i
    print total
    end

    function square(n)
       return n * n
    end function

Start it with **Debug** and press **Step** until line 3 is highlighted, then press **Step** once more: the debugger goes into square and stops on return n * n. Press **Step Out** and it is back on line 3, where the result is added to total. Press **Step Over** on line 3 instead, and square runs without stopping; the debugger stops on line 4.

### The Variable Watch window

**View ▸ Variable Watch Window** shows it. Each variable has a row with three columns:

- **Level - Name**: level 0 is the main program. The variables of a [Function](./function.md) or [Subroutine](./subroutine.md) have level 1, those of a function called from that one level 2, and so on; they disappear when it returns.
- **Ty**: **I** integer, **F** float, **S** string, **A** array, **M** map, **REF** a variable passed with [Ref](./ref.md).
- **Value**: an array shows its size, such as [3] or [10,4], and a map how many keys it has; click the arrow in front of it to see the elements.

To keep the window quick, an array or a map shows its first 1000 elements, followed by a row that says how many more there are, and a string shows its first 1000 characters.

During a normal Run the window is not kept up to date. The [VariableWatch](./variablewatch.md) statement puts one variable in it while the program runs without the debugger, which is handy in a game loop where stepping would be too slow.

### Debugging speed

**Edit ▸ Preferences** has a **Debugging Speed** slider on its **User** tab. It sets how **Run to** goes on its way to a breakpoint. Anywhere but the **Fast** end, it highlights each line as it runs and waits a little after every one, so you can follow the program. At the **Fast** end, **Run to** runs at full speed and the Variable Watch window is brought up to date when the program stops. That is the setting to use when a breakpoint sits behind a lot of work, such as drawing a fractal.

### Pause

**Pause** stops a running program at the next line it reaches, whether it was started with **Run** or with **Debug**. From there on it is a Debug run: the Variable Watch window fills in with every variable, and you can step, set breakpoints, run to one, or stop. It is the quickest way to find out where a program is stuck in a loop.

### When the program stops on an error

In a Debug run an error does not end the program straight away. The program stops on the line with the error, which is highlighted, and the status bar says that it stopped on an error, so you can first look at the variables that led to it. Press **Stop** to end the run. Errors caught with [Try](./try.md) or [OnError](./onerror.md) are handled as usual, and a normal Run still ends at an error.

### A program that hides the editor

A program can hide the Edit window with [EditVisible](./editvisible.md) 0. Whenever the debugger stops, at a breakpoint, a step, a Pause or an error, the Edit window is shown again with the line it stopped on in view.

### Included files

The debugger steps through the main program only. Code in a file brought in with [Include](./include.md) runs without stopping, breakpoints included, and a **Pause** takes effect once the program is back in the main program.

### Example

This program should print the average of five test scores, 79.8, but it prints 17.6:

    scores = {72, 85, 90, 64, 88}
    for i = 0 to 4
       total = 0
       total = total + scores[i]
    next i
    print "Average: " + total / 5

Start it with **Debug** and press **Step** a few times while you watch total in the Variable Watch window. Every time round the loop, line 3 sets total back to 0, so at the end it holds only the last score, and 88 / 5 is 17.6. Moving total = 0 above the for fixes it.

### See Also

[Command Line Options](./commandline.md), [EditVisible](./editvisible.md), [Include](./include.md), [OnError](./onerror.md), [Ref](./ref.md), [Try](./try.md), [VariableWatch](./variablewatch.md)

### Availability

Pause, stopping on an error, full-speed Run to, showing the editor when the debugger stops, Step Over and Step Out are part of the [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256), and were added in BASIC-256 2.3.3.
