# Guía para crear el personaje del juego

## Formato recomendado

Para este juego conviene crear un **spritesheet pixel-art con fondo transparente** y mostrarlo como un plano que siempre mira a la cámara. La cámara ortográfica es fija, elevada y girada 45°, y el movimiento ocurre sobre la cuadrícula XZ; un plano orientado a la cámara permite conservar la apariencia del personaje desde ese ángulo sin tener que modelar un personaje 3D completo.

| Propiedad | Recomendación |
| --- | --- |
| Archivo maestro | PNG con transparencia real (canal alfa), sin fondo |
| Tamaño al generar | 1024 × 1024 px |
| Distribución | 4 columnas × 4 filas, celdas iguales de 256 × 256 px |
| Contenido | 4 direcciones × 4 fotogramas por dirección |
| Tamaño lógico tras procesar | Celda de 64 × 64 px; personaje de aproximadamente 32–40 px de ancho y 52–58 px de alto |
| Estilo | Pixel art nítido de aventura fantástica de 16 bits, paleta limitada y contorno legible |
| Fondo y efectos | Transparente; sin suelo, sombra proyectada, texto ni elementos decorativos fuera de cada celda |

El orden de filas propuesto es **arriba, derecha, abajo, izquierda**. En el juego, arriba corresponde a moverse hacia `z` decreciente y abajo hacia `z` creciente. Las cuatro columnas deben ser: **reposo, paso A, paso intermedio, paso B**. El fotograma de reposo se puede reutilizar en lugar de crear una animación de inactividad.

Mantén la misma pose base, proporciones, paleta, escala y posición de los pies en todas las celdas. La figura debe quedar centrada y sus pies deben tocar una línea de suelo común; deja márgenes transparentes para que ninguna pose se recorte.

## Prompt para ChatGPT

Adjunta una imagen de referencia si ya tienes un diseño que quieras conservar. Luego pide una imagen con estas instrucciones:

> Crea una hoja de sprites 2D para un videojuego, en pixel art original de aventura fantástica de 16 bits. El personaje es una persona joven investigadora aventurera, de aspecto amable y valiente, con ropa práctica de exploración, una pequeña capa o bufanda y detalles académicos sutiles. Usa un diseño propio, reconocible y consistente; no representes ni imites personajes, vestuario, símbolos, logotipos o elementos identificables de franquicias existentes.
>
> La imagen final debe ser un spritesheet perfectamente alineado de **4 columnas por 4 filas**, con cuadrícula regular y todas las celdas del mismo tamaño. Cada celda muestra al mismo personaje completo, aislado, centrado y con los pies a la misma altura. Orden de filas: 1) mirando hacia arriba / de espaldas, 2) mirando a la derecha, 3) mirando hacia abajo / de frente, 4) mirando a la izquierda. Orden de columnas: 1) reposo, 2) paso A, 3) paso intermedio, 4) paso B. Las poses deben formar un ciclo de caminata natural y sin cambios de ropa, tamaño, perspectiva ni diseño facial.
>
> Apariencia: píxeles limpios y definidos, bloques de color deliberados, paleta limitada, silueta clara a tamaño pequeño y sombreado sencillo de consola de 16 bits. Conserva el mismo ángulo de vista en todos los fotogramas, como un personaje de aventura 2.5D observado desde arriba y ligeramente en diagonal.
>
> **Fondo totalmente transparente con canal alfa real.** No dibujes fondo, suelo, sombra, escenario, marco, separadores, cuadrícula visible, números, etiquetas, texto, armas ni objetos flotantes. No dejes que ninguna pose toque o cruce el borde de su celda. Entrega solo la hoja, sin presentación ni mockup, a **1024 × 1024 px**.

### Si la hoja sale desalineada

Los generadores de imágenes pueden interpretar mal las cuadrículas exactas o cambiar detalles entre fotogramas. Si las celdas no quedan uniformes, una opción más fiable es generar **cuatro tiras separadas**, una por dirección, cada una de 4 fotogramas en una fila. Pide 1024 × 256 px por tira si la herramienta ofrece ese formato; si no, usa una imagen cuadrada con una fila de poses centrada y márgenes transparentes. Adjunta siempre la misma referencia del personaje para mantener la identidad.

También puedes empezar con una imagen de referencia del personaje en las cuatro direcciones y después generar las tiras de caminata, en vez de pedir las 16 poses en una sola imagen.

## Cómo adaptaré los archivos al juego

Cuando compartas la imagen generada, puedo:

1. Comprobar la transparencia, las dimensiones, el orden de las poses y si las celdas están alineadas.
2. Recortar las 16 celdas, limpiar o retirar el fondo si hace falta y alinear la base de los pies.
3. Reducir cada pose a una celda lógica de 64 × 64 px con remuestreo **nearest-neighbor** para conservar los bordes pixelados. El spritesheet final de 4 × 4 quedaría en 256 × 256 px.
4. Guardar el original y la versión de juego, por ejemplo en `public/assets/textures/player-sprites-source.png` y `public/assets/textures/player-sprites.png`.
5. Integrar el spritesheet en `src/components/game/Player.tsx`: seleccionar la fila según la dirección de movimiento, recorrer los fotogramas al caminar y usar el reposo al detenerse. La escala inicial del plano será cercana a un tile de la cuadrícula (1 unidad), ajustada para alinear los pies con el suelo.

En Three.js usaré filtrado **Nearest** para evitar que la textura se vea borrosa. También revisaré la orientación vertical de las UV del spritesheet, la transparencia y la profundidad para que el personaje se dibuje correctamente en la escena. El tamaño final en pantalla se ajustará visualmente a la cámara existente; no es necesario que generes el personaje a una escala de píxeles exacta respecto a la resolución del canvas.

## Lista rápida antes de compartirlo

- [ ] PNG con transparencia, no un fondo cuadriculado pintado.
- [ ] 4 × 4 celdas en el orden de direcciones y poses acordado.
- [ ] Mismo personaje y misma escala en todos los fotogramas.
- [ ] Pies alineados y figura sin recortes.
- [ ] Sin texto, marcos, sombras de fondo ni elementos ajenos al personaje.
- [ ] Estilo original, sin copiar un personaje o una franquicia existente.
