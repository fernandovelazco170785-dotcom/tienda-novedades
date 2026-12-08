---
titulo: "SSD externo lento: por qué no llega a su velocidad y cómo solucionarlo"
descripcion: "Tu SSD externo copia lento: revisa puerto, cable, hub, tipo de archivos y ajustes de Windows, y elige una unidad acorde a tu computadora."
busqueda: SSD externo lento solución
categoria: almacenamiento
productos:
  - id: ssd-portatil-samsung-p9-usb4
    motivo: "Para quien tiene USB4 o Thunderbolt: llega hasta 4.000 MB/s de lectura y se vende de 1 a 8 TB. En puertos USB 3.2 funciona, pero bastante más lento, así que revisa tu equipo antes."
  - id: ssd-portatil-samsung-t9
    motivo: Alcanza 2.000 MB/s en puertos USB 3.2 Gen 2x2 de 20 Gbps y aguanta caídas de unos 3 metros. En USB 3.2 Gen 2 rinde cerca de la mitad, así que verifica el puerto.
  - id: placa-madre-asus-tuf-gaming-b860-plus-wifi
    motivo: Si armas una computadora con Intel Core Ultra 200, trae USB-C de 20 Gbps, el puerto que necesita un SSD Gen 2x2 como el T9 para rendir al máximo.
  - id: usb-pny-turbo-attache-3-128gb-pack-5
    motivo: "Si solo mueves documentos y fotos sueltas, un SSD externo es más de lo que necesitas: estas memorias USB 3.0 de 128 GB cubren ese uso y vienen cinco en el pack."
faq:
  - pregunta: ¿Es normal que mi SSD externo copie más lento de lo que dice la caja?
    respuesta: Sí, hasta cierto punto. La cifra de la caja es un máximo con el puerto, el cable y los archivos ideales. Si la diferencia es enorme, revisa el puerto, el cable y si estás copiando muchos archivos pequeños.
  - pregunta: ¿Cómo sé si mi puerto USB-C es rápido?
    respuesta: Busca los íconos junto al puerto (SS, SS 10 o un rayo de Thunderbolt) o revisa la ficha técnica de tu laptop o placa madre en la página del fabricante. El conector USB-C por sí solo no indica la velocidad.
  - pregunta: ¿Un SSD USB4 funciona en un puerto USB 3.0?
    respuesta: Sí, es compatible, pero trabaja a la velocidad del puerto. En un puerto de 5 Gbps rendirá como cualquier SSD de esa clase.
  - pregunta: ¿Activar «Mejor rendimiento» en Windows es peligroso?
    respuesta: No, siempre que expulses la unidad antes de desconectarla. Si la desconectas de golpe, puedes perder archivos que aún no terminaban de escribirse.
publicada: "2026-12-08"
---

Compraste un SSD externo que en la caja promete miles de MB/s y, al copiar tu primera carpeta, Windows te muestra una velocidad que parece de memoria USB vieja. Es una de las quejas más comunes con estas unidades, y casi nunca significa que el disco venga fallado. Lo normal es que algo en el camino (el puerto, el cable, el tipo de archivos o una opción de Windows) le esté poniendo freno.

En esta guía vas a ver por qué pasa, cómo encontrar al culpable paso a paso y qué tener en cuenta si vas a comprar un SSD externo para no repetir el problema.

## Por qué tu SSD externo no llega a la velocidad de la caja

La velocidad que anuncia el fabricante es un máximo que se consigue en condiciones ideales: el puerto correcto, un cable que soporte ese ancho de banda, archivos grandes y un disco de origen igual de rápido. Si falla una sola pieza, la transferencia baja al nivel del eslabón más lento.

El punto clave es que la conexión USB funciona como una tubería: el SSD puede ser rapidísimo, pero si el puerto de tu computadora es más angosto, no hay forma de pasar más datos. Esta es la referencia práctica:

