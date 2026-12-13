export function drawScene(ctx, state, W, H) {
    // 1. SKY & ATMOSPHERE
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 400);
    if (state.timePhase === 'DAWN') {
        skyGrad.addColorStop(0, '#FFB385');
        skyGrad.addColorStop(1, '#87CEEB');
    } else if (state.timePhase === 'NOON') {
        skyGrad.addColorStop(0, '#87CEEB');
        skyGrad.addColorStop(1, '#E0F7FA');
    } else {
        skyGrad.addColorStop(0, '#2C3E50');
        skyGrad.addColorStop(1, '#FF8C00');
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, 400);

    // Sun / Moon
    const timeRatio = (state.dayMinutes - 360) / 780; // 06:00 to 19:00
    const sunX = W * timeRatio;
    const sunY = 150 - Math.sin(timeRatio * Math.PI) * 100;
    ctx.fillStyle = state.timePhase === 'DUSK' ? '#FFD700' : '#FFF5EE';
    ctx.shadowBlur = 20;
    ctx.shadowColor = ctx.fillStyle;
    ctx.beginPath(); ctx.arc(sunX, sunY, 40, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;

    // Clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    [ {x:200, y:100}, {x:500, y:80}, {x:900, y:120} ].forEach(c => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, 20, 0, Math.PI*2);
        ctx.arc(c.x+25, c.y-10, 25, 0, Math.PI*2);
        ctx.arc(c.x+50, c.y, 20, 0, Math.PI*2);
        ctx.fill();
    });

    // Distant Hills
    ctx.fillStyle = '#2D4B2D';
    ctx.beginPath();
    ctx.moveTo(0, 320);
    ctx.quadraticCurveTo(300, 220, 600, 340);
    ctx.quadraticCurveTo(900, 240, 1280, 320);
    ctx.lineTo(1280, 400);
    ctx.lineTo(0, 400);
    ctx.fill();

    // 2. WATER & UNDERWATER
    const waterGrad = ctx.createLinearGradient(0, 400, 0, H);
    waterGrad.addColorStop(0, '#008B8B');
    waterGrad.addColorStop(1, '#001A33');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, 400, W, H - 400);

    // Light Rays
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 20;
    for (let i = 0; i < 10; i++) {
        ctx.beginPath();
        ctx.moveTo(200 + i * 150, 400);
        ctx.lineTo(100 + i * 150, H);
        ctx.stroke();
    }

    // Seaweed & Rocks
    ctx.fillStyle = '#0F2D0F';
    for (let i = 100; i < W; i += 250) {
        // Seaweed strands
        ctx.beginPath();
        ctx.moveTo(i, H);
        ctx.quadraticCurveTo(i + 10, H - 50, i, H - 100);
        ctx.quadraticCurveTo(i - 10, H - 150, i, H - 200);
        ctx.lineWidth = 8; ctx.strokeStyle = '#0F4D0F'; ctx.stroke();
        // Rock
        ctx.fillStyle = '#333';
        ctx.beginPath(); ctx.ellipse(i + 50, H - 20, 40, 20, 0, 0, Math.PI * 2); ctx.fill();
    }

    // Bubbles
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    for (let i = 0; i < 15; i++) {
        const bx = (Math.sin(i + state.ticks * 0.02) * 50) + (i * 100) % W;
        const by = H - ((i * 50 + state.ticks) % (H - 400));
        ctx.beginPath(); ctx.arc(bx, by, 3, 0, Math.PI * 2); ctx.fill();
    }

    // 3. FISH (7 Species)
    const species = [
        { name: 'Minnow', color: '#C0C0C0', w: 12, h: 4, depth: 450 },
        { name: 'Sunperch', color: '#FF4500', w: 25, h: 18, depth: 520 },
        { name: 'Pike', color: '#2E8B57', w: 50, h: 10, depth: 580 },
        { name: 'Catfish', color: '#8B4513', w: 40, h: 16, depth: 680 },
        { name: 'Koi', color: '#FFD700', w: 35, h: 22, depth: 550, glow: true },
        { name: 'Tang', color: '#1E90FF', w: 22, h: 14, depth: 480 },
        { name: 'Snapper', color: '#DC143C', w: 28, h: 20, depth: 620 }
    ];

    state.fish.forEach((f, idx) => {
        const s = species[idx % species.length];
        ctx.save();
        ctx.translate(f.x, f.y);
        if (f.vx < 0) ctx.scale(-1, 1);
        
        if (s.glow) {
            ctx.shadowBlur = 15; ctx.shadowColor = s.color;
        }
        
        ctx.fillStyle = s.color;
        // Body
        ctx.beginPath(); ctx.ellipse(0, 0, s.w, s.h, 0, 0, Math.PI * 2); ctx.fill();
        // Tail
        ctx.beginPath();
        ctx.moveTo(-s.w, 0);
        ctx.lineTo(-s.w - 12, -s.h);
        ctx.lineTo(-s.w - 12, s.h);
        ctx.fill();
        // Eye
        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.arc(s.w * 0.6, -s.h * 0.3, 2, 0, Math.PI * 2); ctx.fill();
        
        ctx.restore();
        ctx.shadowBlur = 0;
    });

    // 4. PIER & FISHER
    ctx.fillStyle = '#5D4037';
    ctx.fillRect(0, 380, 250, 40); // Deck
    ctx.fillRect(40, 420, 20, H - 420); // Post 1
    ctx.fillRect(180, 420, 20, H - 420); // Post 2

    // Fisher
    ctx.fillStyle = '#333';
    ctx.fillRect(100, 310, 35, 75); // Body
    ctx.beginPath(); ctx.arc(117, 290, 18, 0, Math.PI * 2); ctx.fill(); // Head
    ctx.fillStyle = '#555';
    ctx.fillRect(95, 275, 45, 5); // Hat brim

    // Rod (Bent)
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(110, 330);
    const rodBend = state.tension ? state.tension * 0.5 : 0;
    ctx.quadraticCurveTo(180, 220 - rodBend, 350 + (state.castPower || 0) * 2, 330 + rodBend);
    ctx.stroke();

    // Line & Bobber
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(350 + (state.castPower || 0) * 2, 330 + rodBend);
    ctx.lineTo(state.bobber.x, state.bobber.y);
    ctx.stroke();

    // Under water line
    ctx.beginPath();
    ctx.moveTo(state.bobber.x, state.bobber.y);
    ctx.lineTo(state.hook.x, state.hook.y);
    ctx.stroke();

    // Bobber
    ctx.fillStyle = '#FF0000';
    ctx.beginPath(); ctx.arc(state.bobber.x, state.bobber.y, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(state.bobber.x, state.bobber.y - 4, 8, 0, Math.PI); ctx.fill();

    // Splash Rings
    if (state.splash) {
        ctx.strokeStyle = 'rgba(255, 255, 255, ' + state.splash.alpha + ')';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(state.splash.x, 400, state.splash.r, state.splash.r/3, 0, 0, Math.PI*2); ctx.stroke();
    }
}
