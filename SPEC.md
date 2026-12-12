# Especificación Técnica y Funcional: Mini-Juego Zelda ALttP (PhD Edition)

## 1. Visión General del Proyecto

Este documento define la especificación técnica y de arquitectura para el desarrollo de un mini-juego web interactivo como regalo conmemorativo de titulación de doctorado. 

El juego rinde homenaje a la estética visual y sonora de *Zelda: A Link to the Past* (ALttP) utilizando tecnologías web modernas: **Waku** como framework de React Server Components (RSC), **React Three Fiber (R3F)** para la renderización 3D/2.5D, y **Zustand** para el manejo de estado.

### 1.1 Objetivo del Juego
El jugador controla un personaje en una mazmorra tipo Zelda. Debe resolver un puzzle clásico de presionar un bloque sobre un interruptor de suelo para desbloquear un cofre del tesoro. Al interactuar con el cofre, se activa una animación de victoria junto con un modal que despliega un mensaje personalizado de felicitaciones por el grado de Doctorado y una fotografía conmemorativa.

---

## 2. Arquitectura de Software y Stack Tecnológico

El proyecto utiliza una arquitectura dividida entre React Server Components para el cascarón de la aplicación y Client Components para el motor de juego interactivo en 3D.

| Capa / Módulo | Tecnología | Función Principal |
| :--- | :--- | :--- |
| **Framework Web** | Waku (v0.21+) | Enrutamiento ligero, SSR/SSG y arquitectura React Server Components. |
| **Renderizado 3D** | Three.js + React Three Fiber (`@react-three/drei`) | Lienzo WebGL, cámara ortográfica 2.5D, iluminación y mallas. |
| **Estado Global** | Zustand | Gestión del estado del juego fuera del ciclo de renderizado de Three.js. |
| **Estilos & UI** | Tailwind CSS / CSS Modules | Overlay de interfaz retro (HUD, cajas de texto estilo SNES). |
| **Despliegue** | Vercel | Hosting con soporte estático/Serverless. |

### 2.1 Estrategia de Separación RSC (`'use client'`) en Waku
Dado que Three.js y React Three Fiber dependen del DOM (`window`, `HTMLCanvasElement`, contexto WebGL) y listeners de teclado en tiempo real, el motor 3D debe aislarse completamente dentro de componentes de cliente:

- **Server Components (`pages/index.tsx`)**: Renderiza el layout base, metadatos SEO/OpenGraph y el contenedor inicial de la aplicación.
- **Client Components (`components/game/GameCanvas.tsx`)**: Marcado obligatoriamente con `'use client'`. Contiene el `<Canvas>` de R3F, las luces, la cámara ortográfica y la lógica del bucle de juego (*game loop*).

---

## 3. Mecánicas de Juego y Diseño del Puzzle

### 3.1 Cámara y Perspectiva Visual
- **Perspectiva 2.5D Ortográfica**: Uso de `OrthographicCamera` de `@react-three/drei` con un ángulo de elevación de 45° y rotación de 45° para simular la vista *top-down* característica de los juegos de 16-bits.
- **Estilo Artístico**: Texturas estilo pixel-art sobre geometrías low-poly o planos tipo billboard, combinadas con iluminación ambiental tenue y una luz direccional dorada para simular antorchas de calabozo.

### 3.2 El Puzzle (Pushable Block Puzzle)
1. **Escenario**: Una habitación cerrada con paredes, un bloque de piedra en el centro, un interruptor de suelo (*Floor Switch*) desactivado y un pedestal con un cofre cerrado.
2. **Condición de Resolución**: El personaje empuja el bloque moviéndose hacia él hasta colisionar. Cuando la posición `(x, z)` del bloque coincide con la del interruptor, el interruptor se activa (`switchActive = true`).
3. **Efecto de Desbloqueo**: El interruptor cambia de color (de azul a dorado), suena un efecto de sonido clásico de puzzle resuelto (*Zelda Puzzle Solved Fanfare*) y el cofre sobre el pedestal cambia su estado a interaccionable (`chestUnlocked = true`).

---

## 4. Estado Global del Juego (Zustand Store)

La coordinación entre la escena 3D y la interfaz de usuario de React se maneja a través de un store centralizado de Zustand (`src/store/useGameStore.ts`).

