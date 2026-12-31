(function () {
  window.EasySpin = window.EasySpin || {};
  const I = function () { return window.EasySpin.Icons; };
  const tr = function (s) { return (window.EasySpin.I18n && window.EasySpin.I18n.t) ? window.EasySpin.I18n.t(s) : s; };

  function dofferHeader(dof, motorRed, showLeds) {
    return '<div class="d1-top-row">' +
      '<div class="doffer-head d2-head">' +
        '<div class="dt-title">' + tr(dof.title) + '</div>' +
        '<table>' +
          '<tr><td>' + tr('State') + '</td><td>' + tr(dof.state) + '</td></tr>' +
          '<tr><td>' + tr('Enab. doffing') + '</td><td>' + tr(dof.enabDoffing) + '</td></tr>' +
          '<tr><td>' + tr('Step') + '</td><td>' + dof.step + '</td></tr>' +
        '</table>' +
      '</div>' +
      I().renderDriveMotorPair(motorRed, showLeds) +
    '</div>';
  }

  // ===== D1: Doffer Operation =====
  function renderD1(data) {
    const dof = data.doffer;
    const pct = Math.min(100, Math.round((dof.step / 38) * 100));
    return '<div class="d1-wrap">' +
      dofferHeader(dof, true) +
      '<div class="d1-body">' +
        '<div class="d1-left-col">' +
          '<div class="d1-step-block">' +
            '<div class="d1-step-text">' + tr('Move belt') + '</div>' +
            '<div class="d1-step-text">' + tr('Remove cops and feed tubes') + '</div>' +
            '<div class="d1-progress-wrap">' +
              '<span class="d1-step-num" style="left:calc(' + pct + '% + 1px);">' + dof.step + '</span>' +
              '<div class="hmi-progress d1-progress"><div class="hmi-progress-fill yellow" style="width:' + pct + '%;"></div></div>' +
            '</div>' +
          '</div>' +
          '<div class="d1-counter-and-btns">' +
            '<div class="d1-counter-col">' +
              '<div class="d1-counter-text"><span>' + tr('Doff. counter:') + '</span><span class="d1-counter-val">' + dof.doffCounter + '</span></div>' +
              I().renderDoffStepMini() +
            '</div>' +
            '<div class="d1-toggles-col">' +
              '<div class="d1-toggle-item">' +
                '<button type="button" class="d1-big-btn ' + (dof.processInterruption ? 'active' : '') + '" data-dof-toggle="processInterruption" data-tip="d.processInterruption">' +
                  '<span class="d1-led-sq ' + (dof.processInterruption ? 'on-blue' : '') + '"></span>' +
                  '<svg viewBox="0 0 88 28" width="84" height="26">' +
                    '<polyline points="4,6 28,6 44,23 60,6 84,6" fill="none" stroke="#F4F6FC" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>' +
                    '<polyline points="4,6 28,6 44,23 60,6 84,6" fill="none" stroke="#4D78CC" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>' +
                    '<polyline points="29,6 44,21.5 59,6" fill="none" stroke="#DCE7FA" stroke-width="1.0" stroke-linejoin="round"/>' +
                  '</svg>' +
                '</button>' +
                '<div class="d1-btn-label">' + tr('Process interruption') + '</div>' +
              '</div>' +
              '<div class="d1-toggle-item">' +
                '<button type="button" class="d1-big-btn ' + (dof.doffingMonitoring ? 'active' : '') + '" data-dof-toggle="doffingMonitoring" data-tip="d.doffingMonitoring">' +
                  '<span class="d1-led-sq ' + (dof.doffingMonitoring ? 'on-blue' : '') + '"></span>' +
                  '<svg viewBox="0 0 96 32" width="90" height="30">' +
                    // 8-ray blue light-barrier spark
                    '<g stroke="#4E72BD" stroke-width="1.4" stroke-linecap="round">' +
                      '<line x1="20" y1="2" x2="20" y2="8"/><line x1="20" y1="24" x2="20" y2="30"/>' +
                      '<line x1="6" y1="16" x2="12" y2="16"/><line x1="28" y1="16" x2="34" y2="16"/>' +
                      '<line x1="10" y1="6" x2="14.5" y2="10.5"/><line x1="25.5" y1="21.5" x2="30" y2="26"/>' +
                      '<line x1="30" y1="6" x2="25.5" y2="10.5"/><line x1="14.5" y1="21.5" x2="10" y2="26"/>' +
                    '</g>' +
                    '<circle cx="20" cy="16" r="5" fill="#9BB6EA" stroke="#3D62B0" stroke-width="1.4"/>' +
                    '<circle cx="20" cy="16" r="1.8" fill="#FFFFFF"/>' +
                    // Realistic blue-iris eye with upper brow arc
                    '<path d="M46,10 Q67,1 88,10" fill="none" stroke="#53688E" stroke-width="1.3" stroke-linecap="round"/>' +
                    '<path d="M48,18 Q67,6 86,18 Q67,29 48,18 Z" fill="#FFFFFF" stroke="#4D72B8" stroke-width="1.6"/>' +
                    '<circle cx="67" cy="17.5" r="7.2" fill="#5D8AE0" stroke="#2D529E" stroke-width="1"/>' +
                    '<circle cx="67" cy="17.5" r="3.4" fill="#1F3B78"/>' +
                    '<circle cx="64.8" cy="15.2" r="1.4" fill="#FFFFFF"/>' +
                  '</svg>' +
                '</button>' +
                '<div class="d1-btn-label">' + tr('Doffing monitoring') + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="d1-arm-col">' + I().renderDofferArmCop({ w: 184, h: 320 }) + '</div>' +
        '<div class="d1-action-col">' +
          '<button type="button" class="d1-rbtn" data-nav="D6" title="' + tr('Open Service Steps') + '">' + I().wrenchIcon('#6C8FD4', 26) + '</button>' +
          '<button type="button" class="d1-rbtn" data-nav="D2" title="' + tr('Open Parameters') + '">' + I().parkPosIcon() + '</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // ===== D2: Stops during doffing =====
  function renderD2(data) {
    const dof = data.doffer;
    const stopBtn = function (m, cls) {
      const sel = Number(dof.freeStop) === m ? ' selected' : '';
      return '<button type="button" class="d2-tl-step' + sel + (cls ? ' ' + cls : '') + '" data-d2-stop="' + m + '">' + m + '</button>';
    };

    const miniTile = function (label, idx) {
      const active = dof.selectedStopBtn === idx ? ' active' : '';
      return '<button type="button" class="d2-tile-btn' + active + '" data-d2-tile="' + idx + '" title="' + tr(label) + '">' +
        I().renderD2StopTileSvg(idx) +
      '</button>';
    };

    return '<div class="d2-wrap">' +
      '<div class="d2-mid">' +
        '<div class="d2-left-stack">' +
          '<div class="doffer-head d2-head">' +
            '<div class="dt-title">' + tr(dof.title) + '</div>' +
            '<table><tr><td>' + tr('State') + '</td><td>' + tr(dof.state) + '</td></tr><tr><td>' + tr('Enab. doffing') + '</td><td>' + tr(dof.enabDoffing) + '</td></tr><tr><td>' + tr('Step') + '</td><td>' + dof.step + '</td></tr></table>' +
          '</div>' +
          miniTile('Swivel in', 0) +
          miniTile('Bars up', 1) +
          miniTile('Grip tubes', 2) +
        '</div>' +
        '<div class="d2-right-zone">' +
          '<div class="d2-tl">' +
            // Row 1: cols 9..10 white box framed by lines 3 & 4, col 11 blue bar
            '<div class="d2-tl-r1-white"></div>' +
            '<div class="d2-tl-r1-blue">' + I().conveyorArrowIcon() + '</div>' +
            // Row 2: col 1 green bar, cols 2..3 white box, cols 4..8 title, col 10 white box, col 11 green bar
            '<div class="d2-tl-r2-green">' + I().spindleCheckIcon() + '</div>' +
            '<div class="d2-tl-r2-white-l"></div>' +
            '<div class="d2-tl-title">' + tr('Stops during doffing') + '</div>' +
            '<div class="d2-tl-r2-white-r"></div>' +
            '<div class="d2-tl-r2-green-r">' + I().spindleCheckIcon() + '</div>' +
            // Row 3: continuous solid bright yellow bar across cols 2..10 with vertical divider borders
            '<div class="d2-tl-yellow">' +
              '<div class="d2-tl-seg d2-tl-seg-12">' + stopBtn(1) + stopBtn(2) + '</div>' +
              '<div class="d2-tl-seg d2-tl-seg-mid">' +
                stopBtn(7) + stopBtn(13) +
                '<div class="d2-tl-doff-icon">' + I().dofferUpRightIcon() + '</div>' +
                stopBtn(14) + stopBtn(18) +
              '</div>' +
              '<div class="d2-tl-seg d2-tl-seg-26">' + stopBtn(26) + '</div>' +
              '<div class="d2-tl-seg d2-tl-seg-28">' + stopBtn(28) + '</div>' +
            '</div>' +
            // Crisp vertical black divider lines spanning exact row heights
            '<div class="d2-tl-vline v1"></div>' +
            '<div class="d2-tl-vline v2"></div>' +
            '<div class="d2-tl-vline v3"></div>' +
            '<div class="d2-tl-vline v3b"></div>' +
            '<div class="d2-tl-vline v4"></div>' +
          '</div>' +
          '<div class="d2-controls-row">' +
            '<div class="d2-ctrl-left">' +
              '<button type="button" class="d1-big-btn ' + (dof.processInterruption ? 'active' : '') + '" data-dof-toggle="processInterruption" data-tip="d.processInterruption">' +
                '<span class="d1-led-sq ' + (dof.processInterruption ? 'on-blue' : '') + '"></span>' +
                '<svg viewBox="0 0 88 28" width="84" height="26">' +
                  '<polyline points="4,6 28,6 44,23 60,6 84,6" fill="none" stroke="#F4F6FC" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>' +
                  '<polyline points="4,6 28,6 44,23 60,6 84,6" fill="none" stroke="#4D78CC" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>' +
                  '<polyline points="29,6 44,21.5 59,6" fill="none" stroke="#DCE7FA" stroke-width="1.0" stroke-linejoin="round"/>' +
                '</svg>' +
              '</button>' +
              '<div class="d1-btn-label">' + tr('Process interruption') + '</div>' +
            '</div>' +
            '<div class="d2-freestop-group">' +
              '<div class="param-block" style="align-items:center;gap:6px;">' +
                '<span class="d2-free-label">' + tr('Free stop') + '</span>' +
                '<button type="button" class="hmi-input d2-free-input" data-edit="doffer.freeStop" data-title="' + tr('Free stop') + '" data-min="0" data-max="38" data-dec="0" data-def="0" data-tip="d.freeStop">' + dof.freeStop + '</button>' +
              '</div>' +
              '<div class="d2-preview-box">' + (dof.freeStop ? (tr('Step') + ' ' + dof.freeStop) : '') + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="d2-bottom-row">' +
        miniTile('Lift cops', 3) +
        miniTile('Move belt', 4) +
        miniTile('Drop cops', 5) +
        miniTile('Lift empty', 6) +
        miniTile('Swivel out', 7) +
      '</div>' +
    '</div>';
  }

  // ===== D3: Timers & Inverter Start-up Voltage =====
  function renderD3(data) {
    const dof = data.doffer;
    const items = [
      { key: 'doffer.timeAfterDepress', label: 'Time after depressurizat.', val: dof.timeAfterDepress, unit: 's', dec: 1, min: 0, max: 30, def: 5.0, tip: 'd.timeAfterDepress' },
      { key: 'doffer.settlingTime', label: 'Settling time after swiveling in the doffing bar', val: dof.settlingTime, unit: 's', dec: 1, min: 0, max: 10, def: 0.3, tip: 'd.settlingTime' },
      { key: 'doffer.inverterStartVoltage', label: 'Frequency inverter start-up voltage', val: dof.inverterStartVoltage, unit: 'V', dec: 1, min: 0, max: 80, def: 28.0, tip: 'd.inverterStartVoltage' },
      { key: 'doffer.ancStationaryTime', label: 'Time until anc. equipment in stationary position', val: dof.ancStationaryTime, unit: 's', dec: 0, min: 0, max: 7200, def: 1800, tip: 'd.ancStationaryTime' }
    ];
    return '<div class="d3-wrap">' +
      '<div class="doffer-head d2-head"><div class="dt-title">' + tr(dof.title) + '</div><table><tr><td>' + tr('State') + '</td><td>' + tr(dof.state) + '</td></tr><tr><td>' + tr('Enab. doffing') + '</td><td>' + tr(dof.enabDoffing) + '</td></tr><tr><td>' + tr('Step') + '</td><td>' + dof.step + '</td></tr></table></div>' +
      '<div class="d3-grid">' +
        items.map(function (it, idx) {
          return '<div class="d3-col">' +
            I().renderTimerIcon(idx) +
            '<div class="d3-label">' + tr(it.label) + '</div>' +
            '<div class="param-row-inline">' +
              '<button type="button" class="hmi-input" style="width:94px;" data-edit="' + it.key + '" data-title="' + tr(it.label) + '" data-unit="' + it.unit + '" data-min="' + it.min + '" data-max="' + it.max + '" data-dec="' + it.dec + '" data-def="' + it.def + '" data-tip="' + it.tip + '">' + it.val.toFixed(it.dec) + '</button>' +
              '<span class="hmi-unit" style="min-width:18px;">' + it.unit + '</span>' +
            '</div>' +
          '</div>';
        }).join('') +
      '</div>' +
    '</div>';
  }

  // ===== D4: Service Manual 1 =====
  function renderD4(data) {
    const dof = data.doffer;
    const offLedSmall = '<svg viewBox="0 0 16 16" width="14" height="14" class="d4-led-inline">' + I().led3dSvg(8, 8, 'off', 4.8) + '</svg>';
    const railCls = function (mode) { return 'd1-rbtn' + (dof.railMode === mode ? ' d4-rail-active' : ''); };
    return '<div class="d4-wrap">' +
      dofferHeader(dof, true, true) +
      '<div class="d4-grid">' +
        // Col 1: Left arrows + Dual CAD arms + 6 LEDs + bottom Swivel out/in buttons
        '<div class="d4-col1">' +
          '<div class="d4-left-panel">' +
            '<div class="d4-updown">' +
              '<button type="button" class="d1-rbtn" data-d4-act="up">' + I().arrowUpIcon() + '</button>' +
              '<button type="button" class="d1-rbtn" data-d4-act="down">' + I().arrowDownIcon() + '</button>' +
            '</div>' +
            I().renderDualDofferArms(dof.armSwivel, dof.armPosition) +
          '</div>' +
          '<div class="d4-swivel-row">' +
            '<div class="d4-swivel-item"><button type="button" class="d1-rbtn" data-d4-act="out">' + I().swivelOutIcon() + '</button>' + offLedSmall + '</div>' +
            '<div class="d4-swivel-item"><button type="button" class="d1-rbtn" data-d4-act="in">' + I().swivelInIcon() + '</button>' + offLedSmall + '</div>' +
          '</div>' +
        '</div>' +
        // Col 2: 3 Rail Mode buttons
        '<div class="d4-rail-col">' +
          '<button type="button" class="' + railCls('top') + '" data-d4-rail="top">' + I().topStopIcon() + '</button>' +
          '<button type="button" class="' + railCls('wrench') + '" data-d4-rail="wrench">' + I().wrenchIcon('#6C8FD4', 26) + '</button>' +
          '<button type="button" class="' + railCls('park') + '" data-d4-rail="park">' + I().parkPosIcon() + '</button>' +
        '</div>' +
        // Col 3: Segmented height scale with bright lime-green marker
        '<div class="d4-scale">' +
          '<div class="d4-band" style="top:8%;height:14px;"></div>' +
          '<div class="d4-band" style="top:24%;height:8px;"></div>' +
          '<div class="d4-band" style="top:29%;height:8px;"></div>' +
          '<div class="d4-band" style="top:81%;height:10px;"></div>' +
          '<div class="d4-band" style="top:88%;height:12px;"></div>' +
          '<div class="d4-scale-marker" style="bottom:' + dof.heightPct + '%;"></div>' +
        '</div>' +
        // Col 4: 3 sections separated by crisp white horizontal lines
        '<div class="d4-right-col">' +
          '<div class="d4-rsec d4-rsec-top">' +
            I().renderD4MiniArmCop({ w: 114, h: 150, press: dof.gripperPress1 }) +
            '<div class="d4-mano-col">' +
              '<button type="button" class="d1-rbtn" data-d4-tog="gripperPress1">' + I().manometerIcon(true) + '</button>' +
              '<button type="button" class="d1-rbtn" data-d4-tog="gripperPress2">' + I().manometerIcon(false) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="d4-sep"></div>' +
          '<div class="d4-rsec d4-rsec-mid">' +
            '<div class="d4-beam-wrap">' +
              '<svg viewBox="0 0 92 48" width="90" height="46">' +
                '<rect x="4" y="14" width="6" height="20" fill="#2A303B"/>' +
                '<polygon points="10,21 76,12 76,36 10,27" fill="' + (dof.lampOn ? '#FFE636' : '#F6DA3A') + '" stroke="#B59214" stroke-width="0.9"/>' +
                '<line x1="12" y1="24" x2="74" y2="24" stroke="#E0A814" stroke-width="1" opacity="0.8"/>' +
                '<rect x="76" y="10" width="3.5" height="28" fill="#464E5C"/>' +
              '</svg>' +
              '<div class="d4-beam-leds">' + offLedSmall + offLedSmall + '</div>' +
            '</div>' +
            '<button type="button" class="d1-rbtn" data-d4-tog="lampOn">' + I().sunLampIcon(dof.lampOn) + '</button>' +
          '</div>' +
          '<div class="d4-sep"></div>' +
          '<div class="d4-rsec d4-rsec-bot">' +
            '<div style="width:94px;display:flex;justify-content:center;">' + I().spindleCheckIcon() + '</div>' +
            '<button type="button" class="d1-rbtn" data-nav="D6" title="' + tr('Open Step List') + '">' + I().dofferVerifyIcon() + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // ===== D5: Service Manual 2 =====
  function renderD5(data) {
    const dof = data.doffer;
    return '<div class="d5-wrap">' +
      dofferHeader(dof, true, true) +
      '<div class="d5-grid">' +
        [0, 1, 2, 3].map(function (idx) {
          const active = dof.manual2[idx];
          return '<div class="d5-col">' +
            I().renderManual2Diagram(idx, active) +
            '<button type="button" class="d1-rbtn' + (active ? ' d4-rail-active' : '') + '" data-d5-btn="' + idx + '">' + I().renderManual2BtnIcon(idx) + '</button>' +
          '</div>';
        }).join('') +
      '</div>' +
    '</div>';
  }

  // ===== D6: Service Step List (Page 4/4: Steps 29–38) =====
  function renderD6(data) {
    const dof = data.doffer;
    const curStep = dof.steps29to38.find(function (s) { return s.no === dof.selectedStepNo; }) || dof.steps29to38[1];

    const tableRows = dof.steps29to38.map(function (s) {
      const sel = s.no === dof.selectedStepNo ? 'selected' : '';
      return '<tr class="' + sel + '" data-d6-step="' + s.no + '">' +
        '<td style="width:44px;text-align:center;">' + s.no + '</td>' +
        '<td style="width:116px;">' + tr(s.phase) + '</td>' +
        '<td>' + tr(s.step) + '</td>' +
      '</tr>';
    }).join('');

    const ledStates = curStep.leds || curStep.sensors.slice(0, 6);
    const sensorHtml = dof.sensorLabels.map(function (lbl, i) {
      const checked = !!curStep.sensors[i];
      let ledHtml = '<span class="d6-led-slot empty"></span>';
      if (i < 6) {
        const on = !!ledStates[i];
        const st = on ? 'green' : 'off';
        if (i === 4 || i === 5) {
          ledHtml = '<span class="d6-led-slot"><svg viewBox="0 0 30 16" width="28" height="15">' +
            I().led3dSvg(8, 8, st, 4.9) + I().led3dSvg(21, 8, st, 4.9) + '</svg></span>';
        } else {
          ledHtml = '<span class="d6-led-slot"><svg viewBox="0 0 16 16" width="15" height="15">' +
            I().led3dSvg(8, 8, st, 4.9) + '</svg></span>';
        }
      }
      return '<div class="d6-sensor-item">' +
        '<div class="d6-sensor-left">' + ledHtml + '<span>' + tr(lbl) + '</span></div>' +
        I().oversizedCheckSvg(checked) +
      '</div>';
    }).join('');

    const dblUp = '<svg viewBox="0 0 16 16" width="11" height="11"><polygon points="8,1.5 13,6 3,6" fill="#2A313E"/><polygon points="8,8.5 13,13 3,13" fill="#2A313E"/></svg>';
    const dblDn = '<svg viewBox="0 0 16 16" width="11" height="11"><polygon points="3,3 13,3 8,7.5" fill="#2A313E"/><polygon points="3,10 13,10 8,14.5" fill="#2A313E"/></svg>';
    const sglUp = '<svg viewBox="0 0 16 12" width="11" height="9"><polygon points="8,1.5 13,9.5 3,9.5" fill="#2A313E"/></svg>';
    const sglDn = '<svg viewBox="0 0 16 12" width="11" height="9"><polygon points="3,2.5 13,2.5 8,10.5" fill="#2A313E"/></svg>';

    return '<div class="d6-wrap">' +
      '<div class="d6-top-area">' +
        '<div class="d6-scroll-col">' +
          '<div class="d6-scroll-cap"></div>' +
          '<button type="button" class="d6-scroll-btn" data-d6-page="prev" title="' + tr('Previous page') + '">' + dblUp + '</button>' +
          '<div class="d6-page-ind">' + dof.stepPage + '/4</div>' +
          '<button type="button" class="d6-scroll-btn" data-d6-page="next" title="' + tr('Next page') + '">' + dblDn + '</button>' +
          '<div class="d6-scroll-spacer"></div>' +
          '<div class="d6-scroll-thumb"></div>' +
          '<button type="button" class="d6-scroll-btn" data-d6-move="-1" title="' + tr('Previous step') + '">' + sglUp + '</button>' +
          '<div class="d6-scroll-mid-gap"></div>' +
          '<button type="button" class="d6-scroll-btn" data-d6-move="1" title="' + tr('Next step') + '">' + sglDn + '</button>' +
        '</div>' +
        '<div class="d6-table-area" data-tip="d.stepList">' +
          (dof.stepPage === 4
            ? '<table class="d6-table"><thead><tr><th style="width:44px;">' + tr('No.') + '</th><th style="width:116px;">' + tr('Phase') + '</th><th class="d6-th-step"><span>' + tr('Step') + '</span><span class="d6-th-chev">&rsaquo;</span></th></tr></thead><tbody>' + tableRows + '</tbody></table>'
            : '<div class="placeholder-wrap" style="background:#E7ECF6;"><div class="placeholder-card"><h2>Chưa có nội dung gốc</h2><p>Doffer Step List — Trang <b>' + dof.stepPage + '/4</b> (Bước ' + ((dof.stepPage - 1) * 10 + 1) + '–' + Math.min(28, dof.stepPage * 10) + ') chưa có ảnh dữ liệu gốc.</p><button type="button" class="hmi-btn active" data-d6-page="4">Quay về trang 4/4 (Bước 29–38)</button></div></div>') +
          '<div class="d6-details">' +
            '<div class="d6-details-hdr">' + tr('Details') + '</div>' +
            '<div class="d6-sensor-list">' + sensorHtml + '</div>' +
            '<div class="d6-auto-row"><span>' + tr('Automatic step') + '</span><span class="d6-auto-num">' + dof.selectedStepNo + '</span></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="d6-bottom">' +
        '<div class="d6-bot-cell d6-step-nums">' +
          '<div class="d6-sn-top"><span>' + curStep.no + '</span><span style="opacity:.55;font-size:11px;">29 38</span></div>' +
          '<div class="d6-sn-big">' + curStep.no + '</div>' +
        '</div>' +
        '<div class="d6-bot-cell d6-bot-conv">' + I().conveyorArrowIcon() + '</div>' +
        '<div class="d6-bot-cell d6-bot-mini">' + I().renderDoffStepMini(true) + '</div>' +
        '<div class="d6-bot-cell d6-bot-actions">' +
          '<button type="button" class="d1-rbtn d6-save-btn" title="' + tr('Save step') + '">' + I().floppyIcon(24) + '</button>' +
          I().spiralRunIcon() +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // ===== D7: Teaching =====
  function renderD7(data) {
    const dof = data.doffer;
    const offLedSmall = '<svg viewBox="0 0 16 16" width="14" height="14" class="d4-led-inline">' + I().led3dSvg(8, 8, 'off', 4.8) + '</svg>';
    const boxColors = [
      '#9EC0EB', '#7CE032', '#723026', '#FCE832',
      '#DFB848', '#E8ECF6', '#4CA832', '#E04242'
    ];
    const colorCheckBtn = function (i) {
      const chk = !!dof.teachingChecked[i];
      const act = dof.teachingSelectedIdx === i ? ' active' : '';
      return '<button type="button" class="d7-chk-btn' + act + '" data-teach-idx="' + i + '" title="' + tr('Position') + ' ' + (i + 1) + '">' +
        '<svg viewBox="0 0 32 32" width="30" height="30" style="overflow:visible;">' +
          '<rect x="3" y="4" width="24" height="24" rx="1.5" fill="' + boxColors[i] + '" stroke="#5D677B" stroke-width="1"/>' +
          (chk ? '<path d="M7,16 Q10.5,19.5 13,24.5 Q18.5,12 29,2" fill="none" stroke="#F4F6FC" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<path d="M7,16 Q10.5,19.5 13,24.5 Q18.5,12 29,2" fill="none" stroke="#3B4252" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' : '') +
        '</svg>' +
      '</button>';
    };
    const sglUp = '<svg viewBox="0 0 16 12" width="11" height="9"><polygon points="8,1.5 13,9.5 3,9.5" fill="#2A313E"/></svg>';
    const sglDn = '<svg viewBox="0 0 16 12" width="11" height="9"><polygon points="3,2.5 13,2.5 8,10.5" fill="#2A313E"/></svg>';

    return '<div class="d7-wrap" data-tip="d.teaching">' +
      '<div class="d7-left">' +
        dofferHeader(dof, true, true) +
        '<div class="d7-actions-row">' +
          '<button type="button" class="d1-rbtn" style="width:106px;height:40px;">' + I().verifyCheckIcon() + '</button>' +
          '<button type="button" class="d1-rbtn" style="width:124px;height:40px;">' + I().floppyCopyIcon() + '</button>' +
        '</div>' +
        '<div class="d7-hsep"></div>' +
        '<div class="d7-lower">' +
          '<div class="d7-arms-zone">' +
            '<div class="d7-arms-top">' +
              '<div class="d7-updown">' +
                '<button type="button" class="d1-rbtn" data-d4-act="up">' + I().arrowUpIcon() + '</button>' +
                '<button type="button" class="d1-rbtn" data-d4-act="down">' + I().arrowDownIcon() + '</button>' +
              '</div>' +
              I().renderDualDofferArms(dof.armSwivel, dof.armPosition) +
            '</div>' +
            '<div class="d7-swivel-row">' +
              '<div class="d4-swivel-item"><button type="button" class="d1-rbtn" data-d4-act="out">' + I().swivelOutIcon() + '</button>' + offLedSmall + '</div>' +
              '<div class="d4-swivel-item"><button type="button" class="d1-rbtn" data-d4-act="in">' + I().swivelInIcon() + '</button>' + offLedSmall + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="d7-vsep"></div>' +
          '<div class="d7-cop-zone">' +
            I().renderD4MiniArmCop({ w: 112, h: 152, press: dof.gripperPress1 }) +
            '<div class="d7-mano-col">' +
              '<button type="button" class="d1-rbtn" style="width:94px;height:38px;" data-d4-tog="gripperPress1">' + I().manometerIcon(true) + '</button>' +
              '<button type="button" class="d1-rbtn" style="width:94px;height:38px;" data-d4-tog="gripperPress2">' + I().manometerIcon(false) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="d7-mid">' + I().renderTeachingBars(dof.teachingChecked, dof.teachingSelectedIdx) + '</div>' +
      '<div class="d7-right">' +
        '<button type="button" class="d1-rbtn d7-save-btn" title="' + tr('Save teaching') + '">' + I().floppyIcon(24) + '</button>' +
        '<div class="d7-right-body">' +
          '<div class="d7-checks-col">' +
            colorCheckBtn(0) + colorCheckBtn(1) + colorCheckBtn(2) + colorCheckBtn(3) +
            '<div class="d7-chk-gap"></div>' +
            colorCheckBtn(4) +
            '<div class="d7-chk-gap"></div>' +
            colorCheckBtn(5) + colorCheckBtn(6) + colorCheckBtn(7) +
          '</div>' +
          '<div class="d7-scroll-col">' +
            '<div class="d7-sc-spacer"></div>' +
            '<div class="d7-sc-thumb"></div>' +
            '<div class="d7-sc-spacer2"></div>' +
            '<button type="button" class="d7-sc-btn" data-teach-idx="0">' + sglUp + '</button>' +
            '<div class="d7-sc-gap"></div>' +
            '<button type="button" class="d7-sc-btn" data-teach-idx="7">' + sglDn + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  window.EasySpin.ScreensDoffer = {
    D1: renderD1,
    D2: renderD2,
    D3: renderD3,
    D4: renderD4,
    D5: renderD5,
    D6: renderD6,
    D7: renderD7
  };
})();
