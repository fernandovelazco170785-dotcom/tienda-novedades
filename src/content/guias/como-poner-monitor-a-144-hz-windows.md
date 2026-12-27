---
titulo: Cómo poner tu monitor a 144 Hz o más en Windows y por qué no llega
descripcion: "Tu monitor gamer quedó en 60 Hz: cómo activar 144, 240 o 360 Hz en Windows y qué revisar en el cable, el puerto y la tarjeta gráfica."
busqueda: cómo poner mi monitor a 144 Hz
categoria: monitores
productos:
  - id: monitor-gamer-msi-mpg-271qrx-qd-oled
    motivo: QD-OLED QHD de 26,5 pulgadas a 360 Hz que, según MSI, alcanza esa frecuencia por DisplayPort 1.4a, HDMI 2.1 y USB-C. Es el que más pierde si queda en 60 Hz por un mal cable o una mala configuración.
  - id: monitor-gamer-aoc-q27g3xmn
    motivo: QHD a 180 Hz con Mini LED y atenuación local. No tiene USB-C, así que conviene conectarlo por DisplayPort para asegurar su frecuencia máxima en la computadora.
  - id: monitor-gamer-dell-alienware-aw2725q
    motivo: "4K QD-OLED a 240 Hz en 27 pulgadas: necesita mucho ancho de banda, por lo que el puerto y el cable importan todavía más para llegar a todos sus Hz."
  - id: gpu-xfx-swift-radeon-rx-9070-16gb
    motivo: "Tarjeta para jugar en 1440p con calidad alta: ayuda a que los FPS acompañen a un monitor de alta frecuencia, porque sin FPS los Hz extra no se notan en juegos."
faq:
  - pregunta: ¿Por qué no me aparece la opción de 144 Hz en Windows?
    respuesta: Lo más común es que el cable o el puerto no tengan ancho de banda suficiente, que el monitor esté conectado a la placa madre en lugar de la tarjeta gráfica o que falte instalar el controlador de video. Prueba con DisplayPort o con el cable que trajo el monitor y actualiza los controladores.
  - pregunta: ¿Cómo sé si mi monitor está funcionando a 144 Hz?
    respuesta: Entra a Configuración de pantalla, Pantalla avanzada, y mira la frecuencia de actualización seleccionada. Muchos monitores también muestran en su menú la señal que están recibiendo. Al mover ventanas o el mouse, el movimiento se ve más suave que a 60 Hz.
  - pregunta: ¿Puedo usar HDMI para jugar a 144 Hz o más?
    respuesta: Sí, siempre que el monitor y la tarjeta gráfica tengan una versión de HDMI con ancho de banda suficiente para esa resolución y frecuencia, como HDMI 2.1. Con versiones antiguas de HDMI es fácil quedarte limitado. En la computadora, DisplayPort suele ser la opción más segura.
  - pregunta: ¿Sirve un monitor de 240 o 360 Hz si mi PC da menos FPS?
    respuesta: El escritorio y el mouse se verán más fluidos, pero en los juegos la fluidez depende de los FPS que genere tu tarjeta gráfica. Con FreeSync o G-Sync activado, la imagen se ve sin cortes aunque los FPS no lleguen al máximo del monitor.
  - pregunta: ¿Tengo que configurar los Hz cada vez que prendo la computadora?
    respuesta: No. Una vez que eliges la frecuencia en Windows, queda guardada. Puede volver a 60 Hz si reinstalas el controlador de video, cambias de cable o de puerto, o conectas el monitor a otra computadora, así que revísalo en esos casos.
publicada: "2026-12-27"
---

Compraste un monitor de 144, 180, 240 o hasta 360 Hz, lo conectaste y el mouse se siente igual que antes. Es muy común: Windows suele dejar el monitor en 60 Hz, o el cable y el puerto no tienen ancho de banda para más. Casi siempre se arregla en un par de minutos.

