export function drawScene(ctx, state, W, H) {
    // 1. SKY & ATMOSPHERE
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 400);
    if (state.timePhase === 'DAWN') {
        skyGrad.addColorStop(0, '#FFC5A1');
        skyGrad.addColorStop(0.5, '#FFE5C8');
        skyGrad.addColorStop(1, '#98D8EE');
    } else if (state.timePhase === 'NOON') {
        skyGrad.addColorStop(0, '#5C9CE6');
        skyGrad.addColorStop(1, '#EAF9FA');
    } else {
        skyGrad.addColorStop(0, '#3A4F65');
        skyGrad.addColorStop(0.5, '#D95338');
        skyGrad.addColorStop(1, '#FFB347');
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, 400);

    // Sun / Moon with radial glow
    const timeRatio = (state.dayMinutes - 360) / 780;
    const sunX = W * Math.max(0.05, Math.min(0.95, timeRatio));
    const sunY = 150 - Math.sin(timeRatio * Math.PI) * 110;
    
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 100);
    sunGlow.addColorStop(0, state.timePhase === 'DUSK' ? 'rgba(255, 225, 100, 0.9)' : 'rgba(255, 255, 240, 0.95)');
    sunGlow.addColorStop(1, 'rgba(255, 160, 50, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath(); ctx.arc(sunX, sunY, 100, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = state.timePhase === 'DUSK' ? '#FFE873' : '#FFFAEE';
    ctx.beginPath(); ctx.arc(sunX, sunY, 40, 0, Math.PI * 2); ctx.fill();

    // Birds in sky
    ctx.strokeStyle = state.timePhase === 'DUSK' ? '#2C2C2C' : '#444';
    ctx.lineWidth = 2;
    const birdOffsets = [ {x: 230, y: 100}, {x: 260, y: 88}, {x: 290, y: 96}, {x: 820, y: 75}, {x: 855, y: 64} ];
    birdOffsets.forEach(b => {
        ctx.beginPath();
        ctx.moveTo(b.x - 14, b.y + 7);
        ctx.quadraticCurveTo(b.x - 5, b.y - 7, b.x, b.y);
        ctx.quadraticCurveTo(b.x + 5, b.y - 7, b.x + 14, b.y + 7);
        ctx.stroke();
    });

    // Clouds
    ctx.fillStyle = state.timePhase === 'DUSK' ? 'rgba(255, 220, 180, 0.75)' : 'rgba(255, 255, 255, 0.8)';
    const clouds = [ {x:170, y:115}, {x:530, y:105}, {x:970, y:125} ];
    clouds.forEach(c => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, 28, 0, Math.PI*2);
        ctx.arc(c.x+35, c.y-15, 35, 0, Math.PI*2);
        ctx.arc(c.x+68, c.y, 28, 0, Math.PI*2);
        ctx.fill();
    });

    // Layered Hills with Pine Trees on far ridge
    ctx.fillStyle = '#1E3C2B';
    ctx.beginPath();
    ctx.moveTo(0, 310);
    ctx.bezierCurveTo(200, 200, 450, 280, 700, 290);
    ctx.bezierCurveTo(1000, 200, 1150, 280, W, 300);
    ctx.lineTo(W, 400); ctx.lineTo(0, 400); ctx.fill();

    ctx.fillStyle = '#122419';
    for (let px = 35; px < W; px += 70) {
        ctx.beginPath();
        ctx.moveTo(px, 290);
        ctx.lineTo(px - 11, 315);
        ctx.lineTo(px + 11, 315);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(px, 275);
        ctx.lineTo(px - 13, 302);
        ctx.lineTo(px + 13, 302);
        ctx.fill();
    }

    ctx.fillStyle = '#2C4F31';
    ctx.beginPath();
    ctx.moveTo(0, 340);
    ctx.bezierCurveTo(350, 260, 700, 370, W, 330);
    ctx.lineTo(W, 400); ctx.lineTo(0, 400); ctx.fill();

    // 2. WATER & UNDERWATER
    const waterGrad = ctx.createLinearGradient(0, 400, 0, H);
    waterGrad.addColorStop(0, '#00A8A8');
    waterGrad.addColorStop(0.4, '#006680');
    waterGrad.addColorStop(1, '#002B4D');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, 400, W, H - 400);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    clouds.forEach(c => {
        ctx.beginPath();
        ctx.ellipse(c.x + 30, 406, 110, 12, 0, 0, Math.PI * 2);
        ctx.fill();
    });

    // Bite marker
    if (state.biteTriggered) {
        const bx = state.bobberX;
        const by = state.bobberY;
        ctx.fillStyle = "#FFEB3B";
        ctx.font = "bold 60px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("!", bx, by - 30);
        ctx.strokeStyle = "#FFEB3B";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.beginPath(); ctx.arc(bx, by, 30 + Math.sin(state.ticks * 0.2) * 10, 0, Math.PI * 2); ctx.stroke();
        ctx.textAlign = "left";
    }
    // Bite marker
    if (state.biteTriggered) {
        const bx = state.bobberX;
        const by = state.bobberY;
        ctx.fillStyle = "#FFEB3B";
        ctx.font = "bold 60px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("!", bx, by - 30);
        ctx.strokeStyle = "#FFEB3B";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.beginPath(); ctx.arc(bx, by, 30 + Math.sin(state.ticks * 0.2) * 10, 0, Math.PI * 2); ctx.stroke();
        ctx.textAlign = "left";
    }
    // Rising bubbles & caustic sparkles
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    for (let i = 0; i < 45; i++) {
        const sx = (state.ticks * 2 + i * 83) % W;
        const sy = 402 + ((i * 19 + state.ticks) % 290);
        const radius = (i % 3 === 0) ? 3 : 1.5;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
    }

    for (let i = 0; i < 25; i++) {
        const gx = (sunX + ((i * 43 + state.ticks * 0.5) % 200) - 100 + W) % W;
        const gy = 405 + (i * 17) % 70;
        ctx.fillStyle = (i % 2 === 0) ? 'rgba(255, 255, 230, 0.9)' : 'rgba(210, 255, 255, 0.7)';
        ctx.fillRect(gx, gy, 5, 2);
    }

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 30;
    for (let i = 0; i < 14; i++) {
        const cx = i * 110 + (Math.sin(state.ticks * 0.015 + i) * 25);
        ctx.beginPath();
        ctx.moveTo(cx, 400);
        ctx.lineTo(cx - 90, H);
        ctx.stroke();
    }

    // Reeds & cattails at water edges
    [30, 70, 1150, 1200, 1240].forEach((rx, idx) => {
        const height = 130 + (idx % 3) * 25;
        ctx.strokeStyle = '#346B3E';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(rx, 420);
        ctx.quadraticCurveTo(rx + (idx % 2 === 0 ? 12 : -12), 420 - height * 0.6, rx + (idx % 3 === 0 ? 18 : -18), 420 - height);
        ctx.stroke();
        if (idx % 2 === 0) {
            ctx.fillStyle = '#6B4226';
            ctx.beginPath();
            ctx.ellipse(rx + 6, 420 - height + 16, 6, 18, 0.1, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    ctx.fillStyle = '#1F3B27';
    for (let i = 80; i < W; i += 220) {
        ctx.beginPath();
        ctx.moveTo(i, H);
        ctx.bezierCurveTo(i + 25, H - 110, i - 25, H - 240, i + 10, H - 320);
        ctx.lineWidth = 7; ctx.strokeStyle = '#2E6E3F'; ctx.stroke();

        ctx.fillStyle = '#444';
        ctx.beginPath(); ctx.ellipse(i + 60, H - 25, 48, 24, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#666';
        ctx.beginPath(); ctx.ellipse(i + 50, H - 32, 26, 13, -0.2, 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = '#33291C';
    ctx.fillRect(0, H - 15, W, 15);
    ctx.fillStyle = '#554631';
    for (let p = 20; p < W; p += 45) {
        ctx.beginPath(); ctx.arc(p, H - 8, 4 + (p % 5), 0, Math.PI * 2); ctx.fill();
    }

        // 3. DETAILED FISH IN WATER (with species pill labels for EVERY decorative fish)
    const speciesDefs = [
        { name: 'MINNOW', color: '#D0D0D0', belly: '#F0F0F0', w: 20, h: 8 },
        { name: 'SUNPERCH', color: '#FF5722', belly: '#FFB74D', w: 30, h: 22, bars: true },
        { name: 'PIKE', color: '#388E3C', belly: '#A5D6A7', w: 55, h: 11, spots: true },
        { name: 'CATFISH', color: '#8D5524', belly: '#E0AC69', w: 42, h: 18, barbels: true },
        { name: 'GOLDEN KOI', color: '#FFC107', belly: '#FFFDE7', w: 40, h: 26, koiPatches: true, glow: true },
        { name: 'TANG', color: '#2196F3', belly: '#90CAF9', w: 26, h: 20 },
        { name: 'SNAPPER', color: '#E53935', belly: '#FF8A80', w: 30, h: 22 }
    ];

    if (state.fish) {
        state.fish.forEach((f, idx) => {
            const def = speciesDefs[idx % speciesDefs.length];
            ctx.save();
            ctx.translate(f.x, f.y);
            if (f.vx < 0) ctx.scale(-1, 1);

            if (def.glow) {
                ctx.shadowBlur = 16;
                ctx.shadowColor = '#FFD700';
            }

            // Sleek bezier fish body
            ctx.fillStyle = def.color;
            ctx.beginPath();
            ctx.moveTo(def.w, 0);
            ctx.bezierCurveTo(def.w * 0.7, -def.h * 1.2, -def.w * 0.4, -def.h * 1.3, -def.w, 0);
            ctx.bezierCurveTo(-def.w * 0.4, def.h * 1.3, def.w * 0.7, def.h * 1.2, def.w, 0);
            ctx.fill();

            // Belly highlight
            ctx.fillStyle = def.belly;
            ctx.beginPath();
            ctx.moveTo(def.w * 0.6, 0);
            ctx.bezierCurveTo(def.w * 0.3, def.h * 0.3, -def.w * 0.3, def.h * 0.4, -def.w * 0.7, 0);
            ctx.bezierCurveTo(-def.w * 0.3, def.h * 1.1, def.w * 0.4, def.h * 1.0, def.w * 0.6, 0);
            ctx.fill();

            // Species specific markings
            if (def.bars) {
                ctx.fillStyle = '#BF360C';
                ctx.fillRect(-4, -def.h * 0.8, 4, def.h * 1.6);
                ctx.fillRect(8, -def.h * 0.7, 4, def.h * 1.4);
            }
            if (def.spots) {
                ctx.fillStyle = '#1B5E20';
                ctx.beginPath(); ctx.arc(-10, -3, 2, 0, Math.PI*2); ctx.fill();
                ctx.beginPath(); ctx.arc(12, 2, 2, 0, Math.PI*2); ctx.fill();
                ctx.beginPath(); ctx.arc(2, -2, 2, 0, Math.PI*2); ctx.fill();
            }
            if (def.koiPatches) {
                ctx.fillStyle = '#D32F2F';
                ctx.beginPath(); ctx.ellipse(-4, -2, 15, 9, 0.2, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#FFF';
                ctx.beginPath(); ctx.ellipse(10, 2, 8, 5, 0, 0, Math.PI * 2); ctx.fill();
            }
            if (def.barbels) {
                ctx.strokeStyle = '#3E2723'; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.moveTo(def.w * 0.8, 2); ctx.quadraticCurveTo(def.w + 12, 8, def.w + 18, 12); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(def.w * 0.8, 4); ctx.quadraticCurveTo(def.w + 12, 14, def.w + 20, 20); ctx.stroke();
            }

            // Forked tail fin
            ctx.fillStyle = def.color;
            ctx.beginPath();
            ctx.moveTo(-def.w, 0);
            ctx.lineTo(-def.w - 18, -def.h * 1.3);
            ctx.lineTo(-def.w - 10, -def.h * 0.3);
            ctx.lineTo(-def.w - 22, 0);
            ctx.lineTo(-def.w - 10, def.h * 0.3);
            ctx.lineTo(-def.w - 18, def.h * 1.3);
            ctx.closePath();
            ctx.fill();

            // Dorsal fin
            ctx.beginPath();
            ctx.moveTo(-4, -def.h * 1.1);
            ctx.lineTo(6, -def.h * 1.7);
            ctx.lineTo(14, -def.h * 1.0);
            ctx.fill();

            // Pectoral fin
            ctx.fillStyle = def.belly;
            ctx.beginPath();
            ctx.ellipse(2, def.h * 0.3, 7, 4, 0.5, 0, Math.PI * 2);
            ctx.fill();

            // Gill curve
            ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(def.w * 0.4, 0, def.h * 0.7, -Math.PI * 0.4, Math.PI * 0.4);
            ctx.stroke();

            // Lateral line
            ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-def.w * 0.6, 0);
            ctx.lineTo(def.w * 0.4, 0);
            ctx.stroke();

            // Eye with highlight
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(def.w * 0.6, -def.h * 0.3, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FFF';
            ctx.beginPath();
            ctx.arc(def.w * 0.62, -def.h * 0.33, 1.2, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
            ctx.shadowBlur = 0;

            // Species label pill for EVERY visible fish
            ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
            ctx.fillRect(f.x - 42, f.y + 26, 84, 18);
            ctx.strokeStyle = 'rgba(255, 215, 0, 0.7)';
            ctx.lineWidth = 1;
            ctx.strokeRect(f.x - 42, f.y + 26, 84, 18);

            ctx.fillStyle = '#FFD700';
            ctx.font = 'bold 10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(def.name, f.x, f.y + 39);
            ctx.textAlign = 'left';
        });
    }

    // 4. PIER, LARGE FISHER (~140px tall), EQUIPMENT, BUCKET, LANTERN
    ctx.fillStyle = '#8B5A2B';
    ctx.fillRect(0, 365, 420, 35);
    ctx.fillStyle = '#5C3A21';
    for (let d = 15; d < 420; d += 30) {
        ctx.fillRect(d, 365, 3, 35);
    }
    ctx.fillStyle = '#3D2314';
    [60, 180, 300, 400].forEach(bx => {
        ctx.fillRect(bx, 400, 18, 90);
    });

    // Lantern post
    const lanternX = 360;
    const lanternY = 365;
    ctx.fillStyle = '#2C2C2C';
    ctx.fillRect(lanternX - 4, lanternY - 75, 8, 75);
    ctx.fillStyle = '#111';
    ctx.fillRect(lanternX - 12, lanternY - 84, 24, 10);
    
    const lampGlow = ctx.createRadialGradient(lanternX, lanternY - 70, 5, lanternX, lanternY - 70, 85);
    lampGlow.addColorStop(0, 'rgba(255, 210, 60, 0.95)');
    lampGlow.addColorStop(1, 'rgba(255, 140, 0, 0)');
    ctx.fillStyle = lampGlow;
    ctx.beginPath(); ctx.arc(lanternX, lanternY - 70, 85, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#FFF59D';
    ctx.beginPath(); ctx.arc(lanternX, lanternY - 70, 10, 0, Math.PI * 2); ctx.fill();

    // Bucket with caught fish
    const bucketX = 110;
    const bucketY = 365;
    ctx.fillStyle = '#777';
    ctx.beginPath();
    ctx.moveTo(bucketX - 18, bucketY - 30);
    ctx.lineTo(bucketX + 18, bucketY - 30);
    ctx.lineTo(bucketX + 14, bucketY);
    ctx.lineTo(bucketX - 14, bucketY);
    ctx.fill();
    ctx.fillStyle = '#FF5722';
    ctx.beginPath(); ctx.ellipse(bucketX - 4, bucketY - 34, 10, 5, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#388E3C';
    ctx.beginPath(); ctx.ellipse(bucketX + 6, bucketY - 36, 11, 5, 0.3, 0, Math.PI * 2); ctx.fill();

    // LARGE FISHER (~140px tall, sitting on pier at x=220, y=365)
    const fisherX = 220;
    const fisherY = 365;
    
    ctx.fillStyle = '#1A1A1A';
    ctx.fillRect(fisherX - 28, fisherY - 24, 26, 24);
    ctx.fillRect(fisherX + 2, fisherY - 24, 26, 24);
    
    ctx.fillStyle = '#F1C40F';
    ctx.fillRect(fisherX - 24, fisherY - 96, 48, 72);
    ctx.fillStyle = '#D4AC0D';
    ctx.fillRect(fisherX - 3, fisherY - 96, 6, 72);
    ctx.fillRect(fisherX - 16, fisherY - 72, 32, 5);

    ctx.fillStyle = '#E67E22';
    ctx.fillRect(fisherX - 22, fisherY - 104, 44, 12);

    ctx.fillStyle = '#F5D0B1';
    ctx.beginPath(); ctx.arc(fisherX, fisherY - 124, 18, 0, Math.PI * 2); ctx.fill();
    
    ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.arc(fisherX + 6, fisherY - 128, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#000'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(fisherX + 5, fisherY - 117, 7, 0, Math.PI); ctx.stroke();

    ctx.fillStyle = '#E67E22';
    ctx.beginPath();
    ctx.arc(fisherX, fisherY - 132, 20, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(fisherX - 24, fisherY - 140, 48, 7);

    ctx.fillStyle = '#F1C40F';
    ctx.fillRect(fisherX - 16, fisherY - 88, 48, 16);

    // STRAIGHT FISHING ROD & LINE
    const rodStartX = fisherX + 22;
    const rodStartY = fisherY - 82;
    const rodTipX = fisherX + 380;
    const rodTipY = fisherY - 170;

    ctx.strokeStyle = '#3E2723';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(rodStartX, rodStartY);
    ctx.lineTo(rodTipX, rodTipY);
    ctx.stroke();

    const bobberX = state.bobber && state.bobber.x ? state.bobber.x : (W / 2 + 70);
    const bobberY = state.bobber && state.bobber.y ? state.bobber.y : 430;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(rodTipX, rodTipY);
    ctx.quadraticCurveTo((rodTipX + bobberX) / 2, rodTipY + 90, bobberX, bobberY);
    ctx.stroke();

    ctx.fillStyle = '#E53935';
    ctx.beginPath(); ctx.arc(bobberX, bobberY, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF';
    ctx.beginPath(); ctx.arc(bobberX, bobberY - 3, 9, Math.PI, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.lineWidth = 1.5;
    const ringRadius = (state.ticks * 2) % 30;
    ctx.beginPath();
    ctx.arc(bobberX, bobberY, ringRadius, 0, Math.PI * 2);
    ctx.stroke();

    if (state.biteMarker || state.mode === 'REELING') {
        ctx.fillStyle = 'rgba(255, 215, 0, 0.9)';
        ctx.save();
        ctx.translate(bobberX + 18, bobberY + 28);
        ctx.rotate(0.35);
        ctx.beginPath(); ctx.ellipse(0, 0, 24, 11, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-24, 0); ctx.lineTo(-38, -9); ctx.lineTo(-32, 0); ctx.lineTo(-38, 9); ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('!', bobberX, bobberY - 22);
        ctx.textAlign = 'left';
    }

    // CAST POWER METER (Vertical/arc meter beside fisher in play shot labeled CAST with green sweet zone + marker)
    const meterX = fisherX - 60;
    const meterY = fisherY - 110;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(meterX - 12, meterY - 55, 30, 95);
    ctx.strokeStyle = '#FFD700'; ctx.lineWidth = 1.5;
    ctx.strokeRect(meterX - 12, meterY - 55, 30, 95);

    // Track
    ctx.fillStyle = '#333';
    ctx.fillRect(meterX, meterY - 45, 6, 75);
    // Green sweet zone
    ctx.fillStyle = '#00C853';
    ctx.fillRect(meterX, meterY - 10, 6, 25);

    // Marker (animated or fixed state value)
    const powerVal = state.castPower !== undefined ? state.castPower : 70;
    const markerY = (meterY + 30) - (powerVal / 100) * 75;
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(meterX + 3, markerY, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CAST', meterX + 3, meterY - 47);
    ctx.textAlign = 'left';

    const rightEdgeX = W - 55;
    const depths = [ {m: '1m', y: 460}, {m: '2m', y: 540}, {m: '3m', y: 620} ];
    depths.forEach(d => {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.fillRect(rightEdgeX - 5, d.y - 12, 50, 24);
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.6)';
        ctx.lineWidth = 1;
        ctx.strokeRect(rightEdgeX - 5, d.y - 12, 50, 24);

        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(d.m, rightEdgeX + 6, d.y + 4);
    });
}