- **USB 2.0 (480 Mbps):** en la práctica, unas decenas de MB/s. Un SSD conectado aquí se arrastra.
- **USB 3.2 Gen 1, también llamado USB 3.0 (5 Gbps):** alrededor de 400 a 450 MB/s reales.
- **USB 3.2 Gen 2 (10 Gbps):** cerca de 1.000 MB/s.
- **USB 3.2 Gen 2x2 (20 Gbps):** hasta unos 2.000 MB/s. Es poco común en laptops.
- **USB4 y Thunderbolt (hasta 40 Gbps):** el único camino para superar los 2.000 MB/s, siempre que el SSD también sea USB4.

Fíjate en que el conector USB-C no te dice nada de la velocidad: un puerto USB-C puede ser USB 2.0 o USB4. Lo que importa es el estándar que tiene detrás.

## Cómo encontrar la causa paso a paso

### 1. Revisa en qué puerto lo conectaste

Mira los íconos junto al puerto: "SS" o "SS 10" indican USB 3.x, y un rayo suele indicar Thunderbolt. Si no hay ícono, busca el modelo exacto de tu laptop o placa madre en la página del fabricante y revisa la ficha de puertos. En las computadoras de escritorio, los puertos traseros conectados directo a la placa madre suelen ser más rápidos y estables que los frontales.

### 2. Usa el cable que vino con el SSD

Es la causa más subestimada. Muchos cables USB-C, sobre todo los que vienen con cargadores de celular, solo transmiten a velocidad USB 2.0 aunque carguen bien. Si cambiaste el cable original por uno más largo o por el primero que encontraste, vuelve al de fábrica y prueba de nuevo.

### 3. Saca los adaptadores y hubs de en medio

Un hub USB barato, un adaptador de USB-C a USB-A o un dock antiguo pueden limitar la conexión a 5 Gbps o incluso a USB 2.0. Conecta el SSD directo a la computadora para descartarlo.

### 4. Mira qué tipo de archivos estás copiando

Copiar un video de varios GB y copiar una carpeta con miles de fotos o documentos pequeños son cosas muy distintas. Con archivos pequeños, el sistema pierde tiempo abriendo y cerrando cada uno, y la velocidad baja mucho en cualquier SSD. No es una falla: es como funcionan los sistemas de archivos. Si necesitas mover muchos archivos chicos, comprimirlos en un solo archivo antes de copiar suele acelerar el proceso.

### 5. Revisa el disco de origen

La copia nunca va más rápido que el disco desde donde lees. Si pasas archivos desde un disco duro mecánico interno o desde una memoria USB, el SSD externo se queda esperando. Para medir el SSD en serio, copia desde el SSD interno de tu computadora o usa un programa de pruebas como CrystalDiskMark.

### 6. Ten en cuenta la caché y la temperatura

Muchos SSD escriben a máxima velocidad solo mientras tienen caché libre. En copias muy largas, la escritura puede bajar después de cierto volumen de datos y recuperarse cuando el disco descansa. Lo mismo pasa con el calor: si el SSD se calienta mucho, reduce su velocidad para protegerse. Déjalo en una superficie despejada y no lo tapes.

### 7. Ajusta Windows

En Windows, los discos externos vienen configurados para "Extracción rápida", que desactiva la caché de escritura para que puedas desconectarlos sin avisar. Si quieres más rendimiento, entra al Administrador de dispositivos, abre "Unidades de disco", entra a las propiedades de tu SSD y, en la pestaña "Directivas", elige "Mejor rendimiento". A cambio, siempre tendrás que expulsar la unidad antes de desconectarla. También ayuda revisar que el antivirus no esté escaneando cada archivo copiado y mantener actualizados los controladores del chipset de tu placa madre.

## Criterios de compra

Si estás por comprar un SSD externo, o el tuyo ya no te alcanza, estos son los puntos que evitan la decepción.

### Elige el SSD según el puerto que tienes

No tiene sentido pagar por un SSD USB4 si tu laptop solo tiene USB 3.2 Gen 2: rendirá como uno de 10 Gbps. Revisa primero tus puertos y elige una unidad acorde. Si piensas cambiar de computadora pronto, ahí sí vale la pena pensar en el puerto que tendrá la próxima.

### Gen 2x2 no es lo mismo que USB4

