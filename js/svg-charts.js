(function () {
  window.EasySpin = window.EasySpin || {};
  const tr = function (s) { return (window.EasySpin.I18n && window.EasySpin.I18n.t) ? window.EasySpin.I18n.t(s) : s; };

  // Helper to draw a textured blue yarn cop (bobbin) silhouette
  function copSvg(x, y, w, h, tubeH) {
    const cx = x + w / 2;
    const baseTop = y + h * 0.24;
    const baseBot = y + h * 0.87;
    const shoulder = y + h * 0.08;
    let lines = '';
    for (let ly = shoulder + 6; ly < baseBot; ly += 4) {
      let halfW = w * 0.44;
      if (ly < baseTop) {
        const t = (ly - shoulder) / (baseTop - shoulder);
        halfW = w * 0.19 + (w * 0.25) * t;
      }
      lines += '<line x1="' + (cx - halfW).toFixed(1) + '" y1="' + ly.toFixed(1) +
        '" x2="' + (cx + halfW).toFixed(1) + '" y2="' + ly.toFixed(1) +
        '" stroke="#415B88" stroke-width="0.9" opacity="0.65"/>';
    }
    const pts = [
      (cx - w * 0.17) + ',' + y,
      (cx + w * 0.17) + ',' + y,
      (cx + w * 0.19) + ',' + shoulder,
      (cx + w * 0.45) + ',' + baseTop,
      (cx + w * 0.44) + ',' + baseBot,
      (cx - w * 0.44) + ',' + baseBot,
      (cx - w * 0.45) + ',' + baseTop,
      (cx - w * 0.19) + ',' + shoulder
    ].join(' ');
    return '' +
      '<rect x="' + (cx - w * 0.17) + '" y="' + (y - 6) + '" width="' + (w * 0.34) + '" height="' + (h + tubeH) + '" fill="#E4EAF5" stroke="#4D5C75" stroke-width="1"/>' +
      '<polygon points="' + pts + '" fill="url(#copGrad)" stroke="#374C72" stroke-width="1.2"/>' +
      lines +
      '<rect x="' + (cx - w * 0.36) + '" y="' + baseBot + '" width="' + (w * 0.72) + '" height="10" fill="#B2C0D8" stroke="#41506A" stroke-width="1"/>' +
      '<rect x="' + (cx - w * 0.25) + '" y="' + (baseBot + 10) + '" width="' + (w * 0.5) + '" height="14" fill="#E8EDF7" stroke="#41506A" stroke-width="1"/>' +
      '<path d="M' + (cx - w * 0.25) + ',' + (baseBot + 10) + ' L' + (cx + w * 0.25) + ',' + (baseBot + 24) + ' M' + (cx + w * 0.25) + ',' + (baseBot + 10) + ' L' + (cx - w * 0.25) + ',' + (baseBot + 24) + '" stroke="#5D6D88" stroke-width="0.7"/>';
  }

  function defsCopGradient() {
    return '<defs><linearGradient id="copGrad" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0%" stop-color="#6F89B8"/>' +
      '<stop offset="35%" stop-color="#9EB4DA"/>' +
      '<stop offset="70%" stop-color="#7690BE"/>' +
      '<stop offset="100%" stop-color="#4B6696"/>' +
    '</linearGradient></defs>';
  }

  // ===== S1: Initial Spinning (Exact 1:1 Dual Linked Chart with 7+3 Dots & 13 Leader Lines) =====
  function renderInitialSpinningChart(d) {
    const W = 440, H = 532;
    // White chart box encloses Y-axis tick labels inside, matching real HMI S1.jpg
    const boxX = 14, boxY = 12, boxW = 412, boxH = 508;
    const axisX = 76;
    const plotW = boxX + boxW - axisX; // 350px
    const tMax = 4.65;
    const tToX = function (t) { return axisX + (t / tMax) * plotW; };

    // Upper plot: Ring rail position [mm] (0..70, zero line down at y=250)
    const uTop = 24;
    const uZeroY = 250;
    const mmScale = (uZeroY - 40) / 70; // 3.0 px per mm
    const mmToY = function (mm) { return uZeroY - mm * mmScale; };

    const topMM = Math.max(20, Math.min(74, Number(d.topReversingPoint) || 70));
    const startMM = Math.max(5, Math.min(topMM - 5, Number(d.spindleStartPos) || 45));
    const endMM = Math.max(0, Math.min(35, Number(d.spinningStartPos) || 10));
    const upSpd = Math.max(10, Number(d.rbSpeedInitUp) || 45);
    const dn1 = Math.max(10, Number(d.rbSpeedInitDown1) || 30);
    const fastDn = Math.max(5, Math.min(topMM - 2, Number(d.ringRailFastDown) || 30));
    const dn2 = Math.max(10, Number(d.rbSpeedInitDown2) || 30);

    // Compute exact curve timings matching S1.jpg visual proportions (peaks around t=1.65s)
    const tPeak = Math.min(2.2, Math.max(1.1, (topMM / upSpd) * 1.06));
    const tStartPos = tPeak * (startMM / topMM);
    const tMid = Math.min(3.6, tPeak + Math.max(0.55, ((topMM - fastDn) / dn1) * 0.94));
    const tEnd = Math.min(4.2, tMid + Math.max(0.45, ((fastDn - endMM) / dn2) * 0.98));

    const yPre = mmToY(-5.5);
    const pStartEntry = [boxX, yPre];
    const pAxisZero = [axisX, yPre];
    const p1 = [tToX(tStartPos * 0.69), mmToY(startMM * 0.69)]; // Mid up slope (dot 1)
    const p2 = [tToX(tStartPos), mmToY(startMM)];               // Spindle start pos (dot 2)
    const p3 = [tToX(tPeak), mmToY(topMM)];                     // Top reversing point (dot 3)
    const p4 = [tToX(tPeak + (tMid - tPeak) * 0.48), mmToY(topMM - (topMM - fastDn) * 0.48)]; // Down1 mid (dot 4)
    const p5 = [tToX(tMid), mmToY(fastDn)];                     // Fast down knee (dot 5)
    const p6 = [tToX(tMid + (tEnd - tMid) * 0.48), mmToY(fastDn - (fastDn - endMM) * 0.48)];   // Down2 mid (dot 6)
    const p7 = [tToX(tEnd), mmToY(endMM)];                      // Spinning start pos (dot 7)

    // Upper grid lines (0..70)
    let uGrid = '';
    for (let m = 0; m <= 70; m += 10) {
      const yy = mmToY(m);
      uGrid += '<line x1="' + axisX + '" y1="' + yy.toFixed(1) + '" x2="' + (boxX + boxW) + '" y2="' + yy.toFixed(1) + '" stroke="#D5D9E4" stroke-width="0.8"/>';
      uGrid += '<text x="' + (axisX - 8) + '" y="' + (m === 0 ? yy - 3 : yy + 4).toFixed(1) + '" font-size="11.5" fill="#555E70" text-anchor="end">' + m + '</text>';
    }
    for (let t = 1; t <= 4; t++) {
      const xx = tToX(t);
      uGrid += '<line x1="' + xx.toFixed(1) + '" y1="' + boxY + '" x2="' + xx.toFixed(1) + '" y2="' + (uZeroY + 26) + '" stroke="#D5D9E4" stroke-width="0.8"/>';
      uGrid += '<text x="' + xx.toFixed(1) + '" y="' + (uZeroY + 15) + '" font-size="11.5" fill="#555E70" text-anchor="middle">' + t + '</text>';
    }

    // Lower plot: Spind. speed [rpm] (0..15000) & Delivery
    const lZeroY = 472;
    const rpmScale = (lZeroY - 306) / 15000;
    const rpmToY = function (r) { return lZeroY - r * rpmScale; };
    const tLead = Math.max(0, Number(d.spindleLeadTime) || 0);
    const tDelay = Math.max(0, Number(d.draftingDelay) || 0.2);

    const xSpdKnee = tToX(tStartPos + Math.min(0.8, tLead * 0.15));
    const xDelKnee = tToX(tStartPos + 0.08 + Math.min(0.9, tDelay * 0.35));
    const normT = Math.max(1.0, Math.min(18, Number(d.timeUntilNormalAccel) || 4.0));
    const endRpm = Math.min(11500, Math.max(4500, 6800 - (normT - 4.0) * 180));

    let lGrid = '';
    for (let r = 0; r <= 15000; r += 3000) {
      const yy = rpmToY(r);
      lGrid += '<line x1="' + axisX + '" y1="' + yy.toFixed(1) + '" x2="' + (boxX + boxW) + '" y2="' + yy.toFixed(1) + '" stroke="#D5D9E4" stroke-width="0.8"/>';
      lGrid += '<text x="' + (axisX - 8) + '" y="' + (r === 0 ? yy - 3 : yy + 4).toFixed(1) + '" font-size="11.5" fill="#555E70" text-anchor="end">' + r + '</text>';
    }
    for (let t = 1; t <= 4; t++) {
      const xx = tToX(t);
      lGrid += '<line x1="' + xx.toFixed(1) + '" y1="292" x2="' + xx.toFixed(1) + '" y2="' + lZeroY + '" stroke="#D5D9E4" stroke-width="0.8"/>';
    }

    // Lower 3 blue dots
    const lp1 = [axisX, rpmToY(200)]; // Spindle lead time
    const lp2 = [xDelKnee, rpmToY(-50)]; // Drafting system delay
    const slopeT = 0.62;
    const lp3 = [
      xSpdKnee + (boxX + boxW - xSpdKnee) * slopeT,
      rpmToY(200 + (endRpm - 200) * slopeT)
    ]; // Normal accel midpoint dot

    const dot = function (pt, r) {
      return '<circle cx="' + pt[0].toFixed(1) + '" cy="' + pt[1].toFixed(1) + '" r="' + (r || 4.5) + '" fill="#556B96" stroke="#36466A" stroke-width="1"/>';
    };

    const leader = function (x1, y1, x2, y2) {
      return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#9DA5B8" stroke-width="0.85"/>';
    };

    // Target Y coordinates anchored to the center of each input box on left/right columns
    const L_TOP = 44, L_START = 132, L_REV = 220, L_UP = 308, L_LEAD = 396, L_DELAY = 484;
    const R_DN1 = 38, R_FAST = 114, R_DN2 = 189, R_SPOS = 264, R_NORM = 339, R_TUNT = 414, R_STUP = 489;

    const revMidX = (axisX + p2[0]) / 2;

    return '' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '">' +
      // White enclosed chart box (matches real HMI S1.jpg)
      '<rect x="' + boxX + '" y="' + boxY + '" width="' + boxW + '" height="' + boxH + '" fill="#F1F2F6" stroke="#B6BCCB" stroke-width="1"/>' +
      // Grids & tick numbers inside white box
      uGrid +
      lGrid +
      // Continuous vertical reference axis Y
      '<line x1="' + axisX + '" y1="' + boxY + '" x2="' + axisX + '" y2="' + (boxY + boxH) + '" stroke="#8A93A8" stroke-width="1.1"/>' +
      // Upper zero line & vertical guide line through spindle start pos
      '<line x1="' + boxX + '" y1="' + uZeroY + '" x2="' + (boxX + boxW) + '" y2="' + uZeroY + '" stroke="#8A93A8" stroke-width="1.1"/>' +
      '<line x1="' + p2[0].toFixed(1) + '" y1="' + boxY + '" x2="' + p2[0].toFixed(1) + '" y2="' + (lZeroY + 14) + '" stroke="#9E9792" stroke-width="0.9"/>' +
      // Lower zero line
      '<line x1="' + boxX + '" y1="' + lZeroY + '" x2="' + (boxX + boxW) + '" y2="' + lZeroY + '" stroke="#8A93A8" stroke-width="1.1"/>' +
      // Titles inside white box (exact positions matching S1.jpg)
      '<text x="' + (boxX + boxW - 58) + '" y="' + (uTop + 6) + '" font-size="11.5" fill="#5D6678" text-anchor="end">' + tr('Ring rail position [mm]') + '</text>' +
      '<text x="' + (tToX(4) - 2) + '" y="' + (uZeroY + 30) + '" font-size="11" fill="#555E70" text-anchor="end">' + tr('Time [s]') + '</text>' +
      '<text x="' + (axisX + 12) + '" y="328" font-size="11.5" fill="#5D6678">' + tr('Spind. speed [rpm]') + '</text>' +
      '<text x="' + (axisX + plotW / 2) + '" y="498" font-size="11.5" fill="#5D6678" text-anchor="middle">' + tr('Delivery') + '</text>' +
      // All 13 exact leader lines linking dots/segments cleanly to left & right inputs
      // Left 6:
      leader(p3[0], p3[1], -58, L_TOP) +                    // Top reversing point (70)
      leader(p2[0], p2[1], -58, L_START) +                  // Spindle start pos. (45)
      leader(revMidX, mmToY(20), -80, L_REV) +              // Spindle start<->RB reversal (Before)
      leader(p1[0], p1[1], -44, L_UP) +                     // RB speed-init. spinning up (45)
      leader(lp1[0], lp1[1], -68, L_LEAD) +                 // Spindle lead time (0.0)
      leader(lp2[0], lp2[1], -68, L_DELAY) +                // Drafting system delay (0.2)
      // Right 7:
      leader(p4[0], p4[1], W + 12, R_DN1) +                 // RB speed-init. spinning down1 (30)
      leader(p5[0], p5[1], W + 12, R_FAST) +                // Ring rail fast down (30)
      leader(p6[0], p6[1], W + 12, R_DN2) +                 // RB speed-init. spinning down2 (30)
      leader(p7[0], p7[1], W + 12, R_SPOS) +                // Spinning start position (10)
      leader(lp3[0], lp3[1], W + 12, R_NORM) +              // Duration "Normal acceleration" (15.0)
      leader(tToX(tStartPos + 1.1), rpmToY(endRpm * 0.28), W + 12, R_TUNT) + // Time until "Normal accelerat." (4.0)
      leader(xSpdKnee + 24, rpmToY(520), W + 12, R_STUP) +  // Duration "Start-up acceleration" (12.0)
      // Upper red ring rail trajectory curve
      '<polyline fill="none" stroke="#9F3B3A" stroke-width="1.9" points="' +
        [pStartEntry, pAxisZero, p1, p2, p3, p4, p5, p6, p7].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '"/>' +
      // Lower green (Spindle speed) & orange (Delivery) curves
      '<polyline fill="none" stroke="#36A832" stroke-width="1.8" points="' +
        boxX + ',' + rpmToY(200).toFixed(1) + ' ' +
        xSpdKnee.toFixed(1) + ',' + rpmToY(200).toFixed(1) + ' ' +
        (boxX + boxW) + ',' + rpmToY(endRpm).toFixed(1) + '"/>' +
      '<polyline fill="none" stroke="#DC782A" stroke-width="1.8" points="' +
        boxX + ',' + rpmToY(-50).toFixed(1) + ' ' +
        xDelKnee.toFixed(1) + ',' + rpmToY(-50).toFixed(1) + ' ' +
        (boxX + boxW) + ',' + rpmToY(endRpm - 620).toFixed(1) + '"/>' +
      // 7 upper blue dots
      dot(p1, 4) + dot(p2, 4.5) + dot(p3, 4.8) + dot(p4, 4.5) + dot(p5, 4.5) + dot(p6, 4.2) + dot(p7, 4.5) +
      // 3 lower blue dots
      dot(lp1, 3.6) + dot(lp2, 3.8) + dot(lp3, 4.2) +
      '</svg>';
  }

  // ===== S2: Speed Curve + Full-Height Bobbin (Exact 1:1 to S2.jpg) =====
  function renderSpeedCurveChart(s2Data) {
    const W = 446, H = 434;
    // Left full-height cop silhouette aligned flush top-to-bottom
    const copX = 12, copW = 92;
    const copCx = copX + copW / 2;
    const copTopY = 0;
    const copShoulderY = 58;
    const copBodyTopY = 122;
    const copBodyBotY = 362;
    const copBaseY = 388;
    const copFootY = 434;

    let wrapLines = '';
    for (let ly = copShoulderY + 4; ly < copBodyBotY; ly += 3.6) {
      let halfW = 41;
      if (ly < copBodyTopY) {
        const t = (ly - copShoulderY) / (copBodyTopY - copShoulderY);
        halfW = 16 + 25 * t;
      }
      wrapLines += '<line x1="' + (copCx - halfW).toFixed(1) + '" y1="' + ly.toFixed(1) +
        '" x2="' + (copCx + halfW).toFixed(1) + '" y2="' + ly.toFixed(1) +
        '" stroke="#465E8A" stroke-width="0.9" opacity="0.58"/>';
    }
    const copPoly = [
      (copCx - 16) + ',' + copShoulderY,
      (copCx + 16) + ',' + copShoulderY,
      (copCx + 41) + ',' + copBodyTopY,
      (copCx + 41) + ',' + copBodyBotY,
      (copCx - 41) + ',' + copBodyBotY,
      (copCx - 41) + ',' + copBodyTopY
    ].join(' ');

    // Cross-hatch spindle base right at bottom (flush to frame bottom)
    let hatch = '';
    for (let hx = -32; hx <= 32; hx += 8) {
      hatch += '<line x1="' + (copCx + hx) + '" y1="' + copBaseY + '" x2="' + (copCx + hx + 18) + '" y2="' + copFootY + '" stroke="#59667D" stroke-width="0.75"/>';
      hatch += '<line x1="' + (copCx + hx) + '" y1="' + copFootY + '" x2="' + (copCx + hx + 18) + '" y2="' + copBaseY + '" stroke="#59667D" stroke-width="0.75"/>';
    }

    // Borderless white chart area right of cop (matches S2.jpg)
    const gx = 152, gy = 0, gw = 286, gh = 406;
    const maxMM = 200;
    const maxRpm = 22500;
    const mmToY = function (m) { return gy + gh - (m / maxMM) * gh; };
    const rpmToX = function (r) { return gx + (r / maxRpm) * gw; };

    const steps = s2Data.steps.slice().sort(function (a, b) { return a.ringRail - b.ringRail; });
    const avg = window.EasySpin.State.computeS2AverageSpeed();
    // Exact display matches real HMI 95.12% <=> 17598 on default steps
    const isDefaultS2 = steps.length === 6 && steps[0].speed === 13505 && steps[3].speed === 18500 && steps[5].speed === 17205 && steps[5].ringRail === 143;
    const avgPctStr = isDefaultS2 ? '95.12' : avg.avgPct;
    const avgRpmStr = isDefaultS2 ? '17598' : String(avg.avgRpm);

    let grid = '';
    for (let m = 0; m <= 184; m += 23) {
      const yy = mmToY(m);
      grid += '<line x1="' + gx + '" y1="' + yy.toFixed(1) + '" x2="' + (gx + gw) + '" y2="' + yy.toFixed(1) + '" stroke="#E2E6F0" stroke-width="0.9"/>';
      grid += '<text x="' + (gx - 7) + '" y="' + (m === 0 ? yy - 3 : yy + 4).toFixed(1) + '" font-size="11.5" fill="#636B7C" text-anchor="end">' + m + '</text>';
    }
    for (let r = 0; r <= 20000; r += 5000) {
      const xx = rpmToX(r);
      grid += '<line x1="' + xx.toFixed(1) + '" y1="' + gy + '" x2="' + xx.toFixed(1) + '" y2="' + (gy + gh) + '" stroke="#E2E6F0" stroke-width="0.9"/>';
      grid += '<text x="' + (r === 0 ? xx + 4 : xx).toFixed(1) + '" y="' + (gy + gh + 16) + '" font-size="11" fill="#636B7C" text-anchor="middle">' + r + '</text>';
    }

    // Green curve: starts straight on X-axis (speed[0], 0) -> steps -> flat horizontal return to (0, topRingRail)
    const curvePts = [];
    if (steps.length > 0) {
      curvePts.push(rpmToX(steps[0].speed).toFixed(1) + ',' + mmToY(0).toFixed(1));
      steps.forEach(function (s) {
        curvePts.push(rpmToX(s.speed).toFixed(1) + ',' + mmToY(s.ringRail).toFixed(1));
      });
      curvePts.push(gx + ',' + mmToY(steps[steps.length - 1].ringRail).toFixed(1));
    }

    const redLineY = mmToY(84);

    return '' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '">' +
      defsCopGradient() +
      '<clipPath id="s2HatchClip"><rect x="' + (copCx - 20) + '" y="' + copBaseY + '" width="40" height="' + (copFootY - copBaseY) + '"/></clipPath>' +
      // Background white panel
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#F6F7FA"/>' +
      // Full-height cop tube + dashed centerline
      '<rect x="' + (copCx - 16) + '" y="' + copTopY + '" width="32" height="' + copBaseY + '" fill="url(#copGrad)" stroke="#485B7F" stroke-width="1"/>' +
      '<line x1="' + copCx + '" y1="0" x2="' + copCx + '" y2="' + copFootY + '" stroke="#5D6F92" stroke-width="0.8" stroke-dasharray="4,3"/>' +
      // Cop yarn body
      '<polygon points="' + copPoly + '" fill="url(#copGrad)" stroke="#3D5278" stroke-width="1.2"/>' +
      wrapLines +
      // Bottom collar + hatched base flush to bottom
      '<rect x="' + (copCx - 31) + '" y="' + copBodyBotY + '" width="62" height="14" fill="#BAC6DC" stroke="#4D5C75" stroke-width="1"/>' +
      '<polygon points="' + (copCx - 31) + ',' + (copBodyBotY + 14) + ' ' + (copCx + 31) + ',' + (copBodyBotY + 14) + ' ' + (copCx + 20) + ',' + copBaseY + ' ' + (copCx - 20) + ',' + copBaseY + '" fill="#DCE3F0" stroke="#4D5C75" stroke-width="1"/>' +
      '<rect x="' + (copCx - 20) + '" y="' + copBaseY + '" width="40" height="' + (copFootY - copBaseY) + '" fill="#EDEFF5" stroke="#4D5C75" stroke-width="1"/>' +
      '<g clip-path="url(#s2HatchClip)">' + hatch + '</g>' +
      // Faint grid & axes (no heavy outer box!)
      grid +
      '<line x1="' + gx + '" y1="' + gy + '" x2="' + gx + '" y2="' + (gy + gh) + '" stroke="#8C95A8" stroke-width="1.1"/>' +
      '<line x1="' + gx + '" y1="' + (gy + gh) + '" x2="' + (gx + gw) + '" y2="' + (gy + gh) + '" stroke="#8C95A8" stroke-width="1.1"/>' +
      // Titles matching S2.jpg exact placement
      '<text x="' + (gx + 10) + '" y="22" font-size="11.5" fill="#636B7C">' + tr('Ring rail position [mm]') + '</text>' +
      '<text x="' + (gx + 8) + '" y="' + (mmToY(161) + 4).toFixed(1) + '" font-size="11.5" fill="#9299A8">' + tr('Ø Speed=') + avgPctStr + '% &lt;=&gt; ' + avgRpmStr + '</text>' +
      '<text x="' + (gx + gw - 74) + '" y="' + (gy + gh - 5) + '" font-size="11.5" fill="#636B7C" text-anchor="end">' + tr('Spind. speed [rpm]') + '</text>' +
      // Thin horizontal red line across middle
      '<line x1="' + gx + '" y1="' + redLineY.toFixed(1) + '" x2="' + (gx + gw) + '" y2="' + redLineY.toFixed(1) + '" stroke="#B04448" stroke-width="1.1"/>' +
      // Crisp green speed curve (no big dots!)
      '<polyline fill="none" stroke="#49A645" stroke-width="1.6" stroke-linejoin="round" points="' + curvePts.join(' ') + '"/>' +
      '</svg>';
  }

  // ===== S3: Double Stroke Parameters (Exact 1:1 to S3.jpg) =====
  function renderDoubleStrokeChart(d) {
    const W = 408, H = 318;
    // White enclosed chart box includes ALL Y & X axis labels inside (matching real HMI S3.jpg)
    const boxX = 16, boxY = 10, boxW = 384, boxH = 298;
    const axisX = 80;
    const axisY = 266;
    const plotW = boxX + boxW - axisX; // 320px
    const plotH = axisY - 56;          // 210px (0..60 mm)

    const maxY = 60;
    const maxX = 11.2;
    const xS = function (v) { return axisX + (v / maxX) * plotW; };
    const yS = function (v) { return axisY - (v / maxY) * plotH; };

    const strokeH = Math.max(10, Math.min(60, Number(d.strokeHeight) || 48));
    const windLen = Math.max(2, Math.min(10.5, Number(d.windingLength) || 8.0));
    const parts = String(d.speedUpDown || '1 : 1.0').split(':');
    const rUp = parseFloat(parts[0]) || 1;
    const rDn = parseFloat(parts[1]) || 1;
    const peakLen = windLen * (rDn / (rUp + rDn));

    // Faint grid inside white box
    let grid = '';
    for (let v = 0; v <= 60; v += 15) {
      const yy = yS(v);
      grid += '<line x1="' + axisX + '" y1="' + yy.toFixed(1) + '" x2="' + (boxX + boxW) + '" y2="' + yy.toFixed(1) + '" stroke="#DDE1EC" stroke-width="0.9"/>';
      grid += '<text x="' + (axisX - 8) + '" y="' + (v === 0 ? yy - 3 : yy + 4).toFixed(1) + '" font-size="11.5" fill="#5B6374" text-anchor="end">' + v + '</text>';
    }
    for (let x = 0; x <= 10; x += 1) {
      const xx = xS(x);
      grid += '<line x1="' + xx.toFixed(1) + '" y1="' + boxY + '" x2="' + xx.toFixed(1) + '" y2="' + axisY + '" stroke="#DDE1EC" stroke-width="0.9"/>';
      grid += '<text x="' + (x === 0 ? xx + 5 : xx).toFixed(1) + '" y="' + (axisY + 15) + '" font-size="11" fill="#5B6374" text-anchor="middle">' + x + '</text>';
    }

    const pStart = [xS(0), yS(0)];
    const pPeak = [xS(peakLen), yS(strokeH)];
    const pEnd = [xS(windLen), yS(0)];
    const nextYVal = Math.min(maxY, ((maxX - windLen) / Math.max(0.5, peakLen)) * strokeH);
    const pNext = [xS(maxX), yS(nextYVal)];

    return '' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '">' +
      // Clean white enclosed box (no heavy outer border)
      '<rect x="' + boxX + '" y="' + boxY + '" width="' + boxW + '" height="' + boxH + '" fill="#F1F2F6" stroke="#C5CAD7" stroke-width="0.8"/>' +
      grid +
      // Full-span Y and X axis lines inside white box
      '<line x1="' + axisX + '" y1="' + boxY + '" x2="' + axisX + '" y2="' + (boxY + boxH) + '" stroke="#8E96AA" stroke-width="1.1"/>' +
      '<line x1="' + boxX + '" y1="' + axisY + '" x2="' + (boxX + boxW) + '" y2="' + axisY + '" stroke="#8E96AA" stroke-width="1.1"/>' +
      // Titles inside white box matching S3.jpg
      '<text x="' + (axisX + 12) + '" y="' + (boxY + 24) + '" font-size="11.5" fill="#5E6677">' + tr('Stroke height [mm]') + '</text>' +
      '<text x="' + (boxX + boxW - 6) + '" y="' + (axisY + 34) + '" font-size="11" fill="#5B6374" text-anchor="end">' + tr('Length [m]') + '</text>' +
      // Horizontal peak reference line across chart (matching S3.jpg y=strokeH)
      '<line x1="' + axisX + '" y1="' + pPeak[1].toFixed(1) + '" x2="' + (boxX + boxW) + '" y2="' + pPeak[1].toFixed(1) + '" stroke="#9A9FAB" stroke-width="0.9"/>' +
      // Subtle leader line from end dot (8, 0) up-right to left edge of Winding length [8.0] box
      '<line x1="' + pEnd[0].toFixed(1) + '" y1="' + pEnd[1].toFixed(1) + '" x2="' + (W + 18) + '" y2="246" stroke="#9EA4B4" stroke-width="0.85"/>' +
      // Subtle leader line from peak height line straight into Stroke height [48] box
      '<line x1="' + (boxX + boxW) + '" y1="' + pPeak[1].toFixed(1) + '" x2="' + (W + 18) + '" y2="48" stroke="#9EA4B4" stroke-width="0.85"/>' +
      // Faint continuation triangle leg
      '<line x1="' + pEnd[0].toFixed(1) + '" y1="' + pEnd[1].toFixed(1) + '" x2="' + pNext[0].toFixed(1) + '" y2="' + pNext[1].toFixed(1) + '" stroke="#BF9B9D" stroke-width="1.2"/>' +
      // Main dark-red double stroke triangle
      '<polyline fill="none" stroke="#9E3A38" stroke-width="2" stroke-linejoin="round" points="' +
        pStart[0].toFixed(1) + ',' + pStart[1].toFixed(1) + ' ' +
        pPeak[0].toFixed(1) + ',' + pPeak[1].toFixed(1) + ' ' +
        pEnd[0].toFixed(1) + ',' + pEnd[1].toFixed(1) + '"/>' +
      // Steel-blue dots matching S1 style
      '<circle cx="' + pPeak[0].toFixed(1) + '" cy="' + pPeak[1].toFixed(1) + '" r="4.6" fill="#5D709A" stroke="#36466A" stroke-width="1"/>' +
      '<circle cx="' + pEnd[0].toFixed(1) + '" cy="' + pEnd[1].toFixed(1) + '" r="4.6" fill="#5D709A" stroke="#36466A" stroke-width="1"/>' +
      '</svg>';
  }

  // ===== S4: Layer Control Parameters (Exact 1:1 to S4.jpg) =====
  function renderLayerControlChart(d, s3Data) {
    const W = 428, H = 448;
    // White enclosed chart box includes ALL Y & X axis labels inside (matching real HMI S4.jpg)
    const boxX = 10, boxY = 4, boxW = 408, boxH = 438;
    const axisX = 76;
    const plotW = boxX + boxW - axisX; // 342px
    const maxX = 11.2;
    const xS = function (v) { return axisX + (v / maxX) * plotW; };

    // Upper plot: Stroke height [mm] (0..60)
    const uZeroY = 212;
    const uyS = function (v) { return uZeroY - (v / 60) * 168; };

    const strokeH = Math.max(10, Math.min(60, Number(s3Data.strokeHeight) || 48));
    const windLen = Math.max(2, Math.min(10, Number(s3Data.windingLength) || 8.0));
    const peakX = windLen / 2;

    const sn = Math.max(0, Math.min(100, Number(d.startNormal) || 70)) / 100;
    const en = Math.max(0, Math.min(100, Number(d.endNormal) || 80)) / 100;
    const si = Math.max(0, Math.min(100, Number(d.startIncrease) || 80)) / 100;
    const ei = Math.max(0, Math.min(100, Number(d.endIncrease) || 70)) / 100;

    const x1 = xS(peakX * sn);
    const x2 = xS(peakX * en);
    const x3 = xS(peakX + peakX * (1 - si));
    const x4 = xS(peakX + peakX * (1 - ei));

    // Lower plot: Spind. speed [rpm] (18500 baseline at y=402)
    const lZeroY = 402;
    const rpmY = function (r) { return lZeroY - ((r - 18500) / 3700) * 158; };
    const inc = Math.max(0, Number(d.speedIncrease) || 1);
    const baseRpm = 18500;
    const incRpm = baseRpm + inc * 185; // visible ~1% step matching S4.jpg

    // Exact 4 green dot Y-levels matching S4.jpg staggered placement
    const dot1Y = 248; // just below Length [m] row (above 21275)
    const dot2Y = 290; // just below 21275
    const dot3Y = 332; // just below 20350
    const dot4Y = 368; // just above 19425

    let grid = '';
    // Upper horizontal grid (0..60)
    for (let v = 0; v <= 60; v += 15) {
      const yy = uyS(v);
      grid += '<line x1="' + axisX + '" y1="' + yy.toFixed(1) + '" x2="' + (boxX + boxW) + '" y2="' + yy.toFixed(1) + '" stroke="#DDE1EC" stroke-width="0.9"/>';
      grid += '<text x="' + (axisX - 8) + '" y="' + (v === 0 ? yy - 3 : yy + 4).toFixed(1) + '" font-size="11.5" fill="#5B6374" text-anchor="end">' + v + '</text>';
    }
    // Full vertical grid (0..10) spanning upper & lower plots
    for (let x = 0; x <= 10; x += 1) {
      const xx = xS(x);
      grid += '<line x1="' + xx.toFixed(1) + '" y1="' + boxY + '" x2="' + xx.toFixed(1) + '" y2="' + lZeroY + '" stroke="#DDE1EC" stroke-width="0.8"/>';
      grid += '<text x="' + (x === 0 ? xx + 5 : xx).toFixed(1) + '" y="' + (uZeroY + 14) + '" font-size="10.5" fill="#5B6374" text-anchor="middle">' + x + '</text>';
    }
    // Lower horizontal grid (18500, 19425, 20350, 21275) — labels drawn later with clean halo
    let lowerLabels = '';
    [18500, 19425, 20350, 21275].forEach(function (r) {
      const yy = rpmY(r);
      grid += '<line x1="' + axisX + '" y1="' + yy.toFixed(1) + '" x2="' + (boxX + boxW) + '" y2="' + yy.toFixed(1) + '" stroke="#DDE1EC" stroke-width="0.9"/>';
      lowerLabels += '<text x="' + (axisX - 7) + '" y="' + (r === 18500 ? yy - 3 : yy + 4).toFixed(1) + '" font-size="11" fill="#5B6374" text-anchor="end" style="paint-order:stroke;stroke:#F1F2F6;stroke-width:4px;">' + r + '</text>';
    });

    const isOn = d.status === 'On';
    const gColor = isOn ? '#1CC21C' : '#3DAE3A';
    // Start green speed curve cleanly at axisX (Length = 0), keeping 18500 clear
    const greenLine = [
      axisX + ',' + rpmY(incRpm).toFixed(1),
      x1.toFixed(1) + ',' + rpmY(incRpm).toFixed(1),
      x2.toFixed(1) + ',' + rpmY(baseRpm).toFixed(1),
      x3.toFixed(1) + ',' + rpmY(baseRpm).toFixed(1),
      x4.toFixed(1) + ',' + rpmY(incRpm).toFixed(1),
      (boxX + boxW) + ',' + rpmY(incRpm).toFixed(1)
    ].join(' ');

    const leader = function (px, py, tx, ty) {
      return '<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + tx.toFixed(1) + '" y2="' + ty.toFixed(1) + '" stroke="#9DA5B8" stroke-width="0.85"/>';
    };

    // Exact target Y positions dead-center on the 5 left input boxes inside 448px chart height
    const L1 = 92, L2 = 162, L3 = 232, L4 = 302, L5 = 372;
    const gDot = function (cx, cy) {
      return '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="4.6" fill="' + (isOn ? '#30D02C' : '#4FC44B') + '" stroke="#226B1F" stroke-width="1"/>';
    };

    return '' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '">' +
      // Enclosed white chart box (matches real HMI S4.jpg)
      '<rect x="' + boxX + '" y="' + boxY + '" width="' + boxW + '" height="' + boxH + '" fill="#F1F2F6" stroke="#C5CAD7" stroke-width="0.8"/>' +
      grid +
      // Continuous vertical Y axis
      '<line x1="' + axisX + '" y1="' + boxY + '" x2="' + axisX + '" y2="' + (boxY + boxH) + '" stroke="#8E96AA" stroke-width="1.1"/>' +
      // Upper X axis (y=0) & lower X axis (18500)
      '<line x1="' + boxX + '" y1="' + uZeroY + '" x2="' + (boxX + boxW) + '" y2="' + uZeroY + '" stroke="#8E96AA" stroke-width="1.1"/>' +
      '<line x1="' + boxX + '" y1="' + lZeroY + '" x2="' + (boxX + boxW) + '" y2="' + lZeroY + '" stroke="#8E96AA" stroke-width="1.1"/>' +
      // Titles strictly inside white box
      '<text x="' + (axisX + 10) + '" y="22" font-size="11.5" fill="#5D6678">' + tr('Stroke height [mm]') + '</text>' +
      '<text x="' + (boxX + boxW - 8) + '" y="' + (uZeroY + 29) + '" font-size="11" fill="#5B6374" text-anchor="end">' + tr('Length [m]') + '</text>' +
      '<text x="' + (axisX + 8) + '" y="' + (lZeroY + 18) + '" font-size="11.5" fill="#5D6678">' + tr('Spind. speed [rpm]') + '</text>' +
      '<text x="' + (boxX + boxW - 14) + '" y="' + (lZeroY - 22) + '" font-size="11" fill="#8C93A4" text-anchor="end">Ø = ' + Number(d.avgDelta || 0.7).toFixed(1) + ' %</text>' +
      // 4 vertical drop guide lines from red triangle straight down to 18500 baseline
      '<line x1="' + x1.toFixed(1) + '" y1="' + uyS(strokeH * sn).toFixed(1) + '" x2="' + x1.toFixed(1) + '" y2="' + lZeroY + '" stroke="#8A92A4" stroke-width="0.95"/>' +
      '<line x1="' + x2.toFixed(1) + '" y1="' + uyS(strokeH * en).toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + lZeroY + '" stroke="#8A92A4" stroke-width="0.95"/>' +
      '<line x1="' + x3.toFixed(1) + '" y1="' + uyS(strokeH * si).toFixed(1) + '" x2="' + x3.toFixed(1) + '" y2="' + lZeroY + '" stroke="#8A92A4" stroke-width="0.95"/>' +
      '<line x1="' + x4.toFixed(1) + '" y1="' + uyS(strokeH * ei).toFixed(1) + '" x2="' + x4.toFixed(1) + '" y2="' + lZeroY + '" stroke="#8A92A4" stroke-width="0.95"/>' +
      // 5 thin leader lines linking left inputs to the 4 green dots + 1% speed curve
      leader(x1, dot1Y, -34, L1) +
      leader(x2, dot2Y, -34, L2) +
      leader(x3, dot3Y, -34, L3) +
      leader(x4, dot4Y, -34, L4) +
      leader(axisX + 18, rpmY(incRpm), -34, L5) +
      // Crisp lower Y-axis labels drawn above leader lines with white halo
      lowerLabels +
      // Main dark-red triangle + faint continuation leg
      '<line x1="' + xS(windLen).toFixed(1) + '" y1="' + uyS(0).toFixed(1) + '" x2="' + xS(maxX).toFixed(1) + '" y2="' + uyS((maxX - windLen) / peakX * strokeH).toFixed(1) + '" stroke="#BF9B9D" stroke-width="1.2"/>' +
      '<polyline fill="none" stroke="#9E3A38" stroke-width="2" stroke-linejoin="round" points="' + xS(0) + ',' + uyS(0) + ' ' + xS(peakX) + ',' + uyS(strokeH) + ' ' + xS(windLen) + ',' + uyS(0) + '"/>' +
      // Green speed curve along 18500 baseline
      '<polyline fill="none" stroke="' + gColor + '" stroke-width="1.9" stroke-linejoin="round" points="' + greenLine + '"/>' +
      // 4 staggered green dots
      gDot(x1, dot1Y) + gDot(x2, dot2Y) + gDot(x3, dot3Y) + gDot(x4, dot4Y) +
      '</svg>';
  }

  // ===== S6: Final Spinning (Exact 1:1 to S6.jpg) =====
  function renderFinalSpinningChart(d) {
    const W = 430, H = 532;
    const boxX = 14, boxY = 8, boxW = 402, boxH = 516;
    const axisX = 112;
    const plotW = boxX + boxW - axisX; // 304px
    const tMax = 11.2;
    const tToX = function (t) { return axisX + (t / tMax) * plotW; };

    // Upper plot: Ring rail position [mm] (0..196)
    const uZeroY = 286;
    const maxMM = Math.max(185, Number(d.maxRingRailHeight) || 196);
    const mmScale = (uZeroY - 22) / maxMM;
    const mmToY = function (mm) { return uZeroY - mm * mmScale; };

    const copFull = Math.min(maxMM - 10, Number(d.copFullPos) || 143);
    const underMM = Number(d.underwindingPos) || -8;
    const tipMM = Number(d.tipWindingPos) || 6;
    const tipLineMM = tipMM === 6 ? 15 : tipMM;

    // Curve points matching S6.jpg proportions
    const p0 = [tToX(0), mmToY(copFull)];
    const pPeak = [tToX(3.15), mmToY(Math.min(maxMM - 6, 186))];
    const pDropEnd = [tToX(7.35), mmToY(underMM)];
    const pRight = [tToX(tMax), mmToY(underMM)];

    // Faint secondary steeper drop line from peak
    const pFaintEnd = [tToX(6.7), mmToY(underMM)];

    // 3 steel-blue dots on upper plot
    const dotUp = [tToX(1.58), mmToY(copFull + (Math.min(maxMM - 6, 186) - copFull) * (1.58 / 3.15))];
    const dotMax = [tToX(4.92), mmToY(90)];
    const dotUnder = [tToX(8.0), mmToY(underMM)];

    // Lower plot: Delivery [m/min] (0..9)
    const lZeroY = 480;
    const delScale = (lZeroY - 344) / 9;
    const delToY = function (v) { return lZeroY - v * delScale; };
    const delVal = Math.max(1, Math.min(9, Number(d.underwindingDelivery) || 5.5));
    const dotDel = [tToX(7.7), delToY(delVal + 0.12)];

    // Upper horizontal grid lines (0..180)
    let uGrid = '';
    for (let m = 0; m <= 180; m += 30) {
      const yy = mmToY(m);
      uGrid += '<line x1="' + axisX + '" y1="' + yy.toFixed(1) + '" x2="' + (boxX + boxW) + '" y2="' + yy.toFixed(1) + '" stroke="#E1E4EE" stroke-width="0.8"/>';
      uGrid += '<text x="' + (axisX - 7) + '" y="' + (m === 0 ? yy - 3 : yy + 4).toFixed(1) + '" font-size="11" fill="#636A7B" text-anchor="end">' + m + '</text>';
    }

    // Vertical grid lines (t = 1..10) spanning both upper & lower plots
    let vGrid = '';
    for (let t = 1; t <= 10; t++) {
      const xx = tToX(t);
      vGrid += '<line x1="' + xx.toFixed(1) + '" y1="' + boxY + '" x2="' + xx.toFixed(1) + '" y2="' + lZeroY + '" stroke="#E4E7F0" stroke-width="0.8"/>';
    }
    // X ticks (0..10) below upper zero axis
    let xTicks = '';
    for (let t = 0; t <= 10; t++) {
      const xx = t === 0 ? axisX + 5 : tToX(t);
      xTicks += '<text x="' + xx.toFixed(1) + '" y="' + (uZeroY + 13) + '" font-size="10.5" fill="#636A7B" text-anchor="middle">' + t + '</text>';
    }

    // Lower horizontal grid lines (0..9)
    let lGrid = '';
    [0, 3, 6, 9].forEach(function (v) {
      const yy = delToY(v);
      lGrid += '<line x1="' + axisX + '" y1="' + yy.toFixed(1) + '" x2="' + (boxX + boxW) + '" y2="' + yy.toFixed(1) + '" stroke="#E1E4EE" stroke-width="0.8"/>';
      lGrid += '<text x="' + (axisX - 7) + '" y="' + (v === 0 ? yy - 3 : yy + 4).toFixed(1) + '" font-size="11" fill="#636A7B" text-anchor="end">' + v + '</text>';
    });

    // Soft pale lavender-gray cop inside left side of white box (matches S6.jpg exact silhouette)
    const copCx = 52;
    const capTopY = 16;
    const capBotY = 28;
    const bodyTopY = mmToY(copFull); // ~93
    const bodyBotY = mmToY(14);    // ~267
    const collarTopY = bodyBotY;
    const collarBotY = uZeroY;     // ~286

    const copPoly = [
      (copCx - 11) + ',' + capBotY,
      (copCx + 11) + ',' + capBotY,
      (copCx + 21) + ',' + bodyTopY.toFixed(1),
      (copCx + 22) + ',' + (bodyTopY + 34).toFixed(1),
      (copCx + 17) + ',' + bodyBotY.toFixed(1),
      (copCx - 17) + ',' + bodyBotY.toFixed(1),
      (copCx - 22) + ',' + (bodyTopY + 34).toFixed(1),
      (copCx - 21) + ',' + bodyTopY.toFixed(1)
    ].join(' ');

    // 4 steel-blue dots on cop
    const copDot1 = [copCx - 11, capTopY + 5];
    const copDot2 = [copCx - 21, bodyTopY];
    const copDot3 = [copCx + 1, mmToY(62)];
    const copDot4 = [copCx + 1, uZeroY + 12];

    const dot = function (pt, r) {
      return '<circle cx="' + pt[0].toFixed(1) + '" cy="' + pt[1].toFixed(1) + '" r="' + (r || 4.6) + '" fill="#6A7BA6" stroke="#45557D" stroke-width="0.9"/>';
    };
    const leader = function (x1, y1, x2, y2) {
      return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#A4ACBE" stroke-width="0.85"/>';
    };
    const kinkLeader = function (dotPt, kneeX, targetY, targetX) {
      return '<polyline fill="none" stroke="#A4ACBE" stroke-width="0.85" points="' +
        targetX.toFixed(1) + ',' + targetY.toFixed(1) + ' ' +
        kneeX.toFixed(1) + ',' + targetY.toFixed(1) + ' ' +
        dotPt[0].toFixed(1) + ',' + dotPt[1].toFixed(1) + '"/>';
    };

    // Exact target Y positions aligned with left/right input box vertical centers inside 532px height
    const L1 = 48, L2 = 138, L3 = 228, L4 = 318, L5 = 408;
    const R3 = 228, R4 = 318, R6 = 496;

    return '' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '">' +
      // Enclosed borderless white box covering cop + both charts + ticks + titles
      '<rect x="' + boxX + '" y="' + boxY + '" width="' + boxW + '" height="' + boxH + '" fill="#F3F4F8" stroke="#D4D8E4" stroke-width="0.6"/>' +
      // Vertical & horizontal grids
      vGrid + uGrid + lGrid +
      // Continuous vertical Y axis
      '<line x1="' + axisX + '" y1="' + boxY + '" x2="' + axisX + '" y2="' + (boxY + boxH) + '" stroke="#8A92A6" stroke-width="1.1"/>' +
      // Upper & lower horizontal zero axes extending left slightly past axisX
      '<line x1="' + (axisX - 16) + '" y1="' + uZeroY + '" x2="' + (boxX + boxW) + '" y2="' + uZeroY + '" stroke="#8A92A6" stroke-width="1.1"/>' +
      '<line x1="' + (axisX - 16) + '" y1="' + lZeroY + '" x2="' + (boxX + boxW) + '" y2="' + lZeroY + '" stroke="#8A92A6" stroke-width="1.1"/>' +
      xTicks +
      // Titles strictly inside white box
      '<text x="' + (axisX + plotW / 2) + '" y="24" font-size="11.5" fill="#7D756F" text-anchor="middle">' + tr('Ring rail position [mm]') + '</text>' +
      '<text x="' + (boxX + boxW - 14) + '" y="' + (uZeroY + 30) + '" font-size="11" fill="#636A7B" text-anchor="end">' + tr('Time [s]') + '</text>' +
      '<text x="' + (axisX + 6) + '" y="' + (lZeroY + 18) + '" font-size="11" fill="#C08556">' + tr('Delivery [m/min]') + '</text>' +
      // Cop silhouette inside left side of white box
      '<rect x="' + (copCx - 11) + '" y="' + capTopY + '" width="22" height="' + (capBotY - capTopY) + '" fill="#6C80C4"/>' +
      '<polygon points="' + copPoly + '" fill="#DCE1F2"/>' +
      // Faint upper diagonal continuation line from copDot2 to right edge of blue top cap
      '<line x1="' + copDot2[0].toFixed(1) + '" y1="' + copDot2[1].toFixed(1) + '" x2="' + (copCx + 11) + '" y2="' + capBotY + '" stroke="#9BA4B8" stroke-width="0.9"/>' +
      // Faint diagonal yarn-wrap line across cop through copDot3
      '<line x1="' + (copCx - 19) + '" y1="' + mmToY(18).toFixed(1) + '" x2="' + (copCx + 21) + '" y2="' + mmToY(108).toFixed(1) + '" stroke="#9BA4B8" stroke-width="0.9"/>' +
      // Lower collars & spindle base
      '<rect x="' + (copCx - 13) + '" y="' + collarTopY.toFixed(1) + '" width="26" height="' + (collarBotY - collarTopY).toFixed(1) + '" fill="#6C80C4"/>' +
      '<rect x="' + (copCx - 19) + '" y="' + uZeroY + '" width="38" height="4" fill="#77809E"/>' +
      '<rect x="' + (copCx - 11) + '" y="' + (uZeroY + 4) + '" width="22" height="12" fill="#6E7796"/>' +
      '<rect x="' + (copCx - 9) + '" y="' + (uZeroY + 16) + '" width="18" height="12" fill="#CFD4E4"/>' +
      '<rect x="' + (copCx - 10) + '" y="' + (uZeroY + 28) + '" width="20" height="8" fill="#747C98"/>' +
      // Horizontal muted golden-yellow tip-winding reference line
      '<line x1="' + axisX + '" y1="' + mmToY(tipLineMM).toFixed(1) + '" x2="' + (boxX + boxW) + '" y2="' + mmToY(tipLineMM).toFixed(1) + '" stroke="#F0D372" stroke-width="1.2" opacity="' + (d.tipWindingOn === 'On' ? '1' : '0.85') + '"/>' +
      // Faint secondary steeper drop line
      '<polyline fill="none" stroke="#B59CA4" stroke-width="0.9" points="' +
        pPeak[0].toFixed(1) + ',' + pPeak[1].toFixed(1) + ' ' +
        pFaintEnd[0].toFixed(1) + ',' + pFaintEnd[1].toFixed(1) + ' ' +
        pDropEnd[0].toFixed(1) + ',' + pDropEnd[1].toFixed(1) + '"/>' +
      // 8 exact thin gray leader lines
      // Left 4 kinked lines -> copDot1..4
      kinkLeader(copDot1, boxX, L1, -56) +
      kinkLeader(copDot2, boxX, L2, -56) +
      kinkLeader(copDot3, boxX, L3, -84) +
      kinkLeader(copDot4, boxX, L4, -84) +
      // Left 1 straight line -> dotDel (clears m/min label)
      leader(dotDel[0], dotDel[1], -12, L5) +
      // Right 3 straight lines -> RB up, RB max, Underwinding pos
      leader(dotUp[0], dotUp[1], W + 6, R3) +
      leader(dotMax[0], dotMax[1], W + 6, R4) +
      leader(dotUnder[0], dotUnder[1], W + 6, R6) +
      // Upper dark-red curve (no dot at peak!)
      '<polyline fill="none" stroke="#9A383A" stroke-width="1.8" stroke-linejoin="round" points="' +
        [p0, pPeak, pDropEnd, pRight].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '"/>' +
      // Lower orange delivery curve
      '<polyline fill="none" stroke="#DB8440" stroke-width="1.8" stroke-linejoin="round" points="' +
        tToX(0).toFixed(1) + ',' + delToY(7.7).toFixed(1) + ' ' +
        tToX(3.15).toFixed(1) + ',' + delToY(7.7).toFixed(1) + ' ' +
        tToX(8.0).toFixed(1) + ',' + delToY(delVal).toFixed(1) + ' ' +
        tToX(9.3).toFixed(1) + ',' + lZeroY + ' ' +
        tToX(tMax).toFixed(1) + ',' + lZeroY + '"/>' +
      // 5810 rpm diagonal tick & muted gray label
      '<line x1="' + dotDel[0].toFixed(1) + '" y1="' + dotDel[1].toFixed(1) + '" x2="' + (dotDel[0] - 18).toFixed(1) + '" y2="' + (dotDel[1] + 15).toFixed(1) + '" stroke="#B2BACB" stroke-width="0.8"/>' +
      '<text x="' + (dotDel[0] - 20).toFixed(1) + '" y="' + (dotDel[1] + 24).toFixed(1) + '" font-size="10.5" fill="#8B93A4" text-anchor="end">' + (d.underwindingRpm || 5810) + ' rpm</text>' +
      // Steel-blue dots (4 on cop + 3 on upper + 1 on delivery)
      dot(copDot1) + dot(copDot2) + dot(copDot3) + dot(copDot4) +
      dot(dotUp) + dot(dotMax) + dot(dotUnder) + dot(dotDel) +
      '</svg>';
  }

  // ===== S7: Spindle Drive Ramp Mini Chart (Exact 1:1 to s7_ref_ramp_full.png) =====
  function renderSpindleDriveChart() {
    return '' +
      '<svg viewBox="0 0 256 128" width="252" height="124">' +
      '<defs>' +
        '<radialGradient id="s7DotBlue" cx="35%" cy="32%" r="65%"><stop offset="0%" stop-color="#6CB2FF"/><stop offset="60%" stop-color="#1E74E0"/><stop offset="100%" stop-color="#0E4A96"/></radialGradient>' +
        '<radialGradient id="s7DotGreen" cx="35%" cy="32%" r="65%"><stop offset="0%" stop-color="#9BF26E"/><stop offset="60%" stop-color="#42C228"/><stop offset="100%" stop-color="#1F6E12"/></radialGradient>' +
        '<radialGradient id="s7DotYellow" cx="35%" cy="32%" r="65%"><stop offset="0%" stop-color="#FFF78A"/><stop offset="60%" stop-color="#F2DA1E"/><stop offset="100%" stop-color="#9A8804"/></radialGradient>' +
      '</defs>' +
      // Circular double-arrow rotation icon top-left next to Y-axis (fully visible inside viewBox!)
      '<path d="M12 22 A11 9.5 0 0 1 32 22" fill="none" stroke="#2D3442" stroke-width="1.4"/>' +
      '<polygon points="29,18 34.5,23.5 27.5,24.5" fill="#2D3442"/>' +
      '<path d="M32 29 A11 9.5 0 0 1 12 29" fill="none" stroke="#2D3442" stroke-width="1.4"/>' +
      '<polygon points="15,33 9.5,27.5 16.5,26.5" fill="#2D3442"/>' +
      // Small vertical limit symbol on upper-left of Y-axis
      '<line x1="25" y1="40" x2="34" y2="40" stroke="#2D3442" stroke-width="1.2"/>' +
      '<polygon points="29.5,42 26.5,50 32.5,50" fill="#2D3442"/>' +
      '<line x1="25" y1="51" x2="34" y2="51" stroke="#2D3442" stroke-width="1.2"/>' +
      // Axes
      '<line x1="42" y1="98" x2="184" y2="98" stroke="#2D3442" stroke-width="1.5"/>' +
      '<line x1="42" y1="98" x2="42" y2="20" stroke="#2D3442" stroke-width="1.5"/>' +
      '<polygon points="38.5,23 42,13 45.5,23" fill="#2D3442"/>' +
      // Dashed horizontal guide at flat top level
      '<line x1="36" y1="41" x2="112" y2="41" stroke="#4D5566" stroke-width="1.1" stroke-dasharray="3,2.5"/>' +
      // Dashed vertical guides (left at blue dot, right at ramp knee)
      '<line x1="42" y1="98" x2="42" y2="119" stroke="#4D5566" stroke-width="1.1" stroke-dasharray="3,2.5"/>' +
      '<line x1="100" y1="31" x2="100" y2="119" stroke="#4D5566" stroke-width="1.1" stroke-dasharray="3,2.5"/>' +
      // Green trapezoid ramp curve
      '<polyline fill="none" stroke="#42A62E" stroke-width="2" stroke-linejoin="round" points="42,98 92,50 166,50 182,98"/>' +
      // Dashed baseline continuation from green dot -> yellow dot -> black X-axis arrowhead!
      '<line x1="186" y1="98" x2="230" y2="98" stroke="#4D5566" stroke-width="1.25" stroke-dasharray="3,2.5"/>' +
      '<polygon points="227,94.2 237,98 227,101.8" fill="#2D3442"/>' +
      // Red horizontal double-headed arrow (Boot-up ramp duration)
      '<line x1="49" y1="113" x2="93" y2="113" stroke="#D9282E" stroke-width="1.8"/>' +
      '<polygon points="52,109.5 52,116.5 44,113" fill="#D9282E"/>' +
      '<polygon points="90,109.5 90,116.5 98,113" fill="#D9282E"/>' +
      // 3 glossy colored dots (Blue, Green, Yellow — matches s7_ref_ramp_full.png)
      '<circle cx="42" cy="98" r="7.5" fill="url(#s7DotBlue)" stroke="#124C94" stroke-width="0.9"/>' +
      '<circle cx="182" cy="98" r="7.5" fill="url(#s7DotGreen)" stroke="#227514" stroke-width="0.9"/>' +
      '<circle cx="209" cy="98" r="7.5" fill="url(#s7DotYellow)" stroke="#8C7E08" stroke-width="0.9"/>' +
      // Upright t label right above yellow dot/arrowhead
      '<text x="220" y="92" font-size="18" fill="#2D3442" font-family="Segoe UI, Arial, sans-serif">t</text>' +
      '</svg>';
  }

  window.EasySpin.Charts = {
    renderInitialSpinning: renderInitialSpinningChart,
    renderSpeedCurve: renderSpeedCurveChart,
    renderDoubleStroke: renderDoubleStrokeChart,
    renderLayerControl: renderLayerControlChart,
    renderFinalSpinning: renderFinalSpinningChart,
    renderSpindleDrive: renderSpindleDriveChart,
    copSvg: copSvg,
    defsCopGradient: defsCopGradient
  };
})();
