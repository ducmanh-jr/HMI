(function () {
  window.EasySpin = window.EasySpin || {};
  const I = function () { return window.EasySpin.Icons; };
  const tr = function (s) { return (window.EasySpin.I18n && window.EasySpin.I18n.t) ? window.EasySpin.I18n.t(s) : s; };

  // ===== M1: Machine > Settings > System =====
  function renderM1(data) {
    const m = data.M1;
    const u = m.units;
    const isVi = window.EasySpin.I18n && window.EasySpin.I18n.getLang() === 'vi';
    const langLabel = isVi ? 'Tiếng Việt' : 'English';
    const langFlag = isVi ? I().vnFlagIcon() : I().ukFlagIcon();
    return '<div class="m1-wrap">' +
      '<div class="m1-section">' +
        '<div class="m1-sec-hdr">' + tr('System') + '</div>' +
        '<div class="m1-grid">' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Machine name') + '</span>' +
            '<button type="button" class="hmi-input m1-inp m1-inp-num" data-edit="M1.machineName" data-text="1" data-title="' + tr('Machine name') + '" data-def="15" data-tip="m1.machineName">' + m.machineName + '</button>' +
          '</div>' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Date and time') + '</span>' +
            '<button type="button" class="hmi-btn m1-cal-btn" title="' + tr('Clock info') + '" data-action="toggle-clock">' + I().calendarClockIcon() + '</button>' +
          '</div>' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Max. doffing time') + '</span>' +
            '<div class="param-row-inline"><button type="button" class="hmi-input m1-inp m1-inp-num" data-edit="M1.maxDoffingTime" data-title="' + tr('Max. doffing time') + '" data-unit="min" data-min="1" data-max="30" data-dec="0" data-def="5" data-tip="m1.maxDoffingTime">' + m.maxDoffingTime + '</button><span class="hmi-unit">min</span></div>' +
          '</div>' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Screen saver') + '</span>' +
            '<button type="button" class="hmi-input m1-inp m1-disabled">' + tr(m.screenSaver) + '</button>' +
          '</div>' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Autom. shift') + '</span>' +
            '<button type="button" class="hmi-input m1-inp" data-choice="M1.automShift" data-choices="Yes|No" data-title="' + tr('Autom. shift') + '" data-tip="m1.automShift">' + tr(m.automShift) + '</button>' +
          '</div>' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Production monitoring') + '</span>' +
            '<button type="button" class="hmi-input m1-inp" data-choice="M1.prodMonitoring" data-choices="Message|Off|Stop" data-title="' + tr('Production monitoring') + '" data-tip="m1.prodMonitoring">' + tr(m.prodMonitoring) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="m1-section m1-section-units">' +
        '<div class="m1-sec-hdr">' + tr('Units') + '</div>' +
        '<div class="m1-grid">' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Delivery') + '</span><button type="button" class="hmi-input m1-inp m1-disabled">' + u.delivery + '</button></div>' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Language') + '</span><button type="button" class="hmi-btn m1-lang-btn" data-choice="M1.language" data-choices="Tiếng Việt|English" data-title="' + tr('Language') + '">' + langFlag + '<span>' + langLabel + '</span></button></div>' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Twist') + '</span><button type="button" class="hmi-input m1-inp m1-disabled">' + u.twist + '</button></div>' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Productivity') + '</span><button type="button" class="hmi-input m1-inp m1-disabled">' + u.productivity + '</button></div>' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Count') + '</span><button type="button" class="hmi-input m1-inp m1-disabled">' + u.count + '</button></div>' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Production weight') + '</span><button type="button" class="hmi-input m1-inp m1-disabled">' + u.weight + '</button></div>' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Length') + '</span><button type="button" class="hmi-input m1-inp m1-disabled">' + u.length + '</button></div>' +
          '<div class="m1-row"><span class="hmi-label">' + tr('Low-pressure') + '</span><button type="button" class="hmi-input m1-inp m1-disabled">' + u.lowPressure + '</button></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // ===== Placeholder Screen for Uncaptured Menus =====
  function renderPlaceholder(info) {
    const label = (info && info.label) || '';
    const desc = (info && info.desc) || 'Mục này chưa có ảnh chụp màn hình gốc trong bộ dữ liệu.';
    const quick = (info && info.quickLinks) || [
      { id: 'S2', text: tr('Speed Curve (S2)') },
      { id: 'D1', text: tr('Doffer Operation (D1)') },
      { id: 'C1', text: tr('Conveyor Operation (C1)') },
      { id: 'M1', text: tr('Settings > System (M1)') }
    ];
    return '<div class="placeholder-wrap">' +
      '<div class="placeholder-card">' +
        '<h2>Chưa có nội dung gốc</h2>' +
        (label ? '<p style="font-weight:700;color:#2E4A78;margin-bottom:8px;">' + label + '</p>' : '') +
        '<p>' + desc + '</p>' +
        '<div class="placeholder-links">' +
          quick.map(function (q) {
            return '<button type="button" class="hmi-btn" data-nav="' + q.id + '">' + q.text + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  window.EasySpin.ScreensMachine = {
    M1: renderM1,
    placeholder: renderPlaceholder
  };
})();
