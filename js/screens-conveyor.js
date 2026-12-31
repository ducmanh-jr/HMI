(function () {
  window.EasySpin = window.EasySpin || {};
  const I = function () { return window.EasySpin.Icons; };
  const tr = function (s) { return (window.EasySpin.I18n && window.EasySpin.I18n.t) ? window.EasySpin.I18n.t(s) : s; };

  // ===== C1: Conveyor Operation =====
  function renderC1(data) {
    const dof = data.doffer;
    const conv = data.conveyor;
    const pct = Math.min(100, Math.round((dof.step / 38) * 100));
    return '<div class="c1-wrap">' +
      '<div class="d1-top-row">' +
        '<div class="doffer-head d2-head">' +
          '<div class="dt-title">' + tr(dof.title) + '</div>' +
          '<table><tr><td>' + tr('State') + '</td><td>' + tr('On') + '</td></tr><tr><td>' + tr('Enab. doffing') + '</td><td>' + tr(dof.enabDoffing) + '</td></tr><tr><td>' + tr('Step') + '</td><td>' + dof.step + '</td></tr><tr><td>' + tr('Doff. counter') + '</td><td>' + dof.doffCounter + '</td></tr></table>' +
        '</div>' +
        I().renderDriveMotorPair(false, false) +
      '</div>' +
      '<div class="c1-mid-row">' +
        '<div class="c1-step-block">' +
          '<div class="d1-step-text">' + tr('Move belt') + '</div>' +
          '<div class="d1-step-text">' + tr('Remove cops and feed tubes') + '</div>' +
          '<div class="d1-progress-wrap c1-prog-wrap">' +
            '<span class="d1-step-num c1-step-num" style="left:calc(' + pct + '% - 4px);">' + dof.step + '</span>' +
            '<div class="hmi-progress d1-progress"><div class="hmi-progress-fill yellow" style="width:' + pct + '%;"></div></div>' +
          '</div>' +
        '</div>' +
        '<div class="c1-mini-wrap">' + I().renderDoffStepMini(false) + '</div>' +
        '<div class="c1-int-wrap">' +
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
      '</div>' +
      '<div class="c1-bot-row">' +
        I().renderBobbinTrayLoop(conv.beltCount, 434, 150) +
        '<button type="button" class="d1-rbtn c1-wrench-btn" data-nav="C2" title="' + tr('Conveyor Parameters') + '">' +
          '<svg viewBox="0 0 36 32" width="32" height="28">' +
            '<g transform="rotate(31 18 16)">' +
              '<path d="M14.7,9 H12.4 M14.7,14 H12.2 M14.7,19 H12.4 M14.7,24 H12.8 M21.3,8 H23.4 M21.3,13 H23.8 M21.3,18 H23.6 M21.3,23 H23.2" stroke="#8C9CC0" stroke-width="1.15" stroke-linecap="round"/>' +
              '<rect x="14.7" y="4.2" width="6.6" height="23.6" rx="3.3" fill="#F4F6FC" stroke="#F4F6FC" stroke-width="2.4"/>' +
              '<rect x="14.7" y="4.2" width="6.6" height="23.6" rx="3.3" fill="#D2DCF6" stroke="#6C7EA6" stroke-width="1.2"/>' +
            '</g>' +
          '</svg>' +
        '</button>' +
        I().renderElevatorGraphic(conv.copTrolleyCount, 224) +
      '</div>' +
    '</div>';
  }

  // ===== C2: Conveyor Parameters =====
  function renderC2(data) {
    const dof = data.doffer;
    const conv = data.conveyor;
    const def = window.EasySpin.DEFAULTS.conveyor;

    function box(path, val, unit, title, tip, dec, min, max, defVal) {
      const disp = dec > 0 ? Number(val).toFixed(dec) : String(val);
      return '<div class="c2-input-row">' +
        '<button type="button" class="hmi-input c2-inp" data-edit="' + path + '" data-title="' + tr(title) + '" data-unit="' + unit + '" data-min="' + min + '" data-max="' + max + '" data-dec="' + dec + '" data-def="' + defVal + '" data-tip="' + tip + '">' + disp + '</button>' +
        '<span class="hmi-unit c2-unit">' + (unit || '') + '</span>' +
      '</div>';
    }

    return '<div class="c2-wrap">' +
      '<div class="c2-left">' +
        '<div class="doffer-head d2-head">' +
          '<div class="dt-title">' + tr(dof.title) + '</div>' +
          '<table><tr><td>' + tr('State') + '</td><td>' + tr(dof.state) + '</td></tr><tr><td>' + tr('Enab. doffing') + '</td><td>' + tr(dof.enabDoffing) + '</td></tr><tr><td>' + tr('Step') + '</td><td>' + dof.step + '</td></tr></table>' +
        '</div>' +
        '<div class="c2-mid-row">' +
          I().renderBobbinTrayLoop(null, 408, 134) +
          '<div class="c2-err-card">' +
            I().renderC2Icon('errorTimer') +
            '<span class="c2-lbl">' + tr('Time until cop transfer error') + '</span>' +
            box('conveyor.copTransferErrorTime', conv.copTransferErrorTime, 's', 'Cop transfer error time', 'c.copTransferErrorTime', 1, 10, 999, def.copTransferErrorTime) +
          '</div>' +
        '</div>' +
        '<div class="c2-bottom-params">' +
          '<div class="c2-param-card lbl-top">' +
            '<div class="c2-picon">' + I().renderC2Icon('tubeSettling') + '</div>' +
            '<span class="c2-lbl c2-lbl-above">' + tr('Tube settling time') + '</span>' +
            box('conveyor.tubeSettlingTime', conv.tubeSettlingTime, 's', 'Tube settling time', 'c.tubeSettlingTime', 1, 0, 20, def.tubeSettlingTime) +
            '<span class="c2-lbl c2-lbl-below">&nbsp;</span>' +
          '</div>' +
          '<div class="c2-param-card lbl-bot">' +
            '<div class="c2-picon">' + I().renderC2Icon('loadTransfer') + '</div>' +
            '<span class="c2-lbl c2-lbl-above">&nbsp;</span>' +
            box('conveyor.loadTransferTime', conv.loadTransferTime, 's', 'Load/transfer time', 'c.loadTransferTime', 1, 0, 20, def.loadTransferTime) +
            '<span class="c2-lbl c2-lbl-below">' + tr('Load/transfer time') + '</span>' +
          '</div>' +
          '<div class="c2-param-card lbl-top">' +
            '<div class="c2-picon">' + I().renderC2Icon('pauseLoad') + '</div>' +
            '<span class="c2-lbl c2-lbl-above">' + tr('Pause during tube loading') + '</span>' +
            box('conveyor.pauseTubeLoading', conv.pauseTubeLoading, 's', 'Pause during tube loading', 'c.pauseTubeLoading', 1, 0, 20, def.pauseTubeLoading) +
            '<span class="c2-lbl c2-lbl-below">&nbsp;</span>' +
          '</div>' +
          '<div class="c2-param-card lbl-bot">' +
            '<div class="c2-picon">' + I().renderC2Icon('pauseCop') + '</div>' +
            '<span class="c2-lbl c2-lbl-above">&nbsp;</span>' +
            box('conveyor.pauseCopTransfer', conv.pauseCopTransfer, 's', 'Pause during cop transfer', 'c.pauseCopTransfer', 1, 0, 30, def.pauseCopTransfer) +
            '<span class="c2-lbl c2-lbl-below">' + tr('Pause during cop transfer') + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="c2-right">' +
        '<div class="c2-right-row"><div class="c2-right-icon">' + I().renderC2Icon('feedPlateDelay') + '</div><div class="c2-rfield"><span class="c2-lbl">' + tr('Feed plate delay') + '</span>' + box('conveyor.feedPlateDelay', conv.feedPlateDelay, 's', 'Feed plate delay', 'c.feedPlateDelay', 1, 0, 20, def.feedPlateDelay) + '</div></div>' +
        '<div class="c2-right-row"><div class="c2-right-icon c2-elev-icon">' + I().renderC2Icon('copTrolley') + '</div><div class="c2-rfield"><span class="c2-lbl">' + tr('Cop trolley size') + '</span>' + box('conveyor.copTrolleySize', conv.copTrolleySize, '', 'Cop trolley size', 'c.copTrolleySize', 0, 0, 999, def.copTrolleySize) + '</div></div>' +
        '<div class="c2-right-row"><div class="c2-right-icon">' + I().renderC2Icon('feedPlatePause') + '</div><div class="c2-rfield"><span class="c2-lbl">' + tr('Feed plate pause') + '</span>' + box('conveyor.feedPlatePause', conv.feedPlatePause, 's', 'Feed plate pause', 'c.feedPlatePause', 1, 0, 20, def.feedPlatePause) + '</div></div>' +
        '<div class="c2-right-row"><div class="c2-right-icon">' + I().renderC2Icon('elevatorPause') + '</div><div class="c2-rfield"><span class="c2-lbl">' + tr('Elevator pause') + '</span>' + box('conveyor.elevatorPause', conv.elevatorPause, 's', 'Elevator pause', 'c.elevatorPause', 1, 0, 20, def.elevatorPause) + '</div></div>' +
        '<div class="c2-right-row"><div class="c2-right-icon">' + I().renderC2Icon('feedTubes') + '</div><div class="c2-rfield"><span class="c2-lbl">' + tr('Feed tubes') + '</span><div class="c2-input-row"><button type="button" class="hmi-input c2-inp" data-choice="conveyor.feedTubes" data-choices="On|Off" data-title="' + tr('Feed tubes') + '" data-tip="c.feedTubes">' + tr(conv.feedTubes) + '</button><span class="hmi-unit c2-unit"></span></div></div></div>' +
      '</div>' +
    '</div>';
  }

  window.EasySpin.ScreensConveyor = {
    C1: renderC1,
    C2: renderC2
  };
})();
