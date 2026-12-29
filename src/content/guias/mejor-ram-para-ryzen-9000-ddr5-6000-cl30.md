---
titulo: "Mejor RAM para Ryzen 9000: por qué DDR5 6000 CL30 y qué revisar"
descripcion: "Qué memoria RAM comprar para un Ryzen 9000 en AM5: por qué DDR5 6000 CL30, relación 1:1, EXPO, dos o cuatro módulos y errores típicos."
busqueda: mejor RAM para Ryzen 9000
categoria: componentes
productos:
  - id: ram-patriot-viper-venom-ddr5-6000-cl30-32gb
    motivo: Kit de 2 x 16 GB DDR5 6000 CL30, la combinación que se considera el punto dulce de AM5. Trae perfiles EXPO y XMP 3.0 para activarlo con una sola opción en la BIOS.
  - id: amd-ryzen-5-9600x
    motivo: Ryzen 9000 de 6 núcleos y 12 hilos que aprovecha bien una memoria rápida, sobre todo en juegos que dependen del procesador o si usas sus gráficos integrados.
  - id: cpu-amd-ryzen-7-9850x3d
    motivo: "8 núcleos con 3D V-Cache para jugar: depende menos de la RAM, pero un kit 6000 CL30 sigue siendo la pareja lógica. No trae disipador."
  - id: placa-madre-msi-mag-b850-tomahawk-max-wifi
    motivo: Placa AM5 ATX con alimentación robusta, cuatro ranuras M.2 y Wi-Fi 7. Tiene cuatro ranuras de RAM, pero lo ideal es usar dos módulos.
faq:
  - pregunta: ¿Por qué se recomienda DDR5 6000 para Ryzen?
    respuesta: Porque a esa velocidad la mayoría de los Ryzen 7000 y 9000 pueden mantener el controlador de memoria y la RAM en relación 1:1, que da la menor latencia. Si subes mucho más, el controlador pasa a trabajar a la mitad de velocidad y la ventaja de la memoria más rápida se pierde en buena parte.
  - pregunta: ¿Puedo usar memoria DDR5 de 5600 MHz con un Ryzen 9000?
    respuesta: Sí. Es la velocidad que AMD garantiza oficialmente con dos módulos y funciona sin problemas. Rinde algo menos que un kit 6000 CL30, sobre todo en juegos que dependen del procesador, pero no es una mala compra si ya la tienes.
  - pregunta: ¿Una memoria con XMP funciona en una placa AMD?
    respuesta: En la mayoría de las placas AM5 sí, porque la BIOS puede leer perfiles XMP. Aun así, un kit que traiga perfil EXPO es la opción más directa para AMD. Si tu kit trae los dos perfiles, elige EXPO en una placa AMD.
  - pregunta: ¿Por qué mi PC AM5 tarda tanto en dar imagen la primera vez?
    respuesta: "Es el entrenamiento de memoria: la placa prueba ajustes para que la RAM DDR5 funcione estable. Puede tardar bastante en el primer arranque, al cambiar módulos, al actualizar la BIOS o al activar EXPO. Espera sin apagar; en los arranques siguientes debería ser mucho más rápido."
  - pregunta: ¿La RAM rápida importa con un Ryzen X3D?
    respuesta: "Importa menos que en un Ryzen sin X3D, porque la gran caché del procesador cubre muchos de los accesos a memoria. Igual conviene usar DDR5 6000 CL30: es la combinación más equilibrada para AM5 y no tiene sentido quedarse corto en memoria con un procesador de gama alta."
publicada: "2026-12-29"
---

Si vas a armar una computadora con un Ryzen 9000, tarde o temprano te vas a topar con la misma recomendación en foros y videos: "compra DDR5 6000 CL30". Pero ¿por qué ese número exacto y no una memoria más rápida? ¿Sirve cualquier kit DDR5? ¿Importa si el procesador es X3D?

En esta guía vas a ver cómo trata la plataforma AM5 a la memoria, qué revisar antes de comprar un kit y qué errores hacen que una RAM buena termine rindiendo menos de lo que debería.

