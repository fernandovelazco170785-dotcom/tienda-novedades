---
titulo: ¿Tu SSD M.2 necesita disipador? Cuándo sí, cuándo no y cómo elegirlo
descripcion: "Cuándo un SSD M.2 NVMe necesita disipador: SATA, PCIe 3.0, 4.0 y 5.0, thermal throttling, placa madre, PS5 y errores al instalarlo."
busqueda: SSD M.2 necesita disipador
categoria: componentes
productos:
  - id: ssd-samsung-990-pro-2tb
    motivo: SSD PCIe 4.0 de hasta 7.450 MB/s con caché DRAM. En pruebas casi no baja su velocidad por calor y rinde bien con el disipador que trae la placa madre, así que la versión sin disipador basta en la mayoría de las computadoras.
  - id: ssd-wd-black-sn850x-2tb
    motivo: "SSD PCIe 4.0 de hasta 7.300 MB/s para juegos. Se vende con o sin disipador: la versión sin disipador va bajo la cubierta de tu placa, y la versión con disipador conviene si tu ranura no trae cubierta."
  - id: placa-madre-msi-mag-b850-tomahawk-max-wifi
    motivo: Placa AM5 con cuatro ranuras M.2, útil si vas a usar varios SSD. Antes de comprar un SSD con disipador, revisa en la ficha qué ranuras traen cubierta propia para no duplicarla.
  - id: placa-madre-asus-tuf-gaming-b860-plus-wifi
    motivo: Placa para Intel Core Ultra 200 con tres ranuras M.2. Revisa qué ranuras traen disipador y cuál queda debajo de la tarjeta de video, que es la que más calor recibe.
faq:
  - pregunta: ¿Un SSD M.2 sin disipador se puede dañar?
    respuesta: Es muy poco probable. Los SSD NVMe tienen una protección que baja la velocidad cuando se calientan (thermal throttling) justo para no dañarse. Lo que sí pasa es que pierdes rendimiento en copias largas y, con temperaturas altas sostenidas por mucho tiempo, los componentes trabajan más exigidos.
  - pregunta: ¿Qué temperatura es normal en un SSD NVMe?
    respuesta: En reposo suele estar entre 30 y 50 °C, y bajo carga puede subir bastante más. Muchos fabricantes indican un rango de operación de hasta 70 °C; Samsung, por ejemplo, lo indica para el 990 PRO. Si en uso normal ves lecturas sostenidas por encima de eso, conviene mejorar la refrigeración.
  - pregunta: ¿Puedo usar el disipador de la placa madre con cualquier SSD?
    respuesta: Sí, siempre que el SSD sea M.2 2280 sin disipador propio. Si compras una versión con disipador integrado, normalmente tienes que quitar la cubierta de la placa, porque no caben las dos cosas juntas.
  - pregunta: ¿El SSD del PS5 necesita disipador?
    respuesta: Sí. Sony pide que el SSD M.2 que instales en la consola tenga una estructura de refrigeración, como un disipador, y que respete una altura máxima. Por eso en la consola conviene comprar la versión con disipador o agregar uno delgado compatible.
  - pregunta: ¿Un SSD SATA M.2 necesita disipador?
    respuesta: No. Los SSD M.2 SATA trabajan a velocidades mucho más bajas que los NVMe y generan poco calor. Puedes instalarlos con o sin la cubierta de la placa sin notar diferencia.
publicada: "2027-01-02"
---

Compraste un SSD M.2 NVMe, abriste la caja y resulta que es una plaquita desnuda. Entonces aparece la duda: ¿necesita disipador o puedes instalarlo así nomás? La respuesta depende del tipo de SSD, de lo que hagas con él y de lo que ya trae tu placa madre.

En esta guía vas a ver por qué se calientan los SSD, cuándo un disipador de verdad cambia algo y cómo evitar los errores típicos al instalarlo.

## Por qué se calienta un SSD M.2

Un SSD NVMe mueve datos a varios miles de MB/s a través del bus PCIe. El chip que más trabaja es el **controlador**, que gestiona cada lectura y escritura, y en menor medida los chips de memoria NAND. Todo eso ocurre en una placa del tamaño de un chicle, sin ventilador propio y muchas veces justo debajo de la tarjeta de video, que expulsa aire caliente.

