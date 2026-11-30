# Misión 5

Programación web I, cliente.

airweb es una landing page sobre la aviación y la ingeniería aeronáutica, centrada en el BelugaXL. Permite consultar las fichas técnicas de seis aeronaves, conocer las características del Airbus BelugaXL y algunos de los hitos más importantes de la historia de la aviación.

## Cómo probarlo

Se debe ejecutar `npm install` y después `npm run dev` para iniciar la app.

La app se divide en cinco partes:

1. **Cuaderno de vuelo**. Presenta el Airbus BelugaXL e incluye el botón "Explorar aeronaves".

2. **Aeronaves**. Permite seleccionar una aeronave y consultar su descripción, longitud, motores, tipo y uso.

3. **Ingeniería**. Explica tres características del BelugaXL: el fuselaje ampliado, la cabina rebajada y la capacidad de carga.

4. **Historia**. Muestra una línea del tiempo interactiva. Al seleccionar un año, aparecen el título y la descripción del hito correspondiente. 

5. **Galería**. Muestra las fotografías de las seis aeronaves, destacando la del BelugaXL.

## Tailwind

Tailwind css v4 se configura en `index.css` usando `@import` y `@theme`. Se eligió una paleta de azules y grises, con naranja para destacar algunos elementos y la tipografía Space Grotesk. Se creó un fondo que simula un plano técnico utilizando `@utility`.

Se siguió un enfoque mobile-first, utilizando `sm:`, `md:` y `lg:` para adaptar el diseño a distintos tamaños de pantalla. Se definió el breakpoint `wide` para aprovechar mejor el espacio en pantallas grandes. Se utilizó flexbox en el header y grid para distribuir los textos, las imágenes y las fichas.  

El modo oscuro modifica los tokens de color mediante la clase `dark`. Se guarda el tema en `localStorage` y se tiene en cuenta `prefers-color-scheme` si no hay uno guardado.

Para el bonus se definió `--animate-start` con `@keyframes` dentro de `@theme` usando `motion-safe:animate-start`.

## Uso de IA

Utilicé claude durante todo el desarrollo.

**Prompt 1. No se aprecia un script anti-flash en index.html: el tema se aplica en useEffect, por lo que puede haber un parpadeo claro antes del oscuro**

Copié una de las correcciones de webi. Claude propuso sustituir `useEffect()` por `useLayoutEffect()`. Este se ejecuta antes de que el navegador muestre los cambios de react, es decir, se aplica la clase `dark` antes de mostrar los componentes. 

En la corrección siguiente se indicó "Añade un script anti-flash inline en index.html que aplique la clase `dark` antes de que React monte", por lo que agregué el script.

**Prompt 2. Cómo hacer una línea del tiempo interactiva?**

Claude propuso utilizar `useState()` para guardar el index del hito y `map()` para generar un botón para cada año. Al seleccionar un año, se actualiza el state y se muestran el título y la descripción.

## Autopsia

**Decisión 1. Orden de Galería**

Usaba `order-first` para posicionar la fotografía del BelugaXL al principio de Galería. Esto modificaba el orden visual, pero no el de los elementos html.

Decidí ordenar los datos antes de mostrarlos para que el orden visual coincidiera con el orden de navegación con el tabulador.

**Decisión 2. Plano técnico**

Cuaderno tenía un fondo de color uniforme. Decidí crear `fondo-plano` con `@utility`, utilizando dos `linear-gradient()` para generar una cuadrícula de líneas horizontales y verticales.

Preferí esta opción a mantener un fondo plano o usar una imagen, porque me permitía simular un plano técnico, dándole más personalidad a la app.