## Cómo funciona la memoria en AM5

Los Ryzen 7000 y 9000 usan el socket AM5, que solo acepta **DDR5**. No hay placas AM5 con ranuras DDR4, así que un kit DDR4 que tengas de tu computadora anterior no te va a servir.

Dentro del procesador, la memoria no trabaja sola. Hay tres relojes que importan:

- **El reloj de la memoria (MCLK)**, que es la mitad de la cifra que ves en la caja: un kit DDR5 6000 trabaja a 3000 MHz reales.
- **El reloj del controlador de memoria (UCLK)**, que vive dentro del procesador.
- **El reloj del Infinity Fabric (FCLK)**, que conecta los núcleos con el controlador de memoria.

Lo ideal es que el controlador y la memoria trabajen **en relación 1:1**, es decir, a la misma frecuencia. Si subes demasiado la velocidad de la RAM, el controlador ya no puede seguirle el ritmo y pasa a trabajar a la mitad (relación 1:2). Ahí la latencia sube y parte de la ventaja de la memoria más rápida se pierde.

Ese es el motivo de la famosa recomendación: alrededor de **6000 MHz** la gran mayoría de los Ryzen mantienen el modo 1:1 sin problemas, y con una latencia **CL30** se consigue una combinación muy equilibrada. Por eso se le llama el "punto dulce" de AM5.

### Qué dice AMD oficialmente

La velocidad que AMD garantiza para los Ryzen 9000 es menor: DDR5 5600 con dos módulos. Todo lo que esté por encima se considera overclock de memoria y se activa con un perfil EXPO o XMP. En la práctica, 6000 MHz con dos módulos funciona en la gran mayoría de los equipos, pero conviene saber que no es una garantía del fabricante del procesador.

## Criterios de compra

### Velocidad: apunta a 6000 MHz

Para un Ryzen 9000 que vas a usar para jugar y trabajar, 6000 MHz es la cifra más segura y con mejor relación entre rendimiento y estabilidad. Un kit de 5600 MHz también funciona bien y rinde algo menos. Ir a 7000 MHz o más solo tiene sentido si sabes lo que haces en la BIOS y aceptas dedicarle tiempo a probar estabilidad.

### Latencia: CL30 o lo más bajo que encuentres a 6000

A igual velocidad, un número CL más bajo significa que la memoria responde antes. A 6000 MHz, CL30 es lo más común en los kits pensados para AMD, y CL36 es la opción más básica. Si quieres entender bien cómo se combinan velocidad y latencia, revisa la guía sobre [la latencia CL de la RAM](/guias/latencia-cl-ram-que-es-velocidad-o-latencia/).

### Perfil EXPO (y XMP)

**EXPO** es el perfil de memoria de AMD: guarda la velocidad, la latencia y el voltaje para que los actives con una sola opción en la BIOS. Muchas placas AM5 también leen perfiles XMP, pero un kit con EXPO te da más tranquilidad. Sin activar el perfil, la memoria arranca a una velocidad base mucho más baja. Si nunca lo hiciste, sigue la guía para [activar XMP o EXPO en la BIOS](/guias/como-activar-xmp-expo-memoria-ram/).

### Capacidad: 32 GB en dos módulos

Hoy, 32 GB (2 x 16 GB) es la capacidad más sensata para una computadora AM5 nueva: alcanza para juegos pesados con el navegador y Discord abiertos, y para edición de fotos o video ligera. Si dudas entre capacidades, tienes la guía de [16 o 32 GB de RAM para jugar](/guias/16-o-32-gb-ram-para-jugar/).

### Dos módulos, no cuatro

Con DDR5, llenar las cuatro ranuras exige mucho más al controlador de memoria, y lo normal es que tengas que bajar la velocidad para que el equipo sea estable. Si necesitas más capacidad, es mejor comprar un kit de dos módulos más grandes que sumar un segundo par. Y si compras dos módulos, ponlos en las ranuras que indica el manual de la placa (casi siempre la segunda y la cuarta).

### Altura y disipador