En esta guía vas a ver cómo activar la frecuencia correcta en Windows, cómo confirmar que de verdad está funcionando y qué revisar si no aparece la opción. Si todavía estás decidiendo cuántos Hz comprar, empieza por la guía de [monitores de 144, 240 o 360 Hz](/guias/monitor-144-240-o-360-hz-cuantos-hz-necesitas/).

## Por qué tu monitor puede quedarse en 60 Hz

La frecuencia de actualización (los Hz) indica cuántas veces por segundo el monitor dibuja una imagen nueva. Que el panel admita 144 Hz o más no significa que la computadora lo use automáticamente. Para que funcione tienen que coincidir tres cosas:

- **El monitor** tiene que admitir esa frecuencia en la resolución que estás usando.
- **La conexión** (puerto de la tarjeta gráfica, cable y entrada del monitor) tiene que tener ancho de banda suficiente.
- **Windows y el controlador de video** tienen que estar configurados en esa frecuencia.

Si falla cualquiera de las tres, te quedas en 60 Hz aunque hayas pagado por más.

## Cómo poner tu monitor a 144 Hz o más en Windows

### En Windows 11

1. Haz clic derecho en el escritorio y elige **Configuración de pantalla**.
2. Si tienes varias pantallas, selecciona arriba el monitor que quieres ajustar.
3. Baja hasta **Pantalla avanzada**.
4. En **Elegir una frecuencia de actualización**, despliega el menú y elige el valor más alto (144, 180, 240 o 360 Hz, según tu monitor).
5. Confirma el cambio cuando Windows te lo pida.

### En Windows 10

Entra a **Configuración de pantalla**, abre **Configuración de pantalla avanzada**, elige el monitor y entra en **Propiedades del adaptador de pantalla**. En la pestaña **Monitor** encontrarás la frecuencia de actualización.

### En el panel de la tarjeta gráfica

Con una gráfica NVIDIA, en el Panel de control de NVIDIA, dentro de **Cambiar resolución**, también puedes elegir la frecuencia. Conviene que coincida con la de Windows.

### Dentro de cada juego

Algunos juegos tienen su propio ajuste de frecuencia o un límite de FPS. Si el juego está limitado a 60 FPS o tiene la sincronización vertical forzada a 60, no vas a notar la diferencia aunque Windows esté en 240 Hz. Revisa las opciones de video de cada título.

## Criterios de compra

Si la frecuencia no aparece o estás por comprar monitor, cable o tarjeta gráfica, estos son los puntos que deciden si vas a ver todos los Hz.

### El puerto correcto: DisplayPort o HDMI moderno

Las versiones antiguas de HDMI no tienen ancho de banda para altas frecuencias en resoluciones QHD o 4K. DisplayPort suele ser la opción más segura en la computadora, y HDMI 2.1 también sirve si tanto el monitor como la tarjeta gráfica lo admiten. En la guía [HDMI o DisplayPort](/guias/hdmi-o-displayport-para-monitor-gamer/) tienes el detalle.

### Un cable que esté a la altura

Un cable viejo o de baja calidad puede limitar la frecuencia o provocar parpadeos y pantallazos negros. Usa el cable que trae el monitor o uno certificado para la versión de HDMI o DisplayPort que necesitas.

### Conectar a la tarjeta gráfica, no a la placa madre

Si tu computadora de escritorio tiene tarjeta gráfica dedicada, el cable va en los puertos de la tarjeta, que están más abajo en la parte trasera. Los de la placa madre usan el video integrado del procesador y algunos ni siquiera funcionan si hay gráfica instalada (o si el procesador no tiene video integrado, como los que llevan la letra F).

### Una tarjeta gráfica que acompañe

Que el monitor esté en 360 Hz no sirve de mucho si tu tarjeta gráfica solo genera 90 FPS en ese juego. El movimiento del mouse en el escritorio sí se verá más fluido, pero en los juegos la fluidez depende de los FPS reales.

### Resolución y frecuencia van juntas

Ajusta primero la resolución nativa del monitor y luego la frecuencia: al cambiar la resolución, a veces cambian las frecuencias disponibles.

## Errores comunes

