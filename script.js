// Variables globales
let particles = [];
let mouse = { x: null, y: null, radius: 150 };
let isPaused = false;
let animationId;
let config = {
    particleCount: 75,
    mouseForce: 0.5,
    gravity: 0.1,
    friction: 0.99,
    attractMode: true,
    particleInteraction: false,
    trails: false
};

// Referencias DOM
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Configuración del canvas
function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
}

// Clase Partícula mejorada
class Particle {
    constructor(x, y) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
        
        // Radio base fijo para evitar problemas
        this.baseRadius = Math.random() * 3 + 2;
        this.radius = this.baseRadius;
        this.mass = this.radius;
        
        // Propiedades visuales simplificadas
        this.hue = Math.random() * 360;
        this.brightness = 60 + Math.random() * 30;
        this.alpha = 1;
        this.life = 1;
        
        // Animación simple
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.originalHue = this.hue;
        this.energy = 0;
    }

    update() {
        // Aplicar gravedad
        this.vy += config.gravity;

        // Animación de pulso simple (asegurar que el radio siempre sea positivo)
        this.pulsePhase += 0.03;
        this.radius = Math.max(this.baseRadius + Math.sin(this.pulsePhase) * 0.3, 1);

        // Interacción con el ratón
        if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < mouse.radius) {
                const force = (mouse.radius - dist) / mouse.radius;
                const angle = Math.atan2(dy, dx);
                const forceMultiplier = config.attractMode ? config.mouseForce : -config.mouseForce;
                
                this.vx += Math.cos(angle) * force * forceMultiplier * 0.1;
                this.vy += Math.sin(angle) * force * forceMultiplier * 0.1;
                
                // Efecto de energía simple
                this.energy = Math.min(this.energy + 0.05, 1);
            } else {
                this.energy *= 0.98;
            }
        }

        // Interacción entre partículas
        if (config.particleInteraction) {
            particles.forEach(p => {
                if (p !== this) {
                    const dx = p.x - this.x;
                    const dy = p.y - this.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < 50 && dist > 0) {
                        const force = (this.mass * p.mass) / (dist * dist) * 0.01;
                        const angle = Math.atan2(dy, dx);
                        
                        this.vx += Math.cos(angle) * force;
                        this.vy += Math.sin(angle) * force;
                        
                        // Líneas de conexión
                        if (dist < 30) {
                            this.drawConnection(p, dist);
                        }
                    }
                }
            });
        }

        // Aplicar fricción
        this.vx *= config.friction;
        this.vy *= config.friction;

        // Actualizar posición
        this.x += this.vx;
        this.y += this.vy;

        // Rebotar en los bordes con efecto
        if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
            this.vx *= -0.8;
            this.x = Math.max(this.radius, Math.min(canvas.width - this.radius, this.x));
            this.createBounceEffect();
        }
        if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
            this.vy *= -0.8;
            this.y = Math.max(this.radius, Math.min(canvas.height - this.radius, this.y));
            this.createBounceEffect();
        }

        // Actualizar vida de la partícula
        this.life = Math.max(0, this.life - 0.001);
        this.alpha = this.life;
    }

    draw() {
        // Asegurar que el radio sea válido
        if (this.radius <= 0) {
            this.radius = 2;
        }
        
        // Colores dinámicos simples
        const hue = this.hue + this.energy * 30;
        const brightness = Math.max(this.brightness + this.energy * 20, 10);
        
        // Radios seguros para gradientes
        const outerRadius = Math.max(this.radius * 1.5, 1);
        const coreRadius = Math.max(this.radius * 0.6, 0.5);
        
        // Gradiente simple pero bonito
        const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, outerRadius
        );
        
        gradient.addColorStop(0, `hsla(${hue + 20}, 85%, ${Math.min(brightness + 15, 100)}%, ${this.alpha})`);
        gradient.addColorStop(0.5, `hsla(${hue}, 80%, ${Math.min(brightness, 100)}%, ${this.alpha * 0.8})`);
        gradient.addColorStop(1, `hsla(${hue - 10}, 75%, ${Math.max(brightness - 10, 0)}%, 0)`);
        
        // Dibujar partícula principal
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        
        // Brillo suave
        ctx.shadowBlur = Math.max(8 + this.energy * 6, 0);
        ctx.shadowColor = `hsl(${hue}, 80%, ${Math.min(brightness, 100)}%)`;
        ctx.fill();
        
        // Núcleo brillante simple
        const coreGradient = ctx.createRadialGradient(
            this.x - this.radius * 0.3, this.y - this.radius * 0.3, 0,
            this.x, this.y, coreRadius
        );
        coreGradient.addColorStop(0, `hsla(${hue + 40}, 90%, 85%, ${this.alpha * 0.7})`);
        coreGradient.addColorStop(1, 'rgba(255,255,255,0)');
        
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(this.x, this.y, coreRadius, 0, Math.PI * 2);
        ctx.fillStyle = coreGradient;
        ctx.fill();
        
        // Anillo de energía simple (solo si tiene energía)
        if (this.energy > 0.3) {
            const ringRadius = Math.max(this.radius + 3 + Math.sin(this.pulsePhase) * 2, 1);
            ctx.beginPath();
            ctx.arc(this.x, this.y, ringRadius, 0, Math.PI * 2);
            ctx.strokeStyle = `hsla(${hue + 60}, 90%, 70%, ${this.energy * 0.5})`;
            ctx.lineWidth = 1;
            ctx.stroke();
        }
    }

    drawConnection(particle, distance) {
        const opacity = 1 - (distance / 30);
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(particle.x, particle.y);
        ctx.strokeStyle = `rgba(99, 102, 241, ${opacity * 0.3})`;
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    createBounceEffect() {
        // Crear partículas de rebote
        for (let i = 0; i < 3; i++) {
            const spark = {
                x: this.x,
                y: this.y,
                vx: (Math.random() - 0.5) * 4,
                vy: (Math.random() - 0.5) * 4,
                radius: Math.random() * 2 + 1,
                hue: this.hue,
                life: 1,
                alpha: 1
            };
            // Agregar spark a array temporal (implementar si es necesario)
        }
    }

    explode(centerX, centerY, force = 15) {
        const dx = this.x - centerX;
        const dy = this.y - centerY;
        const angle = Math.atan2(dy, dx);
        
        this.vx = Math.cos(angle) * force;
        this.vy = Math.sin(angle) * force;
        this.energy = 1;
        this.hue = (this.originalHue + 180) % 360; // Cambiar color temporalmente
    }
}