Cuando el SSD pasa cierta temperatura, se activa el **thermal throttling**: el controlador baja la velocidad para enfriarse. No es una falla, es una protección. Pero significa que una copia grande que empezó a toda velocidad puede terminar bastante más lenta.

Lo importante es que esto casi nunca pasa en el uso diario. Abrir Windows, cargar un juego o abrir programas son ráfagas cortas: el SSD trabaja unos segundos y descansa. El calor se acumula en cargas **largas y sostenidas**, como copiar cientos de gigas de una sola vez, instalar juegos enormes seguidos o exportar y mover video pesado.

## La respuesta corta según el tipo de SSD

- **M.2 SATA:** no necesita disipador. Va mucho más lento que un NVMe y genera poco calor.
- **NVMe PCIe 3.0:** casi nunca lo necesita. Si la placa trae cubierta, úsala, pero no hace falta comprar nada.
- **NVMe PCIe 4.0:** depende del modelo y del uso. Los de gama baja andan bien sin disipador; los de gama alta se benefician de uno, y el que trae la placa madre suele bastar.
- **NVMe PCIe 5.0:** sí, casi siempre. Son los que más se calientan, y muchos se venden con disipador grande o hasta con ventilador. Si tienes dudas sobre la generación, revisa la guía de [SSD PCIe 4.0 o 5.0](/guias/ssd-pcie-4-0-o-5-0-cual-comprar/).
- **PS5:** sí. Sony pide que el SSD tenga un sistema de refrigeración como un disipador y que no supere cierta altura.

En resumen: para un SSD PCIe 4.0 de gama alta en una computadora de escritorio, lo normal es usar el disipador que ya trae la placa madre. Comprar uno aparte solo tiene sentido si tu ranura no trae cubierta o si el SSD va a trabajar muy exigido.

## Criterios de compra

### El disipador de tu placa madre

Antes de comprar nada, mira tu placa. Casi todas las placas de gama media y alta actuales traen una cubierta metálica con almohadilla térmica en al menos la ranura M.2 principal, y muchas en varias. Si la tuya la trae, ya tienes disipador: solo instalas el SSD debajo. Las placas más básicas o antiguas a veces dejan algunas ranuras sin cubierta, sobre todo las secundarias.

### Dónde queda la ranura

La ranura M.2 principal suele estar entre el procesador y la primera ranura PCIe, justo debajo de la tarjeta de video. Es la más rápida, pero también la que más calor recibe. Si tienes varias ranuras y una tarjeta gráfica grande, fíjate cuál tiene mejor cubierta y cuál queda más despejada.

### Versión con disipador o sin disipador

Muchos SSD se venden en dos versiones: una "desnuda" y otra con disipador integrado. La versión con disipador está pensada para placas sin cubierta M.2, para laptops de escritorio compactas o para consolas. Si tu placa ya trae cubierta, la versión desnuda es la correcta, porque no puedes usar las dos cosas a la vez.

### Altura y espacio

Los disipadores aftermarket varían mucho de tamaño. Algunos son delgados; otros son altos y pueden chocar con la tarjeta de video o con el disipador del procesador. Revisa la altura antes de comprar, sobre todo en gabinetes compactos o si tu tarjeta gráfica es muy gruesa.

### Tu tipo de uso

Si solo juegas y usas programas comunes, la diferencia entre un buen disipador y la cubierta de la placa casi no se nota. Si editas video, mueves proyectos grandes todos los días o usas el SSD como unidad de trabajo para grabación, un mejor disipador ayuda a mantener la velocidad en copias largas.

### Flujo de aire del gabinete

Un disipador pasivo solo funciona si el aire circula. Un gabinete con ventiladores frontales que meten aire y uno trasero que lo saca ayuda más que cualquier disipador extra. Si tu gabinete está cerrado y casi sin ventilación, todos los componentes van a sufrir, no solo el SSD.

## Cómo revisar la temperatura de tu SSD

No adivines: mide. En Windows 11 entra a Configuración, Sistema, Almacenamiento, Configuración de almacenamiento avanzada y luego Discos y volúmenes; en las propiedades de cada unidad aparece su temperatura. Los programas del fabricante, como Samsung Magician o WD_BLACK Dashboard, también la muestran, igual que utilidades gratuitas de diagnóstico de discos.

