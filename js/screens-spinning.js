(function () {
  window.EasySpin = window.EasySpin || {};
  const C = function () { return window.EasySpin.Charts; };
  const I = function () { return window.EasySpin.Icons; };
  const tr = function (s) { return (window.EasySpin.I18n && window.EasySpin.I18n.t) ? window.EasySpin.I18n.t(s) : s; };

  function inputBox(path, val, unit, opts) {
    const o = opts || {};
    const cls = o.disabled ? 'hmi-input disabled' : 'hmi-input';
    const w = o.width ? 'width:' + o.width + 'px;' : '';
    const tip = o.tip ? ' data-tip="' + o.tip + '"' : '';
    const attrs = o.disabled ? '' :
      ' data-edit="' + path + '"' +
      ' data-title="' + tr(o.title || path) + '"' +
      ' data-unit="' + (unit || '') + '"' +
      ' data-min="' + (o.min !== undefined ? o.min : -9999) + '"' +
      ' data-max="' + (o.max !== undefined ? o.max : 99999) + '"' +
      ' data-dec="' + (o.dec !== undefined ? o.dec : 0) + '"' +
      ' data-def="' + (o.def !== undefined ? o.def : val) + '"';
    const display = (typeof val === 'number' && o.dec !== undefined) ? val.toFixed(o.dec) : String(val);
    return '<div class="param-row-inline">' +
      '<button type="button" class="' + cls + '" style="' + w + '"' + attrs + tip + '>' + display + '</button>' +
      (unit ? '<span class="hmi-unit">' + unit + '</span>' : '') +
    '</div>';
  }

  function toggleBox(path, val, opts) {
    const o = opts || {};
    const tip = o.tip ? ' data-tip="' + o.tip + '"' : '';
    const choices = (o.choices || ['On', 'Off']).join('|');
    const cls = o.dropdown ? 'hmi-dropdown' : 'hmi-input';
    const w = o.width ? 'width:' + o.width + 'px;' : (o.dropdown ? 'min-width:128px;' : '');
    return '<button type="button" class="' + cls + '" style="' + w + '"' +
      ' data-choice="' + path + '" data-choices="' + choices + '"' +
      ' data-title="' + tr(o.title || path) + '"' + tip + '>' + tr(val) + '</button>';
  }

  // ===== S1: Initial Spinning =====
  function renderS1(data) {
    const d = data.S1;
    const def = window.EasySpin.DEFAULTS.S1;
    return '<div class="s1-layout">' +
      '<div class="s1-left-col">' +
        '<div class="param-block"><span class="hmi-label">' + tr('Top reversing point') + '</span>' + inputBox('S1.topReversingPoint', d.topReversingPoint, 'mm', { width: 98, min: 20, max: 120, dec: 0, def: def.topReversingPoint, title: 'Top reversing point', tip: 's1.topReversingPoint' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Spindle start pos.') + '</span>' + inputBox('S1.spindleStartPos', d.spindleStartPos, 'mm', { width: 98, min: 0, max: 100, dec: 0, def: def.spindleStartPos, title: 'Spindle start pos.', tip: 's1.spindleStartPos' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Spindle start<->RB reversal') + '</span>' + toggleBox('S1.spindleStartReversal', d.spindleStartReversal, { width: 98, choices: ['Before', 'After', 'Same'], title: 'Spindle start <-> RB reversal', tip: 's1.spindleStartReversal' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('RB speed-init. spinning up') + '</span>' + inputBox('S1.rbSpeedInitUp', d.rbSpeedInitUp, 'mm/s', { width: 98, min: 5, max: 100, dec: 0, def: def.rbSpeedInitUp, title: 'RB speed-init. spinning up', tip: 's1.rbSpeedInitUp' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Spindle lead time') + '</span>' + inputBox('S1.spindleLeadTime', d.spindleLeadTime, 's', { width: 98, min: 0, max: 10, dec: 1, def: def.spindleLeadTime, title: 'Spindle lead time', tip: 's1.spindleLeadTime' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Drafting system delay') + '</span>' + inputBox('S1.draftingDelay', d.draftingDelay, 's', { width: 98, min: 0, max: 10, dec: 1, def: def.draftingDelay, title: 'Drafting system delay', tip: 's1.draftingDelay' }) + '</div>' +
      '</div>' +
      '<div class="s1-chart-box">' + C().renderInitialSpinning(d) + '</div>' +
      '<div class="s1-right-col">' +
        '<div class="param-block"><span class="hmi-label">' + tr('RB speed-init. spinning down1') + '</span>' + inputBox('S1.rbSpeedInitDown1', d.rbSpeedInitDown1, 'mm/s', { width: 96, min: 5, max: 100, dec: 0, def: def.rbSpeedInitDown1, title: 'RB speed-init. spinning down1', tip: 's1.rbSpeedInitDown1' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Ring rail fast down') + '</span>' + inputBox('S1.ringRailFastDown', d.ringRailFastDown, 'mm', { width: 96, min: 0, max: 100, dec: 0, def: def.ringRailFastDown, title: 'Ring rail fast down', tip: 's1.ringRailFastDown' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('RB speed-init. spinning down2') + '</span>' + inputBox('S1.rbSpeedInitDown2', d.rbSpeedInitDown2, 'mm/s', { width: 96, min: 5, max: 100, dec: 0, def: def.rbSpeedInitDown2, title: 'RB speed-init. spinning down2', tip: 's1.rbSpeedInitDown2' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Spinning start position') + '</span>' + inputBox('S1.spinningStartPos', d.spinningStartPos, 'mm', { width: 96, min: 0, max: 60, dec: 0, def: def.spinningStartPos, title: 'Spinning start position', tip: 's1.spinningStartPos' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Duration "Normal acceleration"') + '</span>' + inputBox('S1.normalAccelDuration', d.normalAccelDuration, 's', { width: 96, min: 1, max: 60, dec: 1, def: def.normalAccelDuration, title: 'Normal acceleration', tip: 's1.normalAccelDuration' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Time until "Normal accelerat."') + '</span>' + inputBox('S1.timeUntilNormalAccel', d.timeUntilNormalAccel, 's', { width: 96, min: 0, max: 30, dec: 1, def: def.timeUntilNormalAccel, title: 'Time until Normal accel.', tip: 's1.timeUntilNormalAccel' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Duration"Start-up acceleration"') + '</span>' + inputBox('S1.startupAccelDuration', d.startupAccelDuration, 's', { width: 96, min: 1, max: 60, dec: 1, def: def.startupAccelDuration, title: 'Start-up acceleration', tip: 's1.startupAccelDuration' }) + '</div>' +
      '</div>' +
    '</div>';
  }

  // ===== S2: Speed Curve =====
  function renderS2(data) {
    const s2 = data.S2;
    const maxSpd = Math.max.apply(null, s2.steps.map(function (x) { return x.speed; })) || 18500;
    const rows = s2.steps.map(function (r, idx) {
      const sel = idx === s2.selectedRow ? 'selected' : '';
      return '<tr class="' + sel + '" data-s2-row="' + idx + '">' +
        '<td class="num-right" style="width:56px;">' + r.step + '</td>' +
        '<td class="editable" style="width:98px;" data-s2-edit="ringRail" data-row="' + idx + '">' + r.ringRail + '</td>' +
        '<td class="editable" style="width:116px;" data-s2-edit="speed" data-row="' + idx + '">' + r.speed + '</td>' +
        '<td class="editable" style="width:124px;" data-s2-edit="pct" data-row="' + idx + '">' + Math.round((r.speed / maxSpd) * 100) + '</td>' +
      '</tr>';
    }).join('');

    const dblUp = '<svg viewBox="0 0 16 16" width="12" height="12"><polygon points="8,2 13,8 3,8" fill="#2A3446"/><polygon points="8,8 13,14 3,14" fill="#2A3446"/></svg>';
    const dblDn = '<svg viewBox="0 0 16 16" width="12" height="12"><polygon points="3,2 13,2 8,8" fill="#2A3446"/><polygon points="3,8 13,8 8,14" fill="#2A3446"/></svg>';
    const sglUp = '<svg viewBox="0 0 16 16" width="11" height="11"><polygon points="8,4 13,11 3,11" fill="#2A3446"/></svg>';
    const sglDn = '<svg viewBox="0 0 16 16" width="11" height="11"><polygon points="3,5 13,5 8,12" fill="#2A3446"/></svg>';

    return '<div class="s2-wrap">' +
      '<div class="hmi-scroll-col">' +
        '<div>' +
          '<div class="hmi-scroll-hdr"></div>' +
          '<div class="hmi-scroll-group">' +
            '<button type="button" class="hmi-scroll-btn" data-s2-move="top">' + dblUp + '</button>' +
            '<div class="hmi-page-ind">1/1</div>' +
            '<button type="button" class="hmi-scroll-btn" data-s2-move="bot">' + dblDn + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="hmi-scroll-group">' +
          '<button type="button" class="hmi-scroll-btn" data-s2-move="up">' + sglUp + '</button>' +
          '<button type="button" class="hmi-scroll-btn" data-s2-move="down">' + sglDn + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="s2-table-wrap" data-tip="s2.table">' +
        '<table class="hmi-table">' +
          '<thead><tr>' +
            '<th style="width:56px;white-space:nowrap;">' + tr('Step') + '</th>' +
            '<th style="width:98px;white-space:nowrap;">' + tr('Ring rail') + '</th>' +
            '<th style="width:116px;white-space:nowrap;">' + tr('Speed') + '</th>' +
            '<th style="width:124px;white-space:nowrap;">' + tr('% speed') + ' &nbsp;&gt;</th>' +
          '</tr></thead>' +
          '<tbody>' + rows + '</tbody>' +
        '</table>' +
        '<div class="s2-table-filler"></div>' +
      '</div>' +
      '<div class="s2-details-wrap" data-tip="s2.chart">' +
        '<div class="s2-details-hdr">' + tr('Details') + '</div>' +
        '<div class="s2-details-body">' + C().renderSpeedCurve(s2) + '</div>' +
      '</div>' +
    '</div>';
  }

  // ===== S3: Double Stroke (Exact 1:1 to S3.jpg) =====
  function renderS3(data) {
    const d = data.S3;
    const def = window.EasySpin.DEFAULTS.S3;
    return '<div class="s3-wrap">' +
      '<div class="s3-title">' + tr('Double stroke parameters') + '</div>' +
      '<div class="s3-col">' +
        '<div class="param-block"><span class="hmi-label">' + tr('Tube taper') + '</span>' + toggleBox('S3.tubeTaper', d.tubeTaper, { width: 98, choices: ['1 : 99', '1 : 50', '1 : 40', '1 : 20'], title: 'Tube taper', tip: 's3.tubeTaper' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('RB lowering') + '</span>' + inputBox('S3.rbLowering', d.rbLowering, 'mm', { width: 98, min: 0, max: 30, dec: 0, def: def.rbLowering, title: 'RB lowering', tip: 's3.rbLowering' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Bottom RB stop') + '</span>' + toggleBox('S3.bottomRbStop', d.bottomRbStop, { width: 98, choices: ['On', 'Off'], title: 'Bottom RB stop', tip: 's3.bottomRbStop' }) + '</div>' +
      '</div>' +
      '<div class="s3-chart-box">' + C().renderDoubleStroke(d) + '</div>' +
      '<div class="s3-col s3-col-right">' +
        '<div class="param-block"><span class="hmi-label">' + tr('Stroke height') + '</span>' + inputBox('S3.strokeHeight', d.strokeHeight, 'mm', { width: 98, min: 15, max: 60, dec: 0, def: def.strokeHeight, title: 'Stroke height', tip: 's3.strokeHeight' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Displacement') + '</span>' + inputBox('S3.displacement', d.displacement, 'mm', { width: 98, min: 0.05, max: 2.0, dec: 3, def: def.displacement, title: 'Displacement', tip: 's3.displacement' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Winding length') + '</span>' + inputBox('S3.windingLength', d.windingLength, 'm', { width: 98, min: 2, max: 12, dec: 1, def: def.windingLength, title: 'Winding length', tip: 's3.windingLength' }) + '</div>' +
      '</div>' +
      '<div class="s3-bottom">' +
        '<span class="hmi-label">' + tr('Ring rail speed up/down') + '</span>' +
        toggleBox('S3.speedUpDown', d.speedUpDown, { width: 102, choices: ['1 : 1.0', '1 : 1.5', '1 : 2.0', '1 : 2.5', '2.0 : 1'], title: 'Ring rail speed up/down', tip: 's3.speedUpDown' }) +
      '</div>' +
    '</div>';
  }

  // ===== S4: Layer Control (Exact 1:1 to S4.jpg) =====
  function renderS4(data) {
    const d = data.S4;
    const def = window.EasySpin.DEFAULTS.S4;
    const switchMini = '<svg viewBox="0 0 132 52" width="128" height="48">' +
      '<line x1="6" y1="42" x2="124" y2="42" stroke="#9AA3B5" stroke-width="0.9"/>' +
      '<polyline points="10,42 22,28 28,38 38,24 44,35 54,21 60,32 70,18 76,29 86,15 92,26 102,12 114,42 124,42" fill="none" stroke="#363D4A" stroke-width="1.6"/>' +
      '<polyline points="44,35 54,21 60,32 70,18 76,29 86,15 92,26" fill="none" stroke="#4DC828" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<line x1="44" y1="4" x2="44" y2="48" stroke="#D1282C" stroke-width="1.3"/>' +
      '<line x1="92" y1="4" x2="92" y2="48" stroke="#D1282C" stroke-width="1.3"/>' +
    '</svg>';

    return '<div class="s4-wrap">' +
      '<div class="s4-left">' +
        '<div class="s4-title">' + tr('Layer control parameters') + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Start of normal speed') + '</span>' + inputBox('S4.startNormal', d.startNormal, '%', { width: 96, min: 0, max: 100, dec: 0, def: def.startNormal, title: 'Start of normal speed', tip: 's4.startNormal' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('End of normal speed') + '</span>' + inputBox('S4.endNormal', d.endNormal, '%', { width: 96, min: 0, max: 100, dec: 0, def: def.endNormal, title: 'End of normal speed', tip: 's4.endNormal' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Start of speed increase') + '</span>' + inputBox('S4.startIncrease', d.startIncrease, '%', { width: 96, min: 0, max: 100, dec: 0, def: def.startIncrease, title: 'Start of speed increase', tip: 's4.startIncrease' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('End of speed increase') + '</span>' + inputBox('S4.endIncrease', d.endIncrease, '%', { width: 96, min: 0, max: 100, dec: 0, def: def.endIncrease, title: 'End of speed increase', tip: 's4.endIncrease' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Speed increase') + '</span>' + inputBox('S4.speedIncrease', d.speedIncrease, '%', { width: 96, min: 0, max: 15, dec: 0, def: def.speedIncrease, title: 'Speed increase', tip: 's4.speedIncrease' }) + '</div>' +
      '</div>' +
      '<div class="s4-chart-box">' + C().renderLayerControl(d, data.S3) + '</div>' +
      '<div class="s4-right">' +
        '<div class="s4-title">' + tr('Switching points') + '</div>' +
        '<div class="s4-switch-group">' +
          '<span class="hmi-label" style="margin-bottom:3px;">' + tr('Layer control Off') + '</span>' +
          inputBox('S4.switchOff', d.switchOff, 'mm', { width: 96, min: 0, max: 196, dec: 0, def: def.switchOff, title: 'Layer control Off', tip: 's4.switchOff' }) +
          '<div style="margin:6px 0 4px;">' + switchMini + '</div>' +
          inputBox('S4.switchOn', d.switchOn, 'mm', { width: 96, min: 0, max: 196, dec: 0, def: def.switchOn, title: 'Layer control On', tip: 's4.switchOn' }) +
          '<span class="hmi-label" style="margin-top:3px;">' + tr('Layer control On') + '</span>' +
        '</div>' +
        '<div class="s4-status-group">' +
          '<span class="hmi-label">' + tr('Status') + '</span>' +
          toggleBox('S4.status', d.status, { dropdown: true, width: 108, choices: ['Off', 'On'], title: 'Layer control status', tip: 's4.status' }) +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // ===== S5: Cop base & OptiStart (Exact 1:1 to S5.jpg) =====
  function renderS5(data) {
    const d = data.S5;
    const def = window.EasySpin.DEFAULTS.S5;

    // Shaped yarn cop silhouette with green bottom chamfer (matches s5_ref_copbase.png)
    const copIconSvg = '<svg viewBox="0 0 44 88" width="40" height="80">' +
      '<defs><linearGradient id="s5CopGrad" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0%" stop-color="#8A93A5"/>' +
        '<stop offset="28%" stop-color="#ECEEF4"/>' +
        '<stop offset="68%" stop-color="#C9CFD9"/>' +
        '<stop offset="100%" stop-color="#80899C"/>' +
      '</linearGradient></defs>' +
      '<rect x="18" y="4" width="8" height="7" fill="#E3E6EE" stroke="#4D5464" stroke-width="1"/>' +
      '<polygon points="18,11 26,11 32,26 32,71 27,82 17,82 12,71 12,26" fill="url(#s5CopGrad)" stroke="#4B5262" stroke-width="1.2"/>' +
      '<line x1="13" y1="71" x2="17" y2="81" stroke="#62B528" stroke-width="2.2"/>' +
      '<line x1="31" y1="71" x2="27" y2="81" stroke="#62B528" stroke-width="2.2"/>' +
      '<rect x="18" y="82" width="8" height="4" fill="#D5DAE5" stroke="#4D5464" stroke-width="1"/>' +
    '</svg>';

    // Ring traveller + circular arrow CLOCKWISE (arrowhead pointing UP on the RIGHT side — matches s5_ref_optistart.png!)
    const optiIconSvg = '<svg viewBox="0 0 74 78" width="66" height="70">' +
      '<path d="M27 25 A19 19 0 1 0 56 36" fill="none" stroke="#363B46" stroke-width="3" stroke-linecap="round"/>' +
      '<polygon points="50.5,39 56.5,27.5 61.5,39.5" fill="#363B46"/>' +
      '<path d="M40 8 H51 V30 H40 V25 H45 V13 H40 Z" fill="#E3E7F0" stroke="#3E4656" stroke-width="1.2"/>' +
      '<line x1="36" y1="14" x2="40" y2="14" stroke="#3E4656" stroke-width="1.2"/>' +
      '<line x1="36" y1="24" x2="40" y2="24" stroke="#3E4656" stroke-width="1.2"/>' +
      '<rect x="35" y="13" width="3" height="12" rx="1" fill="#CFD5E2" stroke="#4E586B" stroke-width="0.9"/>' +
    '</svg>';

    // Cop base white borderless diagram (exact 1:1 to s5_ref_chart1.png)
    const copBaseChartSvg = '<svg viewBox="0 0 226 122" width="226" height="122">' +
      '<rect x="0" y="0" width="226" height="122" fill="#FAF9FC"/>' +
      // Faint grid
      (function () {
        let g = '';
        for (let x = 22; x < 226; x += 22) g += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="122" stroke="#ECEEF4" stroke-width="0.8"/>';
        for (let y = 20; y < 122; y += 20) g += '<line x1="0" y1="' + y + '" x2="226" y2="' + y + '" stroke="#ECEEF4" stroke-width="0.8"/>';
        return g;
      })() +
      // Faint vertical ticks framing the red arrow zone
      '<line x1="20" y1="74" x2="20" y2="100" stroke="#D2D6E2" stroke-width="0.8"/>' +
      '<line x1="36" y1="74" x2="36" y2="100" stroke="#D2D6E2" stroke-width="0.8"/>' +
      // TWO horizontal dashed lines on the left -> continuing as rising envelopes on the right
      '<line x1="8" y1="74" x2="78" y2="74" stroke="#6E7482" stroke-width="0.9" stroke-dasharray="3,2.5"/>' +
      '<line x1="78" y1="74" x2="226" y2="18" stroke="#8C92A2" stroke-width="0.85" stroke-dasharray="3,2.5"/>' +
      '<line x1="8" y1="97" x2="88" y2="97" stroke="#6E7482" stroke-width="0.9" stroke-dasharray="3,2.5"/>' +
      '<line x1="88" y1="97" x2="226" y2="70" stroke="#6E7482" stroke-width="0.9" stroke-dasharray="3,2.5"/>' +
      // TWO SEPARATE short red arrows facing INWARD (NOT connected!)
      // Top red arrow pointing DOWN toward upper dashed line
      '<line x1="28" y1="53" x2="28" y2="66" stroke="#D9282E" stroke-width="2.2"/>' +
      '<polygon points="23.5,63 32.5,63 28,72" fill="#D9282E"/>' +
      // Bottom red arrow pointing UP toward lower dashed line
      '<line x1="28" y1="115" x2="28" y2="104" stroke="#D9282E" stroke-width="2.2"/>' +
      '<polygon points="23.5,107 32.5,107 28,98" fill="#D9282E"/>' +
      // Black initial stroke: flat bottom -> steep peak -> down to upper dashed line
      '<polyline fill="none" stroke="#363842" stroke-width="2.1" stroke-linejoin="round" points="10,111 26,111 54,23 78,74"/>' +
      // Green progressive zigzag (exact match: 5 inner peaks + 6th peak hitting right edge)
      '<polyline fill="none" stroke="#5AC22E" stroke-width="1.8" stroke-linejoin="round" points="78,74 88,97 99,70 107,93 117,61 127,89 140,49 150,84 166,35 176,79 194,25 204,74 218,21 226,46"/>' +
    '</svg>';

    // OptiStart white borderless diagram with ALL 4 dashed guide lines (exact 1:1 to s5_ref_chart2.png)
    const optiStartChartSvg = '<svg viewBox="0 0 226 112" width="226" height="112">' +
      '<rect x="0" y="0" width="226" height="112" fill="#FAF9FC"/>' +
      (function () {
        let g = '';
        for (let x = 22; x < 226; x += 22) g += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="112" stroke="#F0F1F6" stroke-width="0.7"/>';
        for (let y = 19; y < 112; y += 19) g += '<line x1="0" y1="' + y + '" x2="226" y2="' + y + '" stroke="#F0F1F6" stroke-width="0.7"/>';
        return g;
      })() +
      // 4 dashed gray guide lines
      '<line x1="12" y1="36" x2="58" y2="36" stroke="#6E7380" stroke-width="0.95" stroke-dasharray="3.5,2.5"/>' +
      '<line x1="12" y1="96" x2="36" y2="96" stroke="#6E7380" stroke-width="0.95" stroke-dasharray="3.5,2.5"/>' +
      '<line x1="36" y1="83" x2="36" y2="108" stroke="#6E7380" stroke-width="0.95" stroke-dasharray="3.5,2.5"/>' +
      '<line x1="194" y1="10" x2="194" y2="108" stroke="#6E7380" stroke-width="0.95" stroke-dasharray="3.5,2.5"/>' +
      // Black trapezoid ramp: steep rise -> knee -> gentle slope -> flat top -> steep drop
      '<polyline fill="none" stroke="#363942" stroke-width="2" stroke-linejoin="round" points="36,96 48,43 85,20 205,20 218,96"/>' +
      // Green OptiStart ramp starting on the gentle slope (exact intersection with upper dashed line)
      '<line x1="58" y1="36" x2="194" y2="20" stroke="#5AC22E" stroke-width="2.1"/>' +
      // Blue vertical double-headed arrow strictly between upper & lower horizontal dashed lines
      '<line x1="22" y1="45" x2="22" y2="87" stroke="#2275E0" stroke-width="2.2"/>' +
      '<polygon points="17.5,48 26.5,48 22,37" fill="#2275E0"/>' +
      '<polygon points="17.5,84 26.5,84 22,95" fill="#2275E0"/>' +
      // Red horizontal double-headed arrow strictly between left & right vertical dashed lines
      '<line x1="45" y1="96" x2="185" y2="96" stroke="#D92B30" stroke-width="2.2"/>' +
      '<polygon points="48,91.5 48,100.5 37,96" fill="#D92B30"/>' +
      '<polygon points="182,91.5 182,100.5 193,96" fill="#D92B30"/>' +
    '</svg>';

    const copPct = d.copBaseRemaining > 0 ? Math.min(100, d.copBaseRemaining * 10) : 0;
    const optiPct = d.optiStartRemaining > 0 ? Math.min(100, (d.optiStartRemaining / Math.max(1, d.optiStartDuration)) * 100) : 0;

    return '<div class="s5-wrap">' +
      // ===== Top Section: Cop base =====
      '<div class="s5-section">' +
        '<div class="s5-grid">' +
          '<div class="s5-left-col">' +
            '<div class="s5-left-icon" style="margin-right:16px;margin-bottom:6px;">' + copIconSvg + '</div>' +
            '<div class="s5-rem-row"><span class="hmi-label">' + tr('Remaining double strokes') + '</span></div>' +
            '<div class="s5-progress"><div class="s5-progress-fill green" style="width:' + copPct + '%;"></div></div>' +
          '</div>' +
          '<div class="s5-diagram-col">' +
            '<div class="s5-sec-title">' + tr('Cop base') + '</div>' +
            copBaseChartSvg +
            '<span class="hmi-label" style="align-self:flex-start;padding-left:20px;margin-top:2px;">' + d.copBaseRemaining + '</span>' +
          '</div>' +
          '<div class="s5-ctrl-col" style="align-self:flex-end;padding-bottom:10px;">' +
            '<div class="param-block" style="align-items:center;"><span class="hmi-label">' + tr('Initial stroke') + '</span>' +
              '<div class="param-row-inline" style="gap:10px;"><span class="s5-dot red"></span>' + inputBox('S5.copBaseInitialStroke', d.copBaseInitialStroke, '%', { width: 96, min: 10, max: 100, dec: 0, def: def.copBaseInitialStroke, title: 'Initial stroke', tip: 's5.copBaseInitialStroke' }) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="s5-drop-col" style="align-items:flex-end;padding-bottom:10px;">' +
            toggleBox('S5.copBaseOn', d.copBaseOn, { dropdown: true, width: 150, choices: ['On', 'Off'], title: 'Cop base', tip: 's5.copBaseOn' }) +
          '</div>' +
        '</div>' +
      '</div>' +
      // ===== Bottom Section: OptiStart =====
      '<div class="s5-section">' +
        '<div class="s5-grid">' +
          '<div class="s5-left-col">' +
            '<div class="s5-left-icon" style="margin-right:10px;margin-bottom:8px;">' + optiIconSvg + '</div>' +
            '<div class="s5-rem-row"><span class="hmi-label">' + tr('Remaining time') + '</span></div>' +
            '<div class="s5-progress"><div class="s5-progress-fill yellow" style="width:' + optiPct + '%;"></div></div>' +
          '</div>' +
          '<div class="s5-diagram-col">' +
            '<div class="s5-sec-title">' + tr('OptiStart') + '</div>' +
            optiStartChartSvg +
            '<span class="hmi-label" style="align-self:flex-start;padding-left:28px;margin-top:2px;">' + d.optiStartRemaining + ' min</span>' +
          '</div>' +
          '<div class="s5-ctrl-col" style="align-self:flex-end;padding-bottom:12px;">' +
            '<div class="param-block" style="align-items:center;"><span class="hmi-label">' + tr('Duration') + '</span>' +
              '<div class="param-row-inline" style="gap:10px;"><span class="s5-dot red"></span>' + inputBox('S5.optiStartDuration', d.optiStartDuration, 'min', { width: 96, min: 10, max: 600, dec: 0, def: def.optiStartDuration, title: 'OptiStart Duration', tip: 's5.optiStartDuration' }) + '</div>' +
            '</div>' +
            '<div class="param-block" style="align-items:center;"><span class="hmi-label">' + tr('Initial spindle speed') + '</span>' +
              '<div class="param-row-inline" style="gap:10px;"><span class="s5-dot blue"></span>' + inputBox('S5.optiStartInitSpeed', d.optiStartInitSpeed, '%', { width: 96, min: 30, max: 100, dec: 0, def: def.optiStartInitSpeed, title: 'Initial spindle speed', tip: 's5.optiStartInitSpeed' }) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="s5-drop-col" style="align-items:flex-end;padding-bottom:12px;">' +
            toggleBox('S5.optiStartOn', d.optiStartOn, { dropdown: true, width: 150, choices: ['Off', 'On'], title: 'OptiStart', tip: 's5.optiStartOn' }) +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // ===== S6: Final Spinning (Exact 1:1 to S6.jpg) =====
  function renderS6(data) {
    const d = data.S6;
    const def = window.EasySpin.DEFAULTS.S6;
    const tipLocked = d.tipWindingOn !== 'On';
    const tipPosUnit = tipLocked
      ? '<div class="param-row-inline" style="gap:6px;">' +
          inputBox('S6.tipWindingPos', d.tipWindingPos, '', { width: 96, disabled: true, min: 0, max: 40, dec: 0, def: def.tipWindingPos, title: 'Tip winding position', tip: 's6.tipWindingPos' }) +
          '<span class="hmi-unit s6-unit-disabled">mm</span>' +
        '</div>'
      : inputBox('S6.tipWindingPos', d.tipWindingPos, 'mm', { width: 96, disabled: false, min: 0, max: 40, dec: 0, def: def.tipWindingPos, title: 'Tip winding position', tip: 's6.tipWindingPos' });

    return '<div class="s6-layout">' +
      '<div class="s6-left-col">' +
        '<div class="param-block"><span class="hmi-label">' + tr('Max. ring rail height') + '</span>' + inputBox('S6.maxRingRailHeight', d.maxRingRailHeight, 'mm', { width: 100, min: 150, max: 230, dec: 0, def: def.maxRingRailHeight, title: 'Max. ring rail height', tip: 's6.maxRingRailHeight' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Position "Cop full"') + '</span>' + inputBox('S6.copFullPos', d.copFullPos, 'mm', { width: 100, min: 80, max: 210, dec: 0, def: def.copFullPos, title: 'Position Cop full', tip: 's6.copFullPos' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('No. of backwinding wraps') + '</span>' + inputBox('S6.backwindingWraps', d.backwindingWraps, '', { width: 100, min: 0, max: 10, dec: 1, def: def.backwindingWraps, title: 'Backwinding wraps', tip: 's6.backwindingWraps' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('No. of underwinding wraps') + '</span>' + inputBox('S6.underwindingWraps', d.underwindingWraps, '', { width: 100, min: 0, max: 10, dec: 1, def: def.underwindingWraps, title: 'Underwinding wraps', tip: 's6.underwindingWraps' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Underwinding delivery') + '</span>' + inputBox('S6.underwindingDelivery', d.underwindingDelivery, 'm/min', { width: 100, min: 1, max: 15, dec: 1, def: def.underwindingDelivery, title: 'Underwinding delivery', tip: 's6.underwindingDelivery' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Duration "Normal delay"') + '</span>' + inputBox('S6.normalDelay', d.normalDelay, 's', { width: 100, min: 0, max: 60, dec: 1, def: def.normalDelay, title: 'Normal delay', tip: 's6.normalDelay' }) + '</div>' +
      '</div>' +
      '<div class="s6-chart-box">' + C().renderFinalSpinning(d) + '</div>' +
      '<div class="s6-right-col">' +
        '<div class="param-block"><span class="hmi-label">' + tr('No. of tip winding wraps') + '</span>' +
          '<div class="param-row-inline" style="gap:8px;">' +
            inputBox('S6.tipWindingWraps', d.tipWindingWraps, '', { width: 96, disabled: tipLocked, min: 0, max: 10, dec: 1, def: def.tipWindingWraps, title: 'Tip winding wraps', tip: 's6.tipWindingWraps' }) +
            toggleBox('S6.tipWindingOn', d.tipWindingOn, { width: 96, choices: ['Off', 'On'], title: 'Tip winding', tip: 's6.tipWindingOn' }) +
          '</div>' +
        '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Tip winding position') + '</span>' + tipPosUnit + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('RB speed-final spinning up') + '</span>' + inputBox('S6.rbSpeedFinalUp', d.rbSpeedFinalUp, 'mm/s', { width: 96, min: 5, max: 80, dec: 0, def: def.rbSpeedFinalUp, title: 'RB speed-final spinning up', tip: 's6.rbSpeedFinalUp' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('RB speed-final spinning max.') + '</span>' + inputBox('S6.rbSpeedFinalMax', d.rbSpeedFinalMax, 'mm/s', { width: 96, min: 10, max: 120, dec: 0, def: def.rbSpeedFinalMax, title: 'RB speed-final spinning max.', tip: 's6.rbSpeedFinalMax' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Yarn guide opening position') + '</span>' + inputBox('S6.yarnGuideOpenPos', d.yarnGuideOpenPos, 'mm', { width: 96, min: -20, max: 20, dec: 0, def: def.yarnGuideOpenPos, title: 'Yarn guide opening pos.', tip: 's6.yarnGuideOpenPos' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Underwinding position') + '</span>' + inputBox('S6.underwindingPos', d.underwindingPos, 'mm', { width: 96, min: -30, max: 10, dec: 0, def: def.underwindingPos, title: 'Underwinding position', tip: 's6.underwindingPos' }) + '</div>' +
      '</div>' +
    '</div>';
  }

  // ===== S7: Draft / Twist & Spindle Drive (Exact 1:1 to S7.jpg) =====
  function renderS7(data) {
    const d = data.S7;
    const def = window.EasySpin.DEFAULTS.S7;
    // Left table (37) has EXACTLY 1 blank row above (35..40) + 2 blank rows below = 9 rows total matching table 47 (44..52)
    const blankRow = '<tr><td class="gear-blank">&nbsp;</td><td class="gear-blank">&nbsp;</td></tr>';
    const rows37 = blankRow + d.gearTable37.map(function (r) {
      const sel = (d.gearTop === 37 && d.gearBottom === r[0]) ? 'selected-gear' : '';
      return '<tr class="' + sel + '" data-gear="37:' + r[0] + ':' + r[1] + '"><td class="gear-tooth">' + r[0] + '</td><td>' + r[1].toFixed(2) + '</td></tr>';
    }).join('') + blankRow + blankRow;
    const rows47 = d.gearTable47.map(function (r) {
      // Do not show harsh red outline on default 47:47 load (matches s7_g_tables.png cleanly)
      const sel = (d.gearTop === 47 && d.gearBottom === r[0] && r[0] !== 47) ? 'selected-gear' : '';
      return '<tr class="' + sel + '" data-gear="47:' + r[0] + ':' + r[1] + '"><td class="gear-tooth">' + r[0] + '</td><td>' + r[1].toFixed(2) + '</td></tr>';
    }).join('');

    // 7 slender perspective spindles ascending diagonally — ZERO top clipping, glossy whorls & flanged collars (1:1 to s7_ref_spindles_full.png)
    const spindles7Svg = '<svg viewBox="0 0 186 134" width="182" height="126">' +
      // Lower spindle stems behind/below rail (spindles 3..7 clearly descend past rail bottom)
      [0, 1, 2, 3, 4, 5, 6].map(function (i) {
        const cx = 18 + i * 24;
        const baseY = 112 - i * 8.2;
        return '<rect x="' + (cx - 3.2) + '" y="' + (baseY + 8) + '" width="6.4" height="22" fill="#ECEEF4" stroke="#586070" stroke-width="0.8"/>';
      }).join('') +
      // Thicker tilted pale blue-gray spindle rail
      '<polygon points="4,108 182,42 182,66 4,126" fill="#C4CCE0" stroke="#687285" stroke-width="0.95"/>' +
      [0, 1, 2, 3, 4, 5, 6].map(function (i) {
        const cx = 18 + i * 24;
        const baseY = 112 - i * 8.2;
        const topY = baseY - 44; // min topY (i=6): 112-49.2-44 = +18.8 -> ZERO clipping!
        return '' +
          // White lower hex/flange collar
          '<rect x="' + (cx - 5.2) + '" y="' + (baseY + 1) + '" width="10.4" height="6.5" rx="1" fill="#E3E6EE" stroke="#3E4554" stroke-width="0.8"/>' +
          // Glossy black spherical whorl with specular highlight dot
          '<ellipse cx="' + cx + '" cy="' + (baseY - 3) + '" rx="7.2" ry="5.5" fill="#1F242E" stroke="#101318" stroke-width="0.7"/>' +
          '<circle cx="' + (cx - 2.3) + '" cy="' + (baseY - 4.8) + '" r="1.4" fill="#D5DAE6"/>' +
          // White upper stepped collar
          '<rect x="' + (cx - 4.2) + '" y="' + (baseY - 10) + '" width="8.4" height="3.6" fill="#EDF0F6" stroke="#3E4554" stroke-width="0.7"/>' +
          // Slender white tube with stepped dark-gray rounded tip cap
          '<rect x="' + (cx - 2.8) + '" y="' + topY + '" width="5.6" height="' + (baseY - topY - 10) + '" rx="1.2" fill="#F5F7FA" stroke="#4D5566" stroke-width="0.85"/>' +
          '<path d="M' + (cx - 2.8) + ' ' + (topY + 4.5) + ' Q' + cx + ' ' + (topY - 2) + ' ' + (cx + 2.8) + ' ' + (topY + 4.5) + ' Z" fill="#9AA2B4" stroke="#4D5566" stroke-width="0.8"/>' +
          '<line x1="' + (cx - 2.8) + '" y1="' + (topY + 7.5) + '" x2="' + (cx + 2.8) + '" y2="' + (topY + 7.5) + '" stroke="#6E7688" stroke-width="0.75"/>' +
          // Thin light-gray circular rotation arrow wrapping shaft + small dark arrow mark on left
          '<path d="M' + (cx - 9.5) + ' ' + (topY + 20) + ' A10.5 4.8 0 1 0 ' + (cx + 9.5) + ' ' + (topY + 20) + '" fill="none" stroke="#9AA2B4" stroke-width="0.95"/>' +
          '<polygon points="' + (cx - 11.2) + ',' + (topY + 17) + ' ' + (cx - 7.8) + ',' + (topY + 19.5) + ' ' + (cx - 11.5) + ',' + (topY + 22.2) + '" fill="#363C4A"/>';
      }).join('') +
    '</svg>';

    return '<div class="s7-wrap">' +
      // Band 1: Draft / twist
      '<div class="s7-band" style="padding-top:8px;padding-bottom:6px;">' +
        '<div class="s7-top-grid">' +
          '<div style="display:flex;flex-direction:column;gap:24px;padding-top:16px;">' +
            '<div style="display:flex;justify-content:space-between;font-size:13px;padding-right:8px;"><span class="hmi-label">' + tr('Current draft') + '</span><span style="font-variant-numeric:tabular-nums;color:#2E3542;">' + d.currentDraft.toFixed(2) + '</span></div>' +
            '<div style="display:flex;justify-content:space-between;font-size:13px;padding-right:8px;"><span class="hmi-label">' + tr('Current twist') + '</span><span style="font-variant-numeric:tabular-nums;color:#2E3542;">' + d.currentTwist.toFixed(1) + '</span></div>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;align-items:center;">' +
            '<div class="s7-sec-title" style="margin-bottom:2px;">' + tr('Draft / twist') + '</div>' +
            I().renderDraftTwistGraphic() +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:12px;">' +
            '<div class="param-block s7-val-input"><span class="hmi-label" style="text-align:center;">' + tr('Offset draft') + '</span>' +
              '<div class="param-row-inline">' + I().deltaDotsIcon('green', 'red') + inputBox('S7.offsetDraft', d.offsetDraft, '%', { width: 92, min: -20, max: 20, dec: 2, def: def.offsetDraft, title: 'Offset draft', tip: 's7.offsetDraft' }) + '</div>' +
            '</div>' +
            '<div class="param-block s7-val-input"><span class="hmi-label" style="text-align:center;">' + tr('Offset twist') + '</span>' +
              '<div class="param-row-inline">' + I().deltaDotsIcon('blue', 'red') + inputBox('S7.offsetTwist', d.offsetTwist, '%', { width: 92, min: -20, max: 20, dec: 2, def: def.offsetTwist, title: 'Offset twist', tip: 's7.offsetTwist' }) + '</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start;padding-left:10px;">' +
            '<div class="param-block s7-val-input"><span class="hmi-label">' + tr('Nominal draft') + '</span>' + inputBox('S7.nominalDraft', d.nominalDraft, '', { width: 98, min: 10, max: 90, dec: 2, def: def.nominalDraft, title: 'Nominal draft', tip: 's7.nominalDraft' }) + '</div>' +
            '<div class="param-block"><span class="hmi-label">' + tr('Yarn meas./labor') + '</span>' +
              '<div class="param-row-inline"><button type="button" class="hmi-btn" style="width:98px;height:38px;">' + I().yarnCalipersIcon() + '</button><span class="hmi-unit">' + d.yarnUnit + '</span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      // Band 2: Break draft
      '<div class="s7-band" style="padding-top:6px;padding-bottom:6px;">' +
        '<div class="s7-mid-grid">' +
          '<div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start;padding-top:2px;">' +
            '<div class="s7-sec-title" style="align-self:flex-start;margin-left:96px;margin-bottom:6px;">' + tr('Break draft') + '</div>' +
            '<div style="display:flex;gap:38px;font-size:13px;padding-left:2px;"><span class="hmi-label">' + tr('Break draft') + '</span><span style="font-variant-numeric:tabular-nums;color:#2E3542;">' + d.breakDraft.toFixed(3) + '</span></div>' +
            '<button type="button" class="hmi-btn" style="width:96px;height:40px;margin-left:4px;" data-tip="s7.gearTable">' + I().gearBtnIcon() + '</button>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:24px;align-items:center;">' +
            '<div class="param-row-inline s7-val-input"><span style="width:9px;height:36px;background:#F7EE2A;border:1px solid #6E6800;display:inline-block;"></span>' + inputBox('S7.gearTop', d.gearTop, '', { width: 84, min: 30, max: 60, dec: 0, def: 47, title: 'Upper gear teeth' }) + '</div>' +
            '<div class="param-row-inline s7-val-input"><span style="width:9px;height:36px;background:#7AE828;border:1px solid #2A6E0A;display:inline-block;"></span>' + inputBox('S7.gearBottom', d.gearBottom, '', { width: 84, min: 30, max: 60, dec: 0, def: 47, title: 'Lower gear teeth' }) + '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;justify-content:center;">' + I().renderGearTrainDiagram() + '</div>' +
          '<div style="display:flex;justify-content:flex-start;padding-left:4px;" data-tip="s7.gearTable">' +
            '<div class="gear-tables">' +
              '<table class="gear-tbl"><thead><tr><th colspan="2"><span class="gear-hdr-pill">37</span></th></tr></thead><tbody>' + rows37 + '</tbody></table>' +
              '<table class="gear-tbl"><thead><tr><th colspan="2"><span class="gear-hdr-pill">47</span></th></tr></thead><tbody>' + rows47 + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      // Band 3: Spindle drive
      '<div class="s7-band">' +
        '<div class="s7-bot-grid">' +
          '<div style="display:flex;align-items:center;">' + spindles7Svg + '</div>' +
          '<div style="display:flex;flex-direction:column;align-items:center;">' +
            '<div class="s7-sec-title" style="margin-bottom:2px;">' + tr('Spindle drive') + '</div>' +
            C().renderSpindleDrive() +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:14px;">' +
            '<div class="param-block s7-val-input"><span class="hmi-label" style="text-align:center;">' + tr('Run-out frequency') + '</span><div class="param-row-inline"><span class="s7-dot green"></span>' + inputBox('S7.runOutFreq', d.runOutFreq, 'Hz', { width: 88, min: 0.1, max: 5, dec: 1, def: def.runOutFreq, title: 'Run-out frequency', tip: 's7.runOutFreq' }) + '</div></div>' +
            '<div class="param-block s7-val-input"><span class="hmi-label" style="text-align:center;">' + tr('Start voltage') + '</span><div class="param-row-inline"><span class="s7-dot blue"></span>' + inputBox('S7.startVoltage', d.startVoltage, 'V', { width: 88, min: 0, max: 40, dec: 1, def: def.startVoltage, title: 'Start voltage', tip: 's7.startVoltage' }) + '</div></div>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:14px;">' +
            '<div class="param-block s7-val-input"><span class="hmi-label" style="text-align:center;">' + tr('Spindle brake') + '</span><div class="param-row-inline"><span class="s7-dot yellow"></span>' + toggleBox('S7.spindleBrake', d.spindleBrake, { width: 92, choices: ['Yes', 'No'], title: 'Spindle brake', tip: 's7.spindleBrake' }) + '</div></div>' +
            '<div class="param-block s7-val-input"><span class="hmi-label" style="text-align:center;">' + tr('Boot-up ramp duration') + '</span><div class="param-row-inline"><span class="s7-dot red"></span>' + inputBox('S7.bootUpRamp', d.bootUpRamp, 's', { width: 88, min: 1, max: 30, dec: 1, def: def.bootUpRamp, title: 'Boot-up ramp duration', tip: 's7.bootUpRamp' }) + '</div></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // ===== S8: OptiSuction (Exact 1:1 to S8.jpg) =====
  function renderS8(data) {
    const d = data.S8;
    const def = window.EasySpin.DEFAULTS.S8;
    const p2Low = d.lowPress2 < d.nomLowPress - 10;
    const p1Low = d.lowPress1 < d.nomLowPress - 10;
    // Scale Low-pressure bars over 0..180% matching real HMI bar lengths (41.34% -> ~23%, 68.27% -> ~38%)
    const lp2W = Math.min(100, (d.lowPress2 / 180) * 100).toFixed(1);
    const lp1W = Math.min(100, (d.lowPress1 / 180) * 100).toFixed(1);
    const fu2W = Math.min(100, (d.fuFreq2 / d.nomFreq) * 100).toFixed(1);
    const fu1W = Math.min(100, (d.fuFreq1 / d.nomFreq) * 100).toFixed(1);

    return '<div class="s8-wrap">' +
      '<div class="s8-left">' +
        '<div class="s8-title">' + tr('OptiSuction') + '</div>' +
        '<div class="s8-meters">' +
          '<div><div class="s8-meter-hdr"><span>' + tr('Low-pressure 2') + '</span><span>' + d.lowPress2.toFixed(2) + ' %</span></div><div class="s8-progress"><div class="s8-progress-fill ' + (p2Low ? 'red' : 'green') + '" style="width:' + lp2W + '%;"></div></div></div>' +
          '<div><div class="s8-meter-hdr"><span>' + tr('Low-pressure') + '</span><span>' + d.lowPress1.toFixed(2) + ' %</span></div><div class="s8-progress"><div class="s8-progress-fill ' + (p1Low ? 'red' : 'green') + '" style="width:' + lp1W + '%;"></div></div></div>' +
          '<div><div class="s8-meter-hdr"><span>' + tr('FU frequency 2') + '</span><span>' + d.fuFreq2.toFixed(2) + ' Hz</span></div><div class="s8-progress"><div class="s8-progress-fill green" style="width:' + fu2W + '%;"></div></div></div>' +
          '<div><div class="s8-meter-hdr"><span>' + tr('FU frequency') + '</span><span>' + d.fuFreq1.toFixed(2) + ' Hz</span></div><div class="s8-progress"><div class="s8-progress-fill green" style="width:' + fu1W + '%;"></div></div></div>' +
        '</div>' +
        '<div class="s8-duct-box">' + I().renderOptiSuctionGraphic() + '</div>' +
      '</div>' +
      '<div class="s8-right">' +
        '<div class="param-block"><span class="hmi-label">' + tr('Nom. low-pressure') + '</span>' + inputBox('S8.nomLowPress', d.nomLowPress, '%', { width: 108, min: 10, max: 100, dec: 2, def: def.nomLowPress, title: 'Nom. low-pressure', tip: 's8.nomLowPress' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Nominal frequency') + '</span>' + inputBox('S8.nomFreq', d.nomFreq, 'Hz', { width: 108, min: 30, max: 200, dec: 2, def: def.nomFreq, title: 'Nominal frequency', tip: 's8.nomFreq' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Wait until pressure is present') + '</span>' + toggleBox('S8.waitUntilPress', d.waitUntilPress, { width: 108, choices: ['Off', 'On'], title: 'Wait until pressure', tip: 's8.waitUntilPress' }) + '</div>' +
        '<div class="param-block"><span class="hmi-label">' + tr('Delay time low-pressure error') + '</span>' + inputBox('S8.delayLowPressError', d.delayLowPressError, 's', { width: 108, min: 0, max: 900, dec: 0, def: def.delayLowPressError, title: 'Delay time error', tip: 's8.delayLowPressError' }) + '</div>' +
        '<div class="s8-opti-drop">' + toggleBox('S8.optiSuctionOn', d.optiSuctionOn, { dropdown: true, width: 112, choices: ['On', 'Off'], title: 'OptiSuction' }) + '</div>' +
      '</div>' +
    '</div>';
  }

  // ===== S9: Traveling Cleaner (Exact 1:1 to S9.jpg) =====
  function renderS9(data) {
    const d = data.S9;
    const def = window.EasySpin.DEFAULTS.S9;
    const check = I().checkCircleIcon(15);
    return '<div class="s9-wrap">' +
      '<div class="s9-title">' + tr('Traveling cleaner') + '</div>' +
      '<div class="s9-machine-layer">' + I().renderTravelingCleanerGraphic() + '</div>' +
      '<div class="s9-status-row">' +
        '<div class="s9-badges">' +
          '<div class="s9-badge">' + I().s9BadgeIcon(0) + check + '</div>' +
          '<span class="s9-badge-sep"></span>' +
          '<div class="s9-badge">' + I().s9BadgeIcon(1) + check + '</div>' +
          '<span class="s9-badge-sep"></span>' +
          '<div class="s9-badge">' + I().s9BadgeIcon(2) + check + '</div>' +
          '<span class="s9-badge-sep"></span>' +
          '<div class="s9-badge">' + I().s9BadgeIcon(3) + check + '</div>' +
          '<span class="s9-badge-sep-blue"></span>' +
          '<div class="s9-badge">' + I().s9BadgeIcon(4) + I().checkCircleIcon(22) + '</div>' +
        '</div>' +
        '<span class="hmi-label" style="margin-top:6px;">' + tr('Traveling cleaner free') + '</span>' +
      '</div>' +
      '<div class="s9-bottom-left">' +
        '<span class="hmi-label">' + tr('Time trav. cleaner/spindle') + '</span>' +
        '<div class="param-row-inline">' +
          inputBox('S9.timePerSpindle', d.timePerSpindle, 's', { width: 88, min: 1, max: 30, dec: 1, def: def.timePerSpindle, title: 'Time trav. cleaner/spindle', tip: 's9.timePerSpindle' }) +
          '<button type="button" class="hmi-btn s9-mode-btn" style="width:102px;height:38px;margin-left:38px;">' + I().s9ModeBtnIcon(d.autoRunMode) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="s9-sensors" data-tip="s9.sensors">' +
        '<div class="s9-sensor-row" style="justify-content:flex-end;">' +
          '<span class="s9-sensor-mark">' + I().bareCrossIcon(15) + '</span>' +
          inputBox('S9.distUpper', d.distUpper, 'mm', { width: 86, min: 0, max: 250, dec: 0, def: def.distUpper, title: 'Upper sensor' }) +
        '</div>' +
        '<div class="s9-sensor-row" style="justify-content:flex-end;height:28px;">' +
          '<span class="s9-mid-val">' + d.distMid + '</span><span class="hmi-unit">mm</span>' +
        '</div>' +
        '<div class="s9-sensor-row" style="justify-content:flex-end;">' +
          '<button type="button" class="hmi-btn" style="width:96px;height:38px;margin-right:34px;">' + I().wrenchLedBtnIcon() + '</button>' +
          '<span class="s9-sensor-mark">' + I().bareCheckIcon(16) + '</span>' +
          inputBox('S9.distLower', d.distLower, 'mm', { width: 86, min: 0, max: 250, dec: 0, def: def.distLower, title: 'Lower sensor' }) +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // ===== S10: Clamping spindle - ZUW =====
  function renderS10(data) {
    const d = data.S10;
    const def = window.EasySpin.DEFAULTS.S10;
    return '<div class="s10-wrap">' +
      '<div class="s10-title">' + tr('Clamping spindle - ZUW (ZeroUnderWinding)') + '</div>' +
      '<div class="s10-body">' +
        '<div class="s10-photo-frame" data-tip="s10.zuw">' + I().renderZuwSpindleGraphic() + '</div>' +
        '<div class="s10-params">' +
          '<div class="param-block s10-param"><span class="hmi-label">' + tr('Initial speed') + '</span>' + inputBox('S10.initialSpeed', d.initialSpeed, 'rpm', { width: 100, min: 1000, max: 15000, dec: 0, def: def.initialSpeed, title: 'ZUW Initial speed', tip: 's10.initialSpeed' }) + '</div>' +
          '<div class="param-block s10-param"><span class="hmi-label">' + tr('Number of double strokes at Initial speed') + '</span>' + inputBox('S10.doubleStrokesAtInit', d.doubleStrokesAtInit, '', { width: 100, min: 0, max: 20, dec: 0, def: def.doubleStrokesAtInit, title: 'Double strokes at Initial speed', tip: 's10.doubleStrokesAtInit' }) + '</div>' +
          '<div class="param-block s10-param"><span class="hmi-label">' + tr('Underwinding ramp duration-off') + '</span>' + inputBox('S10.rampDurationOff', d.rampDurationOff, 's', { width: 100, min: 0, max: 30, dec: 1, def: def.rampDurationOff, title: 'Underwinding ramp duration-off', tip: 's10.rampDurationOff' }) + '</div>' +
          '<div class="param-block s10-param"><span class="hmi-label">' + tr('Opening speed') + '</span>' + inputBox('S10.openingSpeed', d.openingSpeed, 'rpm', { width: 100, min: 1000, max: 15000, dec: 0, def: def.openingSpeed, title: 'Opening speed', tip: 's10.openingSpeed' }) + '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  window.EasySpin.ScreensSpinning = {
    S1: renderS1,
    S2: renderS2,
    S3: renderS3,
    S4: renderS4,
    S5: renderS5,
    S6: renderS6,
    S7: renderS7,
    S8: renderS8,
    S9: renderS9,
    S10: renderS10
  };
})();