// Sistema de efectos especiales
class EffectSystem {
    constructor() {
        this.effects = [];
    }

    addExplosion(x, y) {
        for (let i = 0; i < 20; i++) {
            const angle = (Math.PI * 2 * i) / 20;
            const speed = Math.random() * 5 + 2;
            
            this.effects.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                radius: Math.random() * 3 + 1,
                hue: Math.random() * 60 + 30,
                life: 1,
                type: 'explosion'
            });
        }
    }

    addTrail(x, y) {
        this.effects.push({
            x: x,
            y: y,
            radius: Math.random() * 2 + 1,
            hue: Math.random() * 360,
            life: 0.5,
            type: 'trail'
        });
    }

    update() {
        this.effects = this.effects.filter(effect => {
            effect.life -= 0.02;
            
            if (effect.type === 'explosion') {
                effect.x += effect.vx;
                effect.y += effect.vy;
                effect.vx *= 0.98;
                effect.vy *= 0.98;
            }
            
            return effect.life > 0;
        });
    }

    draw() {
        this.effects.forEach(effect => {
            ctx.beginPath();
            ctx.arc(effect.x, effect.y, effect.radius * effect.life, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${effect.hue}, 100%, 60%, ${effect.life})`;
            ctx.fill();
        });
    }
}

const effectSystem = new EffectSystem();

// Inicializar partículas
function initParticles() {
    particles = [];
    for (let i = 0; i < config.particleCount; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        particles.push(new Particle(x, y));
    }
}

// Animación optimizada
function animate() {
    if (!isPaused) {
        // Limpiar canvas
        if (config.trails) {
            ctx.fillStyle = 'rgba(15, 12, 41, 0.15)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }

        // Actualizar y dibujar partículas de manera eficiente
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
        }

        // Actualizar efectos (simplificado)
        effectSystem.update();
        effectSystem.draw();

        // Campo del ratón simplificado
        if (mouse.x !== null && mouse.y !== null) {
            drawMouseField();
        }
    }
    
    animationId = requestAnimationFrame(animate);
}

// Dibujar campo visual del ratón
function drawMouseField() {
    const gradient = ctx.createRadialGradient(
        mouse.x, mouse.y, 0,
        mouse.x, mouse.y, mouse.radius
    );
    
    const color = config.attractMode ? '99, 102, 241' : '241, 99, 99';
    gradient.addColorStop(0, `rgba(${color}, 0.1)`);
    gradient.addColorStop(1, `rgba(${color}, 0)`);
    
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, mouse.radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
}

// Gestión de eventos
function setupEventListeners() {
    // Eventos del canvas
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('click', handleCanvasClick);
    canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd);

    // Controles
    document.getElementById('particles').addEventListener('input', handleParticleCount);
    document.getElementById('mouseForce').addEventListener('input', handleMouseForce);
    document.getElementById('gravity').addEventListener('input', handleGravity);
    document.getElementById('friction').addEventListener('input', handleFriction);
    document.getElementById('attractMode').addEventListener('change', handleAttractMode);
    document.getElementById('particleInteraction').addEventListener('change', handleParticleInteraction);
    document.getElementById('trails').addEventListener('change', handleTrails);

    // Botones
    document.getElementById('reset').addEventListener('click', handleReset);
    document.getElementById('explode').addEventListener('click', handleExplode);
    document.getElementById('pause').addEventListener('click', handlePause);

    // Eventos de ventana
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
}

// Manejadores de eventos
function handleMouseMove(e) {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
}

function handleMouseLeave() {
    mouse.x = null;
    mouse.y = null;
}

function handleCanvasClick(e) {
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    
    effectSystem.addExplosion(clickX, clickY);
    
    particles.forEach(particle => {
        particle.explode(clickX, clickY);
    });
}

// Soporte táctil
function handleTouchStart(e) {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    mouse.x = touch.clientX - rect.left;
    mouse.y = touch.clientY - rect.top;
}

function handleTouchMove(e) {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    mouse.x = touch.clientX - rect.left;
    mouse.y = touch.clientY - rect.top;
}

function handleTouchEnd(e) {
    e.preventDefault();
    if (e.touches.length === 0) {
        mouse.x = null;
        mouse.y = null;
    }
}

function handleParticleCount(e) {
    config.particleCount = parseInt(e.target.value);
    document.getElementById('particleCount').textContent = config.particleCount;
    initParticles();
}

function handleMouseForce(e) {
    config.mouseForce = parseFloat(e.target.value) / 100;
    document.getElementById('mouseForceValue').textContent = e.target.value;
}

function handleGravity(e) {
    config.gravity = parseFloat(e.target.value) / 100;
    document.getElementById('gravityValue').textContent = config.gravity.toFixed(2);
}

function handleFriction(e) {
    config.friction = parseFloat(e.target.value) / 100;
    document.getElementById('frictionValue').textContent = config.friction.toFixed(2);
}

function handleAttractMode(e) {
    config.attractMode = e.target.checked;
}

function handleParticleInteraction(e) {
    config.particleInteraction = e.target.checked;
}

function handleTrails(e) {
    config.trails = e.target.checked;
}

function handleReset() {
    initParticles();
    effectSystem.effects = [];
}

function handleExplode() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    effectSystem.addExplosion(centerX, centerY);
    
    particles.forEach(particle => {
        particle.explode(centerX, centerY);
    });
}

function handlePause() {
    isPaused = !isPaused;
    const button = document.getElementById('pause');
    button.textContent = isPaused ? '▶️ Continuar' : '⏸️ Pausar';
}

function handleResize() {
    resizeCanvas();
}

function handleKeyDown(e) {
    switch(e.key) {
        case ' ':
            e.preventDefault();
            handlePause();
            break;
        case 'r':
        case 'R':
            handleReset();
            break;
        case 'e':
        case 'E':
            handleExplode();
            break;
    }
}

// Performance monitor
class PerformanceMonitor {
    constructor() {
        this.fps = 0;
        this.frameCount = 0;
        this.lastTime = performance.now();
    }

    update() {
        this.frameCount++;
        const currentTime = performance.now();
        
        if (currentTime - this.lastTime >= 1000) {
            this.fps = this.frameCount;
            this.frameCount = 0;
            this.lastTime = currentTime;
            
            // Mostrar FPS en consola para debug
            if (this.fps < 30) {
                console.warn(`Low FPS detected: ${this.fps}`);
            }
        }
    }
}

const performanceMonitor = new PerformanceMonitor();

// Inicialización
function init() {
    // Eliminar pantalla de carga
    setTimeout(() => {
        const loading = document.querySelector('.loading');
        if (loading) {
            loading.remove();
        }
    }, 2000);

    resizeCanvas();
    initParticles();
    setupEventListeners();
    
    // Iniciar animación
    animate();
    
    console.log('🚀 Simulador de Partículas iniciado');
    console.log('Controles:');
    console.log('- Espacio: Pausar/Continuar');
    console.log('- R: Reiniciar');
    console.log('- E: Explosión');
}

// Verificar si el DOM está listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Exportar funciones para uso externo
window.ParticleSimulator = {
    init,
    addParticle: (x, y) => particles.push(new Particle(x, y)),
    getParticleCount: () => particles.length,
    pause: handlePause,
    reset: handleReset,
    explode: handleExplode
};