Los SSD USB 3.2 Gen 2x2 necesitan un puerto Gen 2x2 para llegar a 20 Gbps. No todos los puertos USB4 o Thunderbolt admiten ese modo, así que en muchas laptops un SSD Gen 2x2 trabaja a 10 Gbps aunque el puerto sea más moderno. Si tu equipo tiene USB4 o Thunderbolt, busca un SSD USB4.

### Capacidad con margen

Un SSD casi lleno trabaja más lento y te obliga a borrar a cada rato. Calcula lo que vas a guardar y súmale espacio libre: para respaldos de fotos y documentos suele alcanzar 1 TB, y para video en alta resolución conviene ir a 2 TB o más.

### Resistencia y uso real

Si lo vas a llevar en la mochila todos los días, la resistencia a caídas importa tanto como la velocidad. Si va a quedarse junto a la computadora para editar, prioriza la velocidad y una buena disipación de calor.

## Errores comunes

- **Juzgar al SSD por el conector.** Que sea USB-C no garantiza alta velocidad; lo que cuenta es el estándar del puerto.
- **Usar el cable del cargador del celular.** Muchos solo transmiten a velocidad USB 2.0.
- **Conectarlo a través de un hub barato.** El hub decide la velocidad máxima, no el SSD.
- **Medir con archivos pequeños.** Una carpeta con miles de documentos nunca va a mostrar la velocidad de la caja.
- **Copiar desde un disco lento.** Si el origen es un disco duro mecánico o una memoria USB, el SSD externo espera.
- **Activar "Mejor rendimiento" y desconectar sin expulsar.** Puedes perder archivos o dañar la unidad.
- **Comprar un SSD USB4 para un puerto de 10 Gbps.** Funciona, pero pagas velocidad que no vas a usar.
- **Llenarlo hasta el tope.** Deja espacio libre para que la unidad trabaje con holgura.

## Los productos de la selección y cuándo conviene cada uno

- **[Samsung Portable SSD P9 USB4](/producto/ssd-portatil-samsung-p9-usb4/):** es la opción si tu computadora tiene USB4 o Thunderbolt. En ese puerto llega hasta 4.000 MB/s de lectura, ideal para editar video directo desde el disco o mover proyectos pesados. Se vende de 1 a 8 TB. En un puerto USB 3.2 funciona, pero mucho más lento, así que revisa tu equipo antes de elegirlo.
- **[Samsung T9](/producto/ssd-portatil-samsung-t9/):** alcanza 2.000 MB/s de lectura y escritura en puertos USB 3.2 Gen 2x2 de 20 Gbps y aguanta caídas de unos 3 metros, así que es buen compañero de mochila. Si tu computadora solo tiene USB 3.2 Gen 2, rendirá cerca de la mitad, que de todas formas es mucho más que un disco duro externo.
- **[Placa madre ASUS TUF Gaming B860-PLUS WiFi](/producto/placa-madre-asus-tuf-gaming-b860-plus-wifi/):** si estás armando una computadora con Intel Core Ultra 200 y quieres aprovechar un SSD externo rápido, esta placa trae USB-C de 20 Gbps, justo el puerto que necesita el T9 para rendir al máximo.
- **[PNY Turbo Attaché 3 de 128 GB, pack de 5](/producto/usb-pny-turbo-attache-3-128gb-pack-5/):** si solo mueves documentos, presentaciones o fotos sueltas, un SSD externo es más de lo que necesitas. Estas memorias USB 3.0 resuelven ese uso y te quedan varias para repartir.

En resumen: si tienes USB4 o Thunderbolt, el P9; si tienes un puerto de 20 Gbps o quieres algo resistente para llevar a todos lados, el T9. Y antes de culpar al disco, prueba el cable original y un puerto directo a la computadora.

Si todavía estás decidiendo entre tipos de unidad, lee la guía [disco duro externo o SSD externo: cuál te conviene](/guias/disco-duro-externo-o-ssd-externo-cual-comprar/), o revisa todas las opciones en la [categoría de almacenamiento](/categoria/almacenamiento/).