Con un disipador de torre grande, revisa la altura de los módulos: los que tienen disipadores altos o RGB pueden chocar con el ventilador del CPU.

### Lista de compatibilidad y BIOS

Los fabricantes de placas publican una lista de memorias probadas (QVL) en la página de soporte de cada modelo. No es obligatorio que tu kit aparezca, pero ayuda. Actualizar la BIOS también suele mejorar la compatibilidad de la memoria.

## Errores comunes

- **Asustarse por el primer arranque.** En AM5, la primera vez que enciendes el equipo (o después de cambiar la RAM o activar EXPO) la placa entrena la memoria y la pantalla puede quedar en negro un buen rato. Espera antes de apagar.
- **No activar EXPO.** La memoria funciona, pero a una velocidad muy por debajo de la que pagaste.
- **Comprar la memoria más rápida pensando que siempre es mejor.** Por encima del punto dulce el controlador puede pasar a 1:2 y la mejora real se diluye o desaparece.
- **Instalar cuatro módulos DDR5 a 6000.** Muchas veces no es estable y terminas bajando la velocidad.
- **Mezclar kits distintos.** Aunque tengan la misma cifra en la caja, pueden no llevarse bien. Compra la capacidad que necesitas en un solo kit.
- **Intentar reusar tu DDR4.** AM5 es solo DDR5; los módulos ni siquiera entran en la ranura.

## Qué comprar según tu caso

### La memoria: un kit DDR5 6000 CL30

El [Patriot Viper Venom de 32 GB DDR5 6000 CL30](/producto/ram-patriot-viper-venom-ddr5-6000-cl30-32gb/) es justo la combinación que buscas para AM5: dos módulos de 16 GB, 6000 MHz y latencia CL30. Trae perfiles **EXPO** y **XMP 3.0**, así que lo configuras con una opción en la BIOS tanto en una placa AMD como en una Intel. Recuerda activarlo después del primer arranque, o va a funcionar a menor velocidad.

### El procesador: según cuánto vas a jugar

El [AMD Ryzen 5 9600X](/producto/amd-ryzen-5-9600x/) tiene 6 núcleos y 12 hilos con arquitectura Zen 5. Es el que más aprovecha una buena memoria: en juegos que dependen del procesador, pasar de un kit lento a uno 6000 CL30 se puede notar. Además trae gráficos integrados básicos, y esos gráficos usan la RAM del sistema, así que tener memoria rápida en doble canal ayuda todavía más.

El [AMD Ryzen 7 9850X3D](/producto/cpu-amd-ryzen-7-9850x3d/) tiene 8 núcleos, 16 hilos y caché 3D V-Cache. Esa caché enorme hace que el procesador dependa menos de la RAM, así que la diferencia entre memorias es más pequeña que en un Ryzen sin X3D. Aun así, un kit 6000 CL30 sigue siendo la elección lógica: no tiene sentido ahorrar en memoria en un procesador de gama alta. No trae disipador, así que súmale uno.

### La placa: B850 con cuatro ranuras

La [MSI MAG B850 Tomahawk MAX WiFi](/producto/placa-madre-msi-mag-b850-tomahawk-max-wifi/) es una base sólida para cualquiera de los dos Ryzen: formato ATX, alimentación robusta, cuatro ranuras M.2, Wi-Fi 7 y red de 5 Gb. Tiene cuatro ranuras de memoria, pero lo ideal es usar solo dos con un kit como el de arriba. Si dudas entre chipsets, mira la guía de [B650, B850 o X870](/guias/b650-b850-o-x870-que-chipset-am5-elegir/).

## Para cerrar

Para un Ryzen 9000, la regla simple funciona: 32 GB en dos módulos DDR5 6000 CL30, con EXPO activado y paciencia en el primer arranque. Ir más rápido rara vez compensa, y poner cuatro módulos suele restar en vez de sumar. Si todavía estás definiendo el resto de las piezas, sigue con la guía de [componentes para armar una PC gamer](/guias/componentes-para-armar-pc-gamer/) o revisa toda la [selección de componentes](/categoria/componentes/).