```typescript
type GameState = 'PLAYING' | 'PUZZLE_SOLVED' | 'CHEST_OPENED';

interface GameStore {
  gameState: GameState;
  playerPos: [number, number, number];
  blockPos: [number, number, number];
  switchActive: boolean;
  chestUnlocked: boolean;
  setPlayerPos: (pos: [number, number, number]) => void;
  moveBlock: (newPos: [number, number, number]) => void;
  openChest: () => void;
  resetGame: () => void;
}
```

---

## 5. Componente Modal de Felicitación de Doctorado

Cuando `gameState === 'CHEST_OPENED'`, la escena 3D pausa el movimiento y se superpone un modal retro en 2D:

- **Marco Estilo SNES**: Borde dorado/dorado antiguo con fondo azul oscuro o negro translúcido.
- **Fotografía Conmemorativa**: Imagen optimizada (`public/photo.jpg`) insertada en un marco pixel-art.
- **Mensaje Personalizado**:
  - Título: *"¡Felicidades, Doctor(a)!"*
  - Subtítulo: *"Has superado todos los desafíos académicos y completado la mazmorra de la tesis."*
  - Texto dedicatorio personalizado.
- **Efectos de Audio / Visuales**: Fanfarria de victoria y confeti animado en el canvas 2D.

---

## 6. Estructura de Directorios del Proyecto

```
zelda-phd-gift/
├── docs/
│   └── spec.md                   # Esta especificación
├── public/
│   ├── assets/
│   │   ├── textures/             # Texturas de paredes, piso, bloque
│   │   └── sounds/               # Efectos de sonido (puzzle, cofre)
│   └── photo.jpg                 # Foto conmemorativa de graduación
├── src/
│   ├── components/
│   │   ├── game/
│   │   │   ├── GameCanvas.tsx    # Client component principal de R3F ('use client')
│   │   │   ├── DungeonRoom.tsx   # Paredes, piso y antorchas 3D
│   │   │   ├── Player.tsx        # Malla y controlador de movimiento del jugador
│   │   │   ├── PushBlock.tsx     # Bloque deslizable con colisión
│   │   │   ├── FloorSwitch.tsx   # Interruptor a presión
│   │   │   └── Chest.tsx         # Cofre animado
│   │   └── ui/
│   │       ├── Hud.tsx           # Corazones / barra superior retro
│   │       └── VictoryModal.tsx  # Modal con foto y felicitaciones PhD
│   ├── store/
│   │   └── useGameStore.ts       # Store de Zustand
│   ├── pages/
│   │   └── index.tsx             # Página principal Waku (RSC)
│   └── entries.tsx               # Entrypoint de Waku
├── tailwind.config.js
├── waku.config.ts
├── package.json
└── README.md
```

---

## 7. Plan de Implementación Agéntica (Roadmap Fase por Fase)

Para guiar la ejecución asistida por agentes de IA, el desarrollo se divide en 5 sprints o fases independientes:

### Fase 1: Setup e Infraestructura
- Inicializar proyecto Waku con Vite y Tailwind CSS.
- Configurar dependencias (`three`, `@react-three/fiber`, `@react-three/drei`, `zustand`, `lucide-react`).
- Validar despliegue inicial continuo en Vercel.

### Fase 2: Escena 3D & Motor de Movimiento
- Crear `GameCanvas.tsx` con `OrthographicCamera` ajustada en 2.5D.
- Implementar la malla de la mazmorra (`DungeonRoom.tsx`).
- Crear el controlador `Player.tsx` con manejo de entrada de teclado (WASD / Flechas) y movimiento por grilla o suavizado en plano XZ.

### Fase 3: Lógica del Puzzle
- Implementar `PushBlock.tsx` con detección de colisión frontal del jugador.
- Crear `FloorSwitch.tsx` que detecte la posición `(x, z)` del bloque.
- Conectar estado en `useGameStore.ts` para activar `chestUnlocked` al resolver la posición.

### Fase 4: Cofre & Modal de Victoria
- Crear `Chest.tsx` con animación de apertura al presionar la tecla de acción (Espacio / E) cuando esté desbloqueado.
- Diseñar `VictoryModal.tsx` con la foto y el mensaje de graduación del PhD.

### Fase 5: Polish Visual & Audio
- Añadir sombras ligeras, efectos de partículas al abrir el cofre y paleta de colores estilo ALttP.
- Integrar efectos de sonido retro mediante Web Audio API / Howler.js.
- Verificación final de responsividad y build estático para Vercel.
