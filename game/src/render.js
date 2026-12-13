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
    const timeRatio = (state.dayMinutes - 360) / 780;
    const sunX = W * timeRatio;
    const sunY = 150 - Math.sin(timeRatio * Math.PI) * 100;
    ctx.fillStyle = state.timePhase === 'DUSK' ? '#FFD700' : '#FFF5EE';
    ctx.shadowBlur = 20;
    ctx.shadowColor = ctx.fillStyle;
    ctx.beginPath(); ctx.arc(sunX, sunY, 40, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;

    // Clouds & Shadows
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    const clouds = [ {x:200, y:100}, {x:500, y:80}, {x:900, y:120} ];
    clouds.forEach(c => {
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

    // Cloud Shadows on water
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    clouds.forEach(c => {
        ctx.beginPath();
        ctx.ellipse(c.x, 405, 100, 10, 0, 0, Math.PI * 2);
        ctx.fill();
    });

    // Sparkle Highlights
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    for (let i = 0; i < 20; i++) {
        const sx = (state.ticks * 2 + i * 137) % W;
        const sy = 400 + (i * 23) % 20;
        ctx.fillRect(sx, sy, 4, 2);
    }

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
        ctx.beginPath();
        ctx.moveTo(i, H);
        ctx.quadraticCurveTo(i + 10, H - 50, i, H - 100);
        ctx.quadraticCurveTo(i - 10, H - 150, i, H - 200);
        ctx.lineWidth = 8; ctx.strokeStyle = '#0F4D0F'; ctx.stroke();
        ctx.fillStyle = '#333';
        ctx.beginPath(); ctx.ellipse(i + 50, H - 20, 40, 20, 0, 0, Math.PI * 2); ctx.fill();
    }

    // 3. FISH (7 Species)
    const species = [
        { name: 'Minnow', color: '#C0C0C0', w: 12, h: 4 },
        { name: 'Sunperch', color: '#FF4500', w: 25, h: 18 },
        { name: 'Pike', color: '#2E8B57', w: 50, h: 10 },
        { name: 'Catfish', color: '#8B4513', w: 40, h: 16 },
        { name: 'Koi', color: '#FFD700', w: 35, h: 22, glow: true },
        { name: 'Tang', color: '#1E90FF', w: 22, h: 14 },
        { name: 'Snapper', color: '#DC143C', w: 28, h: 20 }
    ];

    state.fish.forEach((f, idx) => {
        const s = species[idx % species.length];
        ctx.save();
        ctx.translate(f.x, f.y);
        if (f.vx < 0) ctx.scale(-1, 1);
        if (s.glow) { ctx.shadowBlur = 15; ctx.shadowColor = s.color; }
        ctx.fillStyle = s.color;
        ctx.beginPath(); ctx.ellipse(0, 0, s.w, s.h, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-s.w, 0); ctx.lineTo(-s.w - 12, -s.h); ctx.lineTo(-s.w - 12, s.h); ctx.fill();
        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.arc(s.w * 0.6, -s.h * 0.3, 2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        ctx.shadowBlur = 0;
    });

    // 4. PIER & FISHER DETAIL
    ctx.fillStyle = '#5D4037';
    ctx.fillRect(0, 380, 250, 40); // Deck
    ctx.fillRect(40, 420, 20, H - 420);
    ctx.fillRect(180, 420, 20, H - 420);

    // Fisher Figure
    const fx = 100, fy = 310;
    ctx.fillStyle = '#FFDAB9'; // Face
    ctx.beginPath(); ctx.arc(fx + 17, fy - 20, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#000'; // Eye
    ctx.fillRect(fx + 22, fy - 22, 3, 3);
    ctx.fillStyle = '#FFC107'; // Yellow Jacket
    ctx.fillRect(fx, fy, 35, 75);
    ctx.fillStyle = '#5D4037'; // Hat
    ctx.fillRect(fx - 5, fy - 35, 45, 5); // Brim
    ctx.fillRect(fx + 5, fy - 45, 25, 10); // Cap
    // Arms
    ctx.strokeStyle = '#FFC107';
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(fx + 30, fy + 20); ctx.lineTo(fx + 60, fy + 30); ctx.stroke();
    // Bucket with fish
    ctx.fillStyle = '#9E9E9E';
    ctx.fillRect(fx - 40, fy + 45, 30, 30);
    ctx.fillStyle = '#C0C0C0';
    ctx.beginPath(); ctx.ellipse(fx - 25, fy + 50, 10, 4, -Math.PI/4, 0, Math.PI*2); ctx.fill();

    // Rod & Line
    ctx.strokeStyle = '#222'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(fx + 60, fy + 30);
    const rodBend = state.tension ? state.tension * 0.5 : 0;
    ctx.quadraticCurveTo(180, 220 - rodBend, 350 + (state.castPower || 0) * 2, 330 + rodBend);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)'; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(350 + (state.castPower || 0) * 2, 330 + rodBend);
    ctx.lineTo(state.bobber.x, state.bobber.y);
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(state.bobber.x, state.bobber.y); ctx.lineTo(state.hook.x, state.hook.y); ctx.stroke();

    // Bobber
    ctx.fillStyle = '#FF0000'; ctx.beginPath(); ctx.arc(state.bobber.x, state.bobber.y, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(state.bobber.x, state.bobber.y - 4, 8, 0, Math.PI); ctx.fill();

    // Bite '!' & Ripples
    if (state.biteMarker) {
        ctx.fillStyle = '#FFEB3B';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('!', state.bobber.x, state.bobber.y - 40);
        ctx.textAlign = 'left';
        // Ripple
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(state.bobber.x, 400, 30 + (state.ticks % 20), 10 + (state.ticks % 20)/3, 0, 0, Math.PI*2); ctx.stroke();
    }
}
