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

    // Sun with radial glow
    const timeRatio = (state.dayMinutes - 360) / 780;
    const sunX = W * timeRatio;
    const sunY = 150 - Math.sin(timeRatio * Math.PI) * 100;
    
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 80);
    sunGlow.addColorStop(0, state.timePhase === 'DUSK' ? 'rgba(255, 215, 0, 0.8)' : 'rgba(255, 255, 220, 0.9)');
    sunGlow.addColorStop(1, 'rgba(255, 140, 0, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath(); ctx.arc(sunX, sunY, 80, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = state.timePhase === 'DUSK' ? '#FFD700' : '#FFF5EE';
    ctx.beginPath(); ctx.arc(sunX, sunY, 35, 0, Math.PI * 2); ctx.fill();

    // Clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    const clouds = [ {x:200, y:90}, {x:550, y:70}, {x:950, y:110} ];
    clouds.forEach(c => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, 22, 0, Math.PI*2);
        ctx.arc(c.x+28, c.y-12, 28, 0, Math.PI*2);
        ctx.arc(c.x+55, c.y, 22, 0, Math.PI*2);
        ctx.fill();
    });

    // Layered Hills with Pine Trees on far ridge
    ctx.fillStyle = '#1E382B';
    ctx.beginPath();
    ctx.moveTo(0, 310);
    ctx.bezierCurveTo(200, 200, 450, 280, 700, 290);
    ctx.bezierCurveTo(1000, 200, 1150, 280, W, 300);
    ctx.lineTo(W, 400); ctx.lineTo(0, 400); ctx.fill();

    ctx.fillStyle = '#112218';
    for (let px = 40; px < W; px += 75) {
        ctx.beginPath();
        ctx.moveTo(px, 290);
        ctx.lineTo(px - 10, 315);
        ctx.lineTo(px + 10, 315);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(px, 275);
        ctx.lineTo(px - 12, 300);
        ctx.lineTo(px + 12, 300);
        ctx.fill();
    }

    ctx.fillStyle = '#2D4B2D';
    ctx.beginPath();
    ctx.moveTo(0, 340);
    ctx.bezierCurveTo(350, 260, 700, 370, W, 330);
    ctx.lineTo(W, 400); ctx.lineTo(0, 400); ctx.fill();

    // 2. WATER & UNDERWATER
    const waterGrad = ctx.createLinearGradient(0, 400, 0, H);
    waterGrad.addColorStop(0, '#008B8B');
    waterGrad.addColorStop(0.5, '#004D66');
    waterGrad.addColorStop(1, '#001429');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, 400, W, H - 400);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    clouds.forEach(c => {
        ctx.beginPath();
        ctx.ellipse(c.x + 30, 406, 110, 12, 0, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    for (let i = 0; i < 35; i++) {
        const sx = (state.ticks * 3 + i * 97) % W;
        const sy = 402 + (i * 17) % 25;
        const width = (i % 3 === 0) ? 6 : 3;
        ctx.fillRect(sx, sy, width, 2);
    }
    for (let i = 0; i < 20; i++) {
        const gx = sunX + ((i * 37) % 120) - 60;
        const gy = 405 + (i * 21) % 180;
        ctx.fillStyle = (i % 2 === 0) ? 'rgba(255, 255, 200, 0.8)' : 'rgba(255, 255, 255, 0.5)';
        ctx.fillRect(gx, gy, 4, 2);
    }

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 25;
    for (let i = 0; i < 12; i++) {
        const cx = i * 130 + (Math.sin(state.ticks * 0.02 + i) * 20);
        ctx.beginPath();
        ctx.moveTo(cx, 400);
        ctx.lineTo(cx - 80, H);
        ctx.stroke();
    }

    ctx.fillStyle = '#1A3322';
    for (let i = 80; i < W; i += 220) {
        ctx.beginPath();
        ctx.moveTo(i, H);
        ctx.bezierCurveTo(i + 20, H - 100, i - 20, H - 220, i + 10, H - 300);
        ctx.lineWidth = 6; ctx.strokeStyle = '#225533'; ctx.stroke();

        ctx.fillStyle = '#3A3A3A';
        ctx.beginPath(); ctx.ellipse(i + 60, H - 25, 45, 22, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#5A5A5A';
        ctx.beginPath(); ctx.ellipse(i + 50, H - 32, 25, 12, -0.2, 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = '#2B2318';
    ctx.fillRect(0, H - 15, W, 15);
    ctx.fillStyle = '#4A3D2A';
    for (let p = 20; p < W; p += 45) {
        ctx.beginPath(); ctx.arc(p, H - 8, 4 + (p % 5), 0, Math.PI * 2); ctx.fill();
    }

    // 3. DETAILED FISH
    const speciesDefs = [
        { name: 'Minnow', color: '#C0C0C0', belly: '#E0E0E0', w: 16, h: 6 },
        { name: 'Sunperch', color: '#FF4500', belly: '#FFA500', w: 26, h: 20, stripes: true },
        { name: 'Pike', color: '#2E8B57', belly: '#8FBC8F', w: 48, h: 9, spots: true },
        { name: 'Catfish', color: '#8B4513', belly: '#D2B48C', w: 38, h: 16, barbels: true },
        { name: 'Koi', color: '#FFD700', belly: '#FFF8DC', w: 36, h: 24, koiPatches: true, glow: true },
        { name: 'Tang', color: '#1E90FF', belly: '#87CEFA', w: 22, h: 16, round: true },
        { name: 'Snapper', color: '#DC143C', belly: '#FA8072', w: 30, h: 20 }
    ];

    state.fish.forEach((f, idx) => {
        const s = speciesDefs[idx % speciesDefs.length];
        ctx.save();
        ctx.translate(f.x, f.y);
        if (f.vx < 0) ctx.scale(-1, 1);
        if (s.glow) { ctx.shadowBlur = 18; ctx.shadowColor = s.color; }

        const bodyGrad = ctx.createLinearGradient(0, -s.h, 0, s.h);
        bodyGrad.addColorStop(0, s.color);
        bodyGrad.addColorStop(1, s.belly || s.color);
        ctx.fillStyle = bodyGrad;

        ctx.beginPath();
        ctx.moveTo(s.w, 0);
        ctx.bezierCurveTo(s.w * 0.5, -s.h * 1.1, -s.w * 0.5, -s.h * 0.8, -s.w, -s.h * 0.3);
        ctx.lineTo(-s.w - 14, -s.h * 0.8);
        ctx.lineTo(-s.w - 6, 0);
        ctx.lineTo(-s.w - 14, s.h * 0.8);
        ctx.lineTo(-s.w, s.h * 0.3);
        ctx.bezierCurveTo(-s.w * 0.5, s.h * 0.8, s.w * 0.5, s.h * 1.1, s.w, 0);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.moveTo(-s.w * 0.2, -s.h * 0.9);
        ctx.lineTo(s.w * 0.1, -s.h * 1.5);
        ctx.lineTo(s.w * 0.4, -s.h * 0.9);
        ctx.fill();

        ctx.fillStyle = s.belly || s.color;
        ctx.beginPath();
        ctx.moveTo(s.w * 0.2, 0);
        ctx.lineTo(s.w * 0.0, s.h * 0.6);
        ctx.lineTo(s.w * 0.4, s.h * 0.4);
        ctx.fill();

        if (s.stripes) {
            ctx.strokeStyle = '#8B0000';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, -s.h * 0.6); ctx.lineTo(0, s.h * 0.6);
            ctx.moveTo(-s.w * 0.3, -s.h * 0.6); ctx.lineTo(-s.w * 0.3, s.h * 0.6);
            ctx.stroke();
        } else if (s.spots) {
            ctx.fillStyle = '#145A32';
            ctx.beginPath();
            ctx.arc(-s.w * 0.2, -s.h * 0.2, 2, 0, Math.PI*2);
            ctx.arc(s.w * 0.2, 0, 2.5, 0, Math.PI*2);
            ctx.arc(-s.w * 0.5, s.h * 0.2, 2, 0, Math.PI*2);
            ctx.fill();
        } else if (s.koiPatches) {
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.ellipse(-s.w * 0.2, 0, s.w * 0.3, s.h * 0.6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.moveTo(-s.w, 0);
            ctx.quadraticCurveTo(-s.w - 25, -s.h * 1.5, -s.w - 35, -s.h * 0.5);
            ctx.lineTo(-s.w - 20, 0);
            ctx.fill();
            ctx.strokeStyle = '#FFF';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(s.w, s.h * 0.2); ctx.lineTo(s.w + 8, s.h * 0.6);
            ctx.stroke();
        }

        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.arc(s.w * 0.55, -s.h * 0.25, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF';
        ctx.beginPath(); ctx.arc(s.w * 0.58, -s.h * 0.3, 1, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = 'rgba(0,0,0,0.25)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(s.w * 0.2, 0, s.h * 0.7, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.stroke();

        ctx.restore();
        ctx.shadowBlur = 0;
    });

    // 4. PIER & FISHER DETAIL
    ctx.fillStyle = '#6D4C41';
    ctx.fillRect(0, 375, 285, 45);
    ctx.strokeStyle = '#3E2723';
    ctx.lineWidth = 2;
    for (let px = 0; px < 285; px += 25) {
        ctx.beginPath(); ctx.moveTo(px, 375); ctx.lineTo(px, 420); ctx.stroke();
    }
    ctx.fillStyle = '#4E342E';
    ctx.fillRect(50, 420, 18, H - 420);
    ctx.fillRect(200, 420, 18, H - 420);
    ctx.strokeStyle = '#3E2723';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(68, 480); ctx.lineTo(200, 560);
    ctx.moveTo(68, 560); ctx.lineTo(200, 480);
    ctx.stroke();
    ctx.strokeStyle = '#D7CCC8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(59, 440, 10, 0, Math.PI * 1.5);
    ctx.stroke();

    // Fisher Figure (Prominent, yellow rain jacket + hat, boots, bucket with fish tail, tackle box)
    const fx = 110, fy = 300;
    
    // Bucket with fish tail
    ctx.fillStyle = '#78909C';
    ctx.fillRect(fx - 55, fy + 45, 24, 30);
    ctx.fillStyle = '#FF7043';
    ctx.beginPath();
    ctx.moveTo(fx - 43, fy + 45);
    ctx.lineTo(fx - 52, fy + 30);
    ctx.lineTo(fx - 34, fy + 30);
    ctx.fill();

    // Tackle box
    ctx.fillStyle = '#D32F2F';
    ctx.fillRect(fx + 40, fy + 52, 32, 20);
    ctx.fillStyle = '#FFF';
    ctx.fillRect(fx + 51, fy + 58, 10, 5);

    // Boots
    ctx.fillStyle = '#212121';
    ctx.fillRect(fx + 8, fy + 60, 16, 20);
    ctx.fillRect(fx + 28, fy + 60, 16, 20);

    // Yellow Rain Jacket / Body
    ctx.fillStyle = '#FFC107'; // Bright yellow rain jacket
    ctx.fillRect(fx + 6, fy + 2, 40, 60);
    ctx.fillStyle = '#FFA000'; // Jacket shading
    ctx.fillRect(fx + 26, fy + 2, 20, 60);
    // Jacket buttons
    ctx.fillStyle = '#333';
    ctx.fillRect(fx + 24, fy + 15, 4, 4);
    ctx.fillRect(fx + 24, fy + 30, 4, 4);
    ctx.fillRect(fx + 24, fy + 45, 4, 4);

    // Head & Hat
    ctx.fillStyle = '#FFDAB9'; // Face
    ctx.beginPath(); ctx.arc(fx + 26, fy - 14, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#E65100'; // Hat crown (matching yellow jacket theme or orange rain hat)
    ctx.fillRect(fx + 10, fy - 36, 32, 16);
    ctx.fillRect(fx + 2, fy - 20, 48, 6); // Hat brim

    // Fishing Rod & Line
    ctx.strokeStyle = '#3E2723';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(fx + 30, fy + 20);
    ctx.lineTo(fx + 130, fy - 90);
    ctx.stroke();

    if (state.bobber) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(fx + 130, fy - 90);
        ctx.lineTo(state.bobber.x, state.bobber.y);
        ctx.stroke();

        ctx.fillStyle = '#D32F2F';
        ctx.beginPath(); ctx.arc(state.bobber.x, state.bobber.y, 9, 0, Math.PI, true); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(state.bobber.x, state.bobber.y, 9, 0, Math.PI, false); ctx.fill();
        ctx.fillStyle = '#FFF';
        ctx.beginPath(); ctx.arc(state.bobber.x - 3, state.bobber.y - 3, 2, 0, Math.PI * 2); ctx.fill();

        if (state.biteMarker) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(state.bobber.x, state.bobber.y, 18 + ((state.ticks || 0) % 15), 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(state.bobber.x, state.bobber.y, 28 + ((state.ticks || 0) % 15), 0, Math.PI * 2);
            ctx.stroke();

            ctx.save();
            ctx.translate(state.bobber.x, state.bobber.y - 35);
            ctx.fillStyle = '#FF4500';
            ctx.beginPath();
            for (let b = 0; b < 8; b++) {
                const angle = (b / 8) * Math.PI * 2;
                const r = (b % 2 === 0) ? 18 : 12;
                const bx = Math.cos(angle) * r;
                const by = Math.sin(angle) * r;
                if (b === 0) ctx.moveTo(bx, by);
                else ctx.lineTo(bx, by);
            }
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#FFF';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.fillStyle = '#FFF';
            ctx.font = 'bold 22px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('!', 0, 0);
            ctx.restore();
        }
    }
}
