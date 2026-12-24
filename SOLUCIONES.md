# Soluciones de «Arregla el programa» y «Completa el programa»

Para el profesor. Los proyectos «Arregla» tienen un error a propósito; los «Completa» están a medio hacer.

## Arregla el contador (`scr06-arregla-contador`)

Sistemas de Control y Robótica I, UD06. Ficha «Eventos, variables y bucles en una placa» (actividad nueva).

Error escondido: «establecer vueltas a 0» está dentro del botón A, así que siempre muestra 1. Solución: dejarlo solo en «al iniciar».

## Arregla el robot que esquiva (`scr09-arregla-esquivar`)

Sistemas de Control y Robótica I, UD09. Ficha «Un robot que esquiva obstáculos» (actividad nueva).

Error escondido: la condición dice «mayor que 15» en lugar de «menor que 15», así que el robot gira sin parar cuando no hay nada delante y avanza contra los obstáculos.

## Arregla la lámpara (`taller08-arregla-lampara`)

Taller de programación y robótica, UD08. Ficha «Entradas: botones, luz y temperatura» (actividad nueva).

Error escondido: falta el «si no» con «borrar la pantalla», así que la lámpara se enciende y ya no se apaga nunca.

## Arregla el receptor (`taller09-arregla-radio`)

Taller de programación y robótica, UD09. Ficha «Comunicación por radio» (actividad nueva).

Error escondido: el receptor está en el grupo 8 y el emisor en el 7, así que no le llega nada. Solución: poner los dos en el mismo grupo.


# Completa el programa

## Completa piedra, papel o tijera (`scr-completa-piedra-papel-tijera`)

Sistemas de Control y Robótica I, Tema 2: Retos de MakeCode.

Qué falta: Faltan los casos mano = 1 (papel: cuadrado grande) y mano = 2 (tijera: icono Tijeras), con «si no, si».

## Completa la alarma de luz (`scr-completa-alarma-luz`)

Sistemas de Control y Robótica I, Tema 2: Retos de MakeCode.

Qué falta: Falta el «si no» que borra la pantalla y deja de sonar, y mostrar un icono de aviso mientras suena. El umbral de 200 se ajusta midiendo la luz del aula.

## Completa el cronómetro (`scr-completa-cronometro`)

Sistemas de Control y Robótica I, Tema 2: Retos de MakeCode.

Qué falta: Falta mostrar los segundos dentro del bucle (mostrar número segundos) y, al terminar, un icono o un pitido.

## Completa el robot por radio (`scr-completa-robot-radio`)

Sistemas de Control y Robótica I, Tema 3: Retos de MakeCode con el robot.

Qué falta: Faltan los casos 2 (parar: detener motores), 3 (girar a la izquierda) y 4 (girar a la derecha).

## Completa el robot que esquiva (`scr-completa-esquivar`)

Sistemas de Control y Robótica I, Tema 3: Retos de MakeCode con el robot.

Qué falta: Falta el «si»: si la distancia del ultrasonidos (J1) es menor que 15, retroceder y girar; si no, avanzar.

## Completa el semáforo (`taller-completa-semaforo`)

Taller de programación y robótica, Tema 3: Retos de MakeCode.

Qué falta: Falta el ámbar (P1, 1 s) y el verde (P2, 3 s). Solución: tras apagar P0, encender P1, esperar 1000, apagar P1, encender P2, esperar 3000, apagar P2.

## Completa el termómetro (`taller-completa-termometro`)

Taller de programación y robótica, Tema 3: Retos de MakeCode.

Qué falta: Falta el «si no, si» con temperatura < 18 (icono de frío, por ejemplo un paraguas o una nota) y el «si no» con la cara contenta.

## Completa el podómetro (`taller-completa-podometro`)

Taller de programación y robótica, Tema 3: Retos de MakeCode.

Qué falta: Falta mostrar los pasos (al pulsar A, mostrar número pasos) y ponerlos a 0 (al pulsar B, fijar pasos a 0).

## Completa el mando por radio (`taller-completa-mando`)

Taller de programación y robótica, Tema 3: Retos de MakeCode.

Qué falta: Falta que el botón B envíe un 2 y que el receptor, si recibe 2, muestre la flecha hacia el sur.

## Completa el cuadrado del Nezha (`taller-completa-cuadrado`)

Taller de programación y robótica, Tema 4: Retos de MakeCode con el Nezha.

Qué falta: Dentro del bucle falta el giro: tras avanzar 1 s, M1 a 50 y M2 a 50 (las dos ruedas hacia el mismo lado) durante el tiempo que gire 90°, unos 500 ms; hay que ajustarlo probando.

## Completa la pinza (`taller-completa-pinza`)

Taller de programación y robótica, Tema 4: Retos de MakeCode con el Nezha.

Qué falta: Falta el botón B que cierra la pinza (servo S1 a 120°) y, si se quiere, A+B para dejarla a 90°.

## Completa el sensor de aparcamiento (`taller-completa-aparcamiento`)

Taller de programación y robótica, Tema 4: Retos de MakeCode con el Nezha.

Qué falta: Faltan los otros casos: si no, si distancia < 20, icono pequeño y pitido corto; si no, borrar pantalla.
