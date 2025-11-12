// Configuraciones avanzadas y efectos especiales
class AdvancedEffects {
    constructor() {
        this.waveEffect = false;
        this.magneticField = false;
        this.colorShift = false;
        this.particleMagnetism = false;
    }

    // Efecto de ondas sinusoidales
    applyWaveEffect(particles) {
        if (!this.waveEffect) return;
        
        const time = Date.now() * 0.001;
        particles.forEach((particle, index) => {
            const waveX = Math.sin(time + index * 0.1) * 2;
            const waveY = Math.cos(time + index * 0.1) * 2;
            particle.vx += waveX * 0.01;
            particle.vy += waveY * 0.01;
        });
    }

    // Campo magnético circular
    applyMagneticField(particles) {
        if (!this.magneticField) return;
        
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const time = Date.now() * 0.001;
        
        particles.forEach(particle => {
            const dx = particle.x - centerX;
            const dy = particle.y - centerY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance > 50 && distance < 300) {
                const angle = Math.atan2(dy, dx) + time;
                const force = 0.5 / distance;
                
                particle.vx += Math.cos(angle) * force;
                particle.vy += Math.sin(angle) * force;
            }
        });
    }

    // Cambio de color dinámico
    applyColorShift(particles) {
        if (!this.colorShift) return;
        
        const time = Date.now() * 0.001;
        particles.forEach((particle, index) => {
            particle.hue = (particle.originalHue + time * 50 + index * 10) % 360;
        });
    }

    // Magnetismo entre partículas
    applyParticleMagnetism(particles) {
        if (!this.particleMagnetism) return;
        
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100 && distance > 10) {
                    const force = 0.1 / (distance * distance);
                    const angle = Math.atan2(dy, dx);
                    
                    const fx = Math.cos(angle) * force;
                    const fy = Math.sin(angle) * force;
                    
                    p1.vx += fx;
                    p1.vy += fy;
                    p2.vx -= fx;
                    p2.vy -= fy;
                }
            });
        });
    }
}

// Sistema de partículas mejorado
class ParticleSystemAdvanced {
    constructor() {
        this.systems = new Map();
        this.globalForces = [];
    }

    createSystem(name, config) {
        this.systems.set(name, {
            particles: [],
            config: { ...config },
            active: true
        });
    }

    addGlobalForce(force) {
        this.globalForces.push(force);
    }

    update() {
        this.systems.forEach(system => {
            if (!system.active) return;
            
            system.particles.forEach(particle => {
                // Aplicar fuerzas globales
                this.globalForces.forEach(force => {
                    force(particle);
                });
                
                particle.update();
            });
        });
    }

    render() {
        this.systems.forEach(system => {
            if (!system.active) return;
            
            system.particles.forEach(particle => {
                particle.draw();
            });
        });
    }
}

// Herramientas de física avanzada
class PhysicsTools {
    static calculateGravity(p1, p2, G = 0.1) {
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 5) return { fx: 0, fy: 0 };
        
        const force = (G * p1.mass * p2.mass) / (distance * distance);
        const angle = Math.atan2(dy, dx);
        
        return {
            fx: Math.cos(angle) * force,
            fy: Math.sin(angle) * force
        };
    }

    static calculateElectrostatic(p1, p2, k = 1) {
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 5) return { fx: 0, fy: 0 };
        
        const force = (k * p1.charge * p2.charge) / (distance * distance);
        const angle = Math.atan2(dy, dx);
        
        return {
            fx: Math.cos(angle) * force,
            fy: Math.sin(angle) * force
        };
    }

    static calculateFluidDynamics(particle, neighbors, viscosity = 0.1) {
        let totalVx = 0;
        let totalVy = 0;
        let count = 0;
        
        neighbors.forEach(neighbor => {
            if (neighbor !== particle) {
                const dx = neighbor.x - particle.x;
                const dy = neighbor.y - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 50) {
                    totalVx += neighbor.vx;
                    totalVy += neighbor.vy;
                    count++;
                }
            }
        });
        
        if (count > 0) {
            const avgVx = totalVx / count;
            const avgVy = totalVy / count;
            
            particle.vx += (avgVx - particle.vx) * viscosity;
            particle.vy += (avgVy - particle.vy) * viscosity;
        }
    }
}