- **Dar por hecho que el monitor ya viene en su máxima frecuencia.** Windows suele dejarlo en 60 Hz hasta que lo cambias.
- **Conectar el cable en los puertos de la placa madre** en lugar de los de la tarjeta gráfica.
- **Reutilizar un cable HDMI viejo** que no tiene ancho de banda para altas frecuencias.
- **No actualizar el controlador de video**, sobre todo después de instalar Windows desde cero.
- **Olvidar el ajuste dentro del juego**, con límite de FPS o sincronización vertical fijada en 60.
- **Pasar por alto el menú del monitor.** Algunos modelos tienen opciones de overclock o de modo de entrada que hay que activar para llegar a la frecuencia máxima; revisa el manual de tu modelo.
- **Usar un adaptador barato** que limita la frecuencia sin avisar.
- **Fijarse solo en los Hz y no en los FPS.** Si la tarjeta gráfica no da más cuadros, la fluidez en juegos no mejora.

## Los monitores de la selección y cuándo conviene cada uno

En la [categoría de monitores](/categoria/monitores/) hay tres modelos gamer que solo muestran todo su potencial si los configuras bien.

### MSI MPG 271QRX QD-OLED: 360 Hz para shooters competitivos

El [MSI MPG 271QRX QD-OLED](/producto/monitor-gamer-msi-mpg-271qrx-qd-oled/) tiene un panel QD-OLED de 26,5 pulgadas en QHD (2560 × 1440) a 360 Hz, con tiempo de respuesta de 0,03 ms GtG según el fabricante. Según MSI, llega a 360 Hz por DisplayPort 1.4a, por cualquiera de sus dos HDMI 2.1 y por USB-C con DisplayPort, que además puede cargar una laptop con hasta 90 W. Admite FreeSync Premium Pro en un rango de 48 a 360 Hz. Es justo el tipo de monitor que más pierde si se queda en 60 Hz: conéctalo por DisplayPort, o por HDMI solo si tu tarjeta tiene HDMI 2.1, y revisa en Windows que esté en 360. Conviene si juegas shooters competitivos y tienes una tarjeta gráfica capaz de dar muchos FPS en 1440p.

### AOC Q27G3XMN: 180 Hz con Mini LED

El [AOC Q27G3XMN](/producto/monitor-gamer-aoc-q27g3xmn/) ofrece QHD a 180 Hz con retroiluminación Mini LED y atenuación local, así que el HDR se nota en juegos y películas. No tiene USB-C: se conecta por HDMI o DisplayPort, y para asegurar los 180 Hz en la computadora lo más simple es usar DisplayPort. Conviene si juegas de todo y quieres buena fluidez sin exigirle tanto a la tarjeta gráfica.

### Dell Alienware AW2725Q: 4K a 240 Hz

El [Dell Alienware AW2725Q](/producto/monitor-gamer-dell-alienware-aw2725q/) combina 4K QD-OLED con 240 Hz en 27 pulgadas. Mover 4K a 240 Hz necesita mucho ancho de banda, así que aquí el puerto y el cable importan todavía más que en un monitor QHD. Conviene si quieres nitidez y fluidez a la vez y tienes una tarjeta gráfica de gama alta.

### Una tarjeta gráfica que aproveche los Hz

Si tu tarjeta no da los FPS que tu monitor puede mostrar, la [XFX Swift Radeon RX 9070](/producto/gpu-xfx-swift-radeon-rx-9070-16gb/) sirve para jugar en 1440p con calidad alta y combina bien con los monitores QHD de esta lista. Antes, mide el espacio en tu gabinete y revisa tu fuente.

## Para terminar

Activar los Hz de tu monitor es, la mayoría de las veces, cambiar un menú en Windows y usar el puerto correcto. Si después de esto la imagen parpadea o se va a negro, el sospechoso número uno es el cable. Y si todavía no eliges tu monitor, la guía sobre [cómo elegir un monitor gamer](/guias/como-elegir-monitor-gamer-resolucion-hz-panel/) te ayuda a decidir resolución, frecuencia y panel.
