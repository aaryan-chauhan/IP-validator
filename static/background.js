const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
document.body.prepend(canvas);

canvas.style.position = 'fixed';
canvas.style.top = '0';
canvas.style.left = '0';
canvas.style.width = '100%';
canvas.style.height = '100%';
canvas.style.zIndex = '-1';
canvas.style.pointerEvents = 'none';

let width, height;
let particles = [];
let mouse = { x: null, y: null };

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5; // Natural velocity
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 15 + 10; // Random size for text

        // Characters: 0 1 A B C D E F
        const chars = "01ABCDEF";
        this.text = chars[Math.floor(Math.random() * chars.length)];

        this.alpha = Math.random() * 0.3 + 0.1;

        // Base position for return (optional, but better to just let them float)
        // For repulsion, we modify x/y directly but we need to ensure they don't get stuck?
        // Actually, simple velocity addition works best for repulsion.
    }

    update() {
        // Natural movement
        this.x += this.vx;
        this.y += this.vy;

        // Mouse Repulsion
        if (mouse.x != null) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            const radius = 120; // Repulsion radius

            if (distance < radius) {
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                const force = (radius - distance) / radius;
                const directionX = forceDirectionX * force * 5; // Strength
                const directionY = forceDirectionY * force * 5;

                this.x -= directionX;
                this.y -= directionY;
            }
        }

        // Wrap around screen
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
    }

    draw() {
        ctx.fillStyle = `rgba(99, 102, 241, ${this.alpha})`; // Primary color with alpha
        ctx.font = `${this.size}px monospace`;
        ctx.fillText(this.text, this.x, this.y);
    }
}

function init() {
    particles = [];
    const numberOfParticles = Math.floor((width * height) / 10000); // 1 particle per 10000 px^2
    for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

// Reset mouse interaction when leaving window
window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

init();
animate();