// Generador de patrones
class PatternGenerator {
    static spiral(centerX, centerY, count, radius) {
        const particles = [];
        const angleStep = (Math.PI * 2) / count;
        
        for (let i = 0; i < count; i++) {
            const angle = i * angleStep;
            const r = radius * (i / count);
            
            const x = centerX + Math.cos(angle) * r;
            const y = centerY + Math.sin(angle) * r;
            
            particles.push(new Particle(x, y));
        }
        
        return particles;
    }

    static galaxy(centerX, centerY, arms = 3, particlesPerArm = 30) {
        const particles = [];
        
        for (let arm = 0; arm < arms; arm++) {
            const baseAngle = (Math.PI * 2 * arm) / arms;
            
            for (let i = 0; i < particlesPerArm; i++) {
                const t = i / particlesPerArm;
                const angle = baseAngle + t * Math.PI * 4;
                const radius = t * 200 + Math.random() * 20;
                
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;
                
                const particle = new Particle(x, y);
                particle.vx = -Math.sin(angle) * 2;
                particle.vy = Math.cos(angle) * 2;
                
                particles.push(particle);
            }
        }
        
        return particles;
    }

    static grid(startX, startY, cols, rows, spacing) {
        const particles = [];
        
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const x = startX + col * spacing;
                const y = startY + row * spacing;
                particles.push(new Particle(x, y));
            }
        }
        
        return particles;
    }
}

// Analizador de rendimiento
class PerformanceAnalyzer {
    constructor() {
        this.metrics = {
            fps: 0,
            frameTime: 0,
            particleCount: 0,
            drawCalls: 0
        };
        this.history = [];
        this.maxHistory = 60; // 1 segundo a 60fps
    }

    update() {
        const currentTime = performance.now();
        this.metrics.frameTime = currentTime - this.lastFrameTime || 0;
        this.metrics.fps = 1000 / this.metrics.frameTime;
        this.lastFrameTime = currentTime;
        
        this.history.push({ ...this.metrics, timestamp: currentTime });
        if (this.history.length > this.maxHistory) {
            this.history.shift();
        }
    }

    getAveragePerformance() {
        if (this.history.length === 0) return null;
        
        const sum = this.history.reduce((acc, frame) => ({
            fps: acc.fps + frame.fps,
            frameTime: acc.frameTime + frame.frameTime,
            particleCount: acc.particleCount + frame.particleCount
        }), { fps: 0, frameTime: 0, particleCount: 0 });
        
        const count = this.history.length;
        return {
            avgFps: sum.fps / count,
            avgFrameTime: sum.frameTime / count,
            avgParticleCount: sum.particleCount / count
        };
    }

    suggestOptimizations() {
        const avg = this.getAveragePerformance();
        if (!avg) return [];
        
        const suggestions = [];
        
        if (avg.avgFps < 30) {
            suggestions.push('Reduce el número de partículas para mejorar el rendimiento');
        }
        
        if (avg.avgFrameTime > 16.67) {
            suggestions.push('Desactiva efectos avanzados en dispositivos lentos');
        }
        
        if (avg.avgParticleCount > 200) {
            suggestions.push('Considera usar LOD (Level of Detail) para partículas distantes');
        }
        
        return suggestions;
    }
}

// Exportar para uso en el archivo principal
window.AdvancedEffects = AdvancedEffects;
window.ParticleSystemAdvanced = ParticleSystemAdvanced;
window.PhysicsTools = PhysicsTools;
window.PatternGenerator = PatternGenerator;
window.PerformanceAnalyzer = PerformanceAnalyzer;