Haz una prueba simple: copia un archivo grande o una carpeta de varios gigas y mira la temperatura y la velocidad. Si la velocidad cae a mitad de la copia y la temperatura está muy alta, tu SSD está haciendo throttling y un mejor disipador o más flujo de aire sí te va a servir.

## Errores comunes

- **Dejar el plástico protector en la almohadilla térmica.** La cubierta de la placa trae una almohadilla con una lámina transparente. Si no la quitas, el calor no pasa al metal y el disipador no sirve.
- **Poner un disipador encima de otro.** Si compraste un SSD con disipador integrado, no intentes meterlo también bajo la cubierta de la placa: no cabe y puedes dañar la ranura.
- **Despegar la etiqueta del SSD.** En muchos modelos la etiqueta es parte del diseño y quitarla puede afectar la garantía. La almohadilla va encima de la etiqueta.
- **Comprar un disipador alto sin medir.** Puede chocar con la tarjeta de video y obligarte a devolverlo.
- **Pensar que un disipador te da más velocidad.** No aumenta la velocidad máxima del SSD; solo evita que baje por calor en cargas largas.
- **Instalar el SSD del PS5 sin refrigeración.** La consola pide disipador; sin él, el SSD trabaja en un espacio con poco aire.
- **Comprar la versión con disipador cuando tu placa ya trae cubierta.** Terminas sin usar el de la placa y pagando por algo que no necesitabas.

## Qué SSD y qué placa elegir

### Si quieres un SSD que no dependa tanto del disipador

El [Samsung 990 PRO de 2 TB](/producto/ssd-samsung-990-pro-2tb/) es un PCIe 4.0 de hasta 7.450 MB/s con caché DRAM. En pruebas independientes casi no baja su velocidad por calor, y solo en escrituras muy largas; con la cubierta que trae la placa madre funciona sin problemas. Samsung indica para este modelo un rango de operación de hasta 70 °C y una protección térmica que reduce la velocidad si se pasa. Para una computadora de escritorio con placa que ya trae cubierta M.2, la versión sin disipador es suficiente.

### Si tu placa no trae cubierta o lo quieres para consola

El [WD_BLACK SN850X de 2 TB](/producto/ssd-wd-black-sn850x-2tb/) llega a 7.300 MB/s y está pensado para juegos, con Modo Juego 2.0 en su software. Su ventaja para esta guía es que se vende **en dos versiones**: sin disipador, para ponerlo bajo la cubierta de tu placa, y con disipador integrado, para ranuras sin cubierta o para el PS5. Elige según lo que ya tienes, no por cuál se ve mejor.

Si estás entre estos dos, la comparación completa está en la guía de [Samsung 990 PRO o WD_BLACK SN850X](/guias/samsung-990-pro-o-wd-black-sn850x-cual-comprar/).

### Si vas a armar una computadora nueva

Aprovecha para elegir una placa con buen soporte para SSD. La [MSI MAG B850 Tomahawk MAX WiFi](/producto/placa-madre-msi-mag-b850-tomahawk-max-wifi/) es para Ryzen en AM5 y trae cuatro ranuras M.2, así que tienes espacio para sumar unidades más adelante. Para Intel Core Ultra 200, la [ASUS TUF Gaming B860-PLUS WiFi](/producto/placa-madre-asus-tuf-gaming-b860-plus-wifi/) trae tres ranuras M.2. En ambos casos, revisa en la ficha del fabricante qué ranuras traen cubierta y cuál queda debajo de la tarjeta de video, y pon tu SSD principal en la ranura más rápida que esté bien refrigerada.

## Para cerrar

Un SSD M.2 NVMe PCIe 4.0 en una computadora de escritorio rara vez necesita un disipador comprado aparte: la cubierta de la placa madre y un gabinete con buen flujo de aire suelen bastar. Los casos donde sí vale la pena son los SSD PCIe 5.0, las ranuras sin cubierta, el PS5 y el trabajo con copias largas todos los días. Si ya tienes el SSD en la mano, sigue con la guía para [instalar un SSD M.2 en tu PC](/guias/como-instalar-ssd-m2-en-pc/) o revisa toda la [selección de componentes](/categoria/componentes/).
