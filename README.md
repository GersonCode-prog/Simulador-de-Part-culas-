# 🌟 Simulador de Partículas - Física Avanzada

Un simulador de partículas interactivo y responsivo construido con HTML5 Canvas, JavaScript vanilla y animaciones CSS avanzadas.

## 🚀 Características

### ✨ Física Realista
- **Gravedad configurable**: Simula efectos gravitacionales
- **Interacciones entre partículas**: Fuerzas de atracción y repulsión
- **Sistema de fricción**: Control realista de la velocidad
- **Colisiones con bordes**: Rebotes con pérdida de energía

### 🎮 Controles Interactivos
- **Control del ratón/táctil**: Atracción y repulsión magnética
- **Explosiones**: Click para crear ondas expansivas
- **Estelas dinámicas**: Efectos de rastro visual
- **Controles en tiempo real**: Ajustes instantáneos de parámetros

### 🎨 Efectos Visuales Avanzados
- **Animaciones CSS**: Transiciones y efectos de entrada suaves
- **Gradientes radiales**: Partículas con efectos de brillo
- **Campos de fuerza visuales**: Indicadores de interacción
- **Efectos de energía**: Cambios de color dinámicos
- **Conexiones de partículas**: Líneas de interacción

### 📱 Design Responsivo
- **Adaptativo**: Se ajusta a cualquier tamaño de pantalla
- **Soporte táctil**: Optimizado para dispositivos móviles
- **Animaciones escalonadas**: Carga progresiva de elementos
- **Rendimiento optimizado**: FPS monitoring y sugerencias

## 🛠️ Estructura del Proyecto

```
/
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos CSS con animaciones
├── script.js           # Lógica principal del simulador
├── advanced-effects.js # Efectos y herramientas avanzadas
└── README.md           # Esta documentación
```

## 🎯 Controles

### 🖱️ Ratón/Táctil
- **Mover**: Atrae o repele partículas según el modo
- **Click/Tap**: Crea explosión desde el punto de contacto
- **Salir del canvas**: Desactiva la interacción

### ⌨️ Teclado
- **Espacio**: Pausar/Continuar simulación
- **R**: Reiniciar todas las partículas
- **E**: Explosión desde el centro

### 🎛️ Panel de Control
- **Número de Partículas**: 10-300 partículas
- **Fuerza del Ratón**: Intensidad de atracción/repulsión
- **Gravedad**: Fuerza gravitacional hacia abajo
- **Fricción**: Resistencia al movimiento
- **Modo Atracción**: Alterna entre atraer y repeler
- **Interacción**: Fuerzas entre partículas
- **Estelas**: Efectos de rastro visual

## 🧪 Características Técnicas

### Clase Particle
```javascript
class Particle {
    constructor(x, y)
    update()           // Física y movimiento
    draw()            // Renderizado visual
    explode()         // Efectos de explosión
    createBounceEffect() // Partículas de rebote
}
```

### Sistema de Efectos
- **EffectSystem**: Manejo de partículas temporales
- **PerformanceMonitor**: Monitoreo de FPS y rendimiento
- **AdvancedEffects**: Efectos físicos adicionales
- **PhysicsTools**: Herramientas de cálculo físico

### Patrones Disponibles
- **Espiral**: Distribución en espiral
- **Galaxia**: Brazos espirales con rotación
- **Rejilla**: Distribución ordenada
- **Aleatorio**: Posicionamiento por defecto

## 🔧 Configuración Avanzada

### Efectos Especiales (advanced-effects.js)
```javascript
const effects = new AdvancedEffects();
effects.waveEffect = true;        // Ondas sinusoidales
effects.magneticField = true;     // Campo magnético circular
effects.colorShift = true;        // Cambio de color dinámico
effects.particleMagnetism = true; // Magnetismo entre partículas
```

### Generación de Patrones
```javascript
// Crear espiral
const spiralParticles = PatternGenerator.spiral(centerX, centerY, 50, 100);

// Crear galaxia
const galaxyParticles = PatternGenerator.galaxy(centerX, centerY, 3, 30);

// Crear rejilla
const gridParticles = PatternGenerator.grid(50, 50, 10, 10, 30);
```

### Herramientas de Física
```javascript
// Calcular gravedad entre partículas
const gravity = PhysicsTools.calculateGravity(p1, p2, G);

// Calcular fuerzas electrostáticas
const electrostatic = PhysicsTools.calculateElectrostatic(p1, p2, k);

// Aplicar dinámica de fluidos
PhysicsTools.calculateFluidDynamics(particle, neighbors, viscosity);
```

## 📊 Optimización de Rendimiento

### Monitoreo Automático
- FPS en tiempo real
- Tiempo de frame
- Conteo de partículas
- Sugerencias automáticas

### Técnicas de Optimización
1. **LOD (Level of Detail)**: Reducir detalles en partículas distantes
2. **Culling**: No renderizar partículas fuera de pantalla
3. **Batching**: Agrupar operaciones de dibujo
4. **Throttling**: Limitar actualizaciones en dispositivos lentos

## 🌐 Compatibilidad

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ✅ iOS Safari 13+
- ✅ Chrome Mobile 80+

## 🎨 Personalización

### Colores y Temas
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --background-start: #0f0c29;
    --background-mid: #302b63;
    --background-end: #24243e;
}
```

### Animaciones CSS
- Entrada escalonada de elementos
- Efectos hover suaves
- Transiciones de estado
- Animaciones de carga

## 🚀 Uso

1. **Abrir**: Simplemente abre `index.html` en tu navegador
2. **Interactuar**: Mueve el ratón sobre el canvas
3. **Experimentar**: Ajusta los controles en tiempo real
4. **Explorar**: Prueba diferentes combinaciones de efectos

## 🔮 Futuras Mejoras

- [ ] Modo VR/AR
- [ ] Presets de configuración
- [ ] Exportación de animaciones
- [ ] Modo colaborativo multijugador
- [ ] IA para patrones automáticos
- [ ] Integración con Web Audio API
- [ ] Shaders WebGL para mejor rendimiento

## 📄 Licencia

MIT License - Siéntete libre de usar, modificar y distribuir.

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Por favor:
1. Fork del repositorio
2. Crear rama feature
3. Commit cambios
4. Push a la rama
5. Crear Pull Request

---

**¡Disfruta experimentando con la física de partículas! 🎉**