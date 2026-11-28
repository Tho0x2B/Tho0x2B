# Mantenimiento del perfil

## Tarjeta de actividad

El README muestra un SVG generado por [GitHub Readme Streak Stats](https://github.com/DenverCoder1/github-readme-streak-stats). La URL original del servicio, no una URL de caché de Camo, es:

```text
https://streak-stats.demolab.com/?user=Tho0x2B&hide_border=false&background=101e35&border=315575&stroke=36536f&ring=73dcd5&fire=101e35&currStreakNum=f4f8ff&sideNums=f4f8ff&currStreakLabel=73dcd5&sideLabels=afc7e6&dates=b3c5dd&border_radius=0&card_width=560&card_height=190&locale=es&timezone=America%2FBogota&disable_animations=true
```

- `user`: cuenta consultada.
- `locale=es`: etiquetas en español.
- `timezone=America/Bogota`: zona horaria para determinar el día actual.
- `disable_animations=true`: presenta las cifras inmediatamente; las animaciones decorativas del perfil permanecen en los cuatro SVG locales.
- Diseño sin tema predefinido: fondo azul oscuro `101e35`, acentos cian `73dcd5` y texto claro, tomados de los SVG del perfil. Se mantienen el marco visible y las esquinas rectas. `fire` coincide con el fondo para ocultar la llama decorativa.
- `background`, `border`, `ring`, `fire`, `stroke` y colores de texto: apariencia de la tarjeta. `card_width=560` y `card_height=190` definen sus proporciones.
- Las cifras se calculan desde los datos de contribuciones disponibles, no se escriben manualmente. No representan todos los commits ni un nivel de experiencia.

GitHub sirve imágenes externas mediante Camo y puede almacenar en caché su respuesta. El servicio externo puede sufrir caídas o límites; el enlace textual permite consultar la actividad directamente. Esta integración no contiene tokens ni secretos y no se ha configurado ningún workflow ni servicio propio.

Como alternativa, el proyecto de Streak Stats permite generar un SVG con GitHub Actions y guardarlo en el repositorio. Esa opción exige configurar un workflow y permisos de escritura. No debe añadirse un token al README ni al código público.

## Animaciones

`assets/header.svg`, `assets/calculator.svg`, `assets/game.svg` y `assets/renderer.svg` incorporan animaciones CSS dentro del propio SVG. No requieren JavaScript, fuentes externas ni generación periódica. La paleta comparte fondo `101e35`, acento `73dcd5` y texto `f4f8ff` con el resto del perfil. La tipografía de todos los textos de las ilustraciones es Arial/Helvetica, sin alternancia con monoespaciadas. Los tres proyectos comparten un lienzo de 1000 × 440 (escritorio) y 420 × 440 (móvil), así como las mismas bandas de título y datos.

Cada ilustración tiene cuatro variantes: escritorio, escritorio estático, móvil y móvil estático. Las composiciones móviles tienen un lienzo de 420 unidades y reorganizan los elementos; no son una reducción de las de escritorio. Los títulos de proyecto también se conservan como encabezados Markdown.

El orden de `source` dentro de `picture` es importante: móvil con movimiento reducido, escritorio con movimiento reducido, móvil animado y, por último, `img` para escritorio. El umbral móvil es de 600 píxeles. Las variantes estáticas desactivan todas las clases animadas; existe además una regla CSS interna de movimiento reducido. Esto se aplica a los SVG propios, no al GIF existente del renderizador ni a preferencias del servicio externo.

Las animaciones son ilustrativas, no actividad medida de una FPGA. La calculadora representa `A=8`, `B=9` y `SelOp=00` (multiplicación), con resultado 72, de acuerdo con `AritmeticUnit.vhd`; no muestra un reloj. La escena del juego usa la nave original de `ImagePackage.vhd`, pero no es una captura de una partida. La portada y el esquema del renderizador usan un cubo isométrico: sus vértices se proyectan desde coordenadas 3D unitarias, no desde una malla irregular dibujada a mano. En el renderizador, las caras se triangulan y se indica la normal; el resultado real se mantiene en `RenderFinal.gif`.

## Regeneración y pruebas

Desde la raíz del repositorio, con Node.js 22 o posterior:

```sh
node scripts/generate-visuals.cjs
node scripts/generate-visuals.cjs --check
node --test tests/visuals.test.cjs
```

El generador no utiliza red ni dependencias. Produce los 16 SVG a partir de geometría original y de la matriz RGB444 de `assets/data/spaceship.json`. Los archivos generados se incluyen en Git para que GitHub pueda mostrarlos directamente; no hay un workflow obligatorio.

Las pruebas comprueban reproducibilidad, variantes, referencias locales, procedencia y dimensiones de los sprites, conservación de tecnologías y configuración de estadísticas. La revisión visual debe comprobar además escritorio y móvil, fondos claro/oscuro, movimiento reducido, carga de imágenes, cruces internos entre textos y separación de conectores respecto de las etiquetas; no equivale a una prueba de los proyectos VHDL o del renderizador.

## Tecnologías comprobadas

- VHDL y diseño para FPGA: `Tho0x2B/Project1_2530_Disdi` y `Tho0x2B/Project2_2530_Disdi`.
- C y gráficos 3D: `Tho0x2B/3DEngine-ThomasLeal`.
- Java, jMonkeyEngine, Maven, H2, JUnit y SQL: `Samu-Kiss/UNI-25-30-FIS-NullPointerException`, su `pom.xml` y sus fuentes.
- Spring Boot, Java, HTML, CSS y JavaScript: `P1p2gamer26/Hotel-Macondo`, su `pom.xml` y sus fuentes.
- Angular y TypeScript: `Lunax320/hotel-macondo-frontend` y `package.json`.
- C# y Unity: `Tho0x2B/Proyecto-Ondas` y `Tho0x2B/Simple-Jam-2022-main`.
- Python: `P1p2gamer26/CODEFEST_2026-1`.
- Prolog: `SDM30/Proyecto1-Solucion-Problemas`.
- Kotlin y Android / Jetpack Compose: fuentes y manifiestos de un proyecto en equipo de acceso restringido; no se publican su nombre, sus enlaces ni sus archivos.

Estos iconos identifican tecnologías presentes en los repositorios propios o de equipos a los que pertenece el titular. No afirman dominio experto, autoría exclusiva ni trabajo actual en cada tecnología. Los tres proyectos destacados se mantienen separados de esta lista.

Los iconos de marca y su licencia se documentan en [assets/ATTRIBUTION.md](../assets/ATTRIBUTION.md).
