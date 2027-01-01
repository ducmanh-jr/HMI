(function () {
  window.EasySpin = window.EasySpin || {};
  const State = window.EasySpin.State;
  const Meta = window.EasySpin.SCREENS_META;
  const Icons = window.EasySpin.Icons;
  const Numpad = window.EasySpin.Numpad;
  const I18n = window.EasySpin.I18n;
  function tr(s) { return I18n ? I18n.t(s) : s; }

  let clockTimer = null;

  function showToast(msg) {
    const el = document.getElementById('hmi-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  const zoomState = { easyspin: 100, lichxich: 100 };
  let appMode = 'easyspin';

  function updateScale() {
    const stage = document.getElementById('stage');
    const sizer = document.getElementById('hmi-zoom-sizer');
    const bezel = document.getElementById('hmi-bezel');
    if (!stage || !bezel) return;
    if (document.body.classList.contains('pure-capture')) {
      bezel.style.transform = 'none';
      if (sizer) {
        sizer.style.width = '1024px';
        sizer.style.height = '768px';
      }
      return;
    }
    const isSide = State.ui.compareMode === 'side';
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isNarrowSide = isSide && vw <= 900;
    const availW = (isSide && !isNarrowSide) ? vw * 0.52 : vw - 20;
    const availH = isNarrowSide ? vh * 0.48 : Math.max(200, vh - 116);
    const baseScale = Math.min(availW / 1052, availH / 796, 1.35);
    const finalScale = baseScale * (zoomState.easyspin / 100);
    bezel.style.transform = 'scale(' + finalScale.toFixed(4) + ')';
    if (sizer) {
      sizer.style.width = Math.round(1052 * finalScale) + 'px';
      sizer.style.height = Math.round(796 * finalScale) + 'px';
    }
    stage.classList.toggle('is-zoomed', zoomState.easyspin > 100);
  }

  function navigateTo(screenId) {
    const m = Meta[screenId];
    if (!m) return;
    State.route.screenId = screenId;
    State.route.mainTab = m.mainTab;
    State.route.subTab = m.subTab;
    State.route.placeholderInfo = null;
    renderAll();
  }

  function navigatePlaceholder(mainTab, subTab, label, desc) {
    State.route.screenId = 'PLACEHOLDER';
    State.route.mainTab = mainTab;
    State.route.subTab = subTab;
    State.route.placeholderInfo = { label: label, desc: desc };
    renderAll();
  }

  function renderHeader() {
    const header = document.getElementById('hmi-header');
    header.innerHTML =
      '<div class="easyspin-logo"><span>EasySpin</span></div>' +
      '<nav class="main-nav">' +
        window.EasySpin.MAIN_TABS.map(function (t) {
          const active = State.route.mainTab === t.id ? 'active' : '';
          return '<button type="button" class="main-nav-btn ' + active + '" data-main-tab="' + t.id + '" title="' + tr(t.label) + '">' + Icons.NAV[t.id] + '</button>';
        }).join('') +
      '</nav>' +
      '<div class="saurer-logo"><span>SAURER.</span></div>';
  }

  function renderSubbar() {
    const subbar = document.getElementById('hmi-subbar');
    const tabObj = window.EasySpin.MAIN_TABS.find(function (t) { return t.id === State.route.mainTab; });
    const subTabs = (tabObj && tabObj.subTabs) || [];
    const role = State.data.meta.userRole;

    const pills = subTabs.map(function (st) {
      const active = State.route.subTab === st ? 'active' : '';
      const locked = (st === 'teaching' && role !== 'Inbetriebnahme' && State.data.meta.profileMode !== 'may15');
      return '<button type="button" class="pill-tab ' + active + (locked ? ' disabled-role' : '') + '" data-sub-tab="' + st + '">' +
        tr(window.EasySpin.SUBTAB_LABELS[st] || st) +
      '</button>';
    }).join('');

    subbar.innerHTML =
      '<div class="pill-bar">' + (pills || '<span style="padding-left:20px;color:#44546E;font-size:13px;font-weight:600;">' + tr(tabObj ? tabObj.label : '') + '</span>') + '</div>' +
      '<div class="sys-buttons">' +
        '<button type="button" class="round-btn" id="btn-sys-power" title="' + tr('System Info / Reset') + '">' + Icons.ROUND.power + '</button>' +
        '<button type="button" class="round-btn" id="btn-sys-key" title="' + tr('Switch User Role (TN / Inbetriebnahme)') + '">' + Icons.ROUND.key + '</button>' +
        '<button type="button" class="round-btn ' + (State.ui.helpMode ? 'active' : '') + '" id="btn-sys-help" title="Bật/tắt giải thích Tiếng Việt">' + Icons.ROUND.help + '</button>' +
      '</div>';
  }

  function renderStatus() {
    const el = document.getElementById('hmi-status');
    const ctx = State.getActiveContext();
    el.innerHTML =
      '<div class="st-machine">' + tr(ctx.machine) + '</div>' +
      '<div class="st-icons">' + Icons.renderStatusPairs() + '</div>' +
      '<div class="st-shift">' + ctx.shift + '</div>' +
      '<div class="st-meters">' + ctx.meters + ' m</div>' +
      '<div class="st-user">' + Icons.userIcon(ctx.user === 'Inbetriebnahme') + '<span>' + tr(ctx.user) + '</span></div>' +
      '<div class="st-clock">' + Icons.clockIcon(16) + '<span>' + ctx.runTime + '</span></div>';
  }

  function renderRightBar() {
    const rb = document.getElementById('hmi-rightbar');
    const id = State.route.screenId;
    const mt = State.route.mainTab;
    const st = State.route.subTab;

    if (mt === 'spinning' && st === 'parameters') {
      rb.style.display = 'flex';
      const targets = [
        { nav: null, label: 'Spindle / Traveler (Chưa có ảnh)' },
        { nav: 'S1' },
        { nav: 'S2', fly: true },
        { nav: 'S6' },
        { nav: 'S7' },
        { nav: 'S8', fly: true }
      ];
      const activeIdx = (Meta[id] && Meta[id].rightIdx !== null) ? Meta[id].rightIdx : -1;
      rb.innerHTML = targets.map(function (t, i) {
        return '<button type="button" class="rightbar-btn ' + (activeIdx === i ? 'active' : '') + '" data-rb-spin="' + i + '">' +
          Icons.SPIN_RIGHT[i] +
          (t.fly ? '<span class="flyout-arrow">▶</span>' : '') +
        '</button>';
      }).join('');
      return;
    }

    if (mt === 'doffer' && st === 'parameters') {
      rb.style.display = 'flex';
      const activeIdx = id === 'D3' ? 1 : 0;
      rb.innerHTML = [0, 1].map(function (i) {
        return '<button type="button" class="rightbar-btn ' + (activeIdx === i ? 'active' : '') + '" style="flex:0 0 60px;" data-nav="' + (i === 0 ? 'D2' : 'D3') + '">' +
          Icons.DOFFER_PARAM[i] +
          (i === 1 && activeIdx === 1 ? '<span class="flyout-arrow">▶</span>' : '') +
        '</button>';
      }).join('') + '<div style="flex:1;background:transparent;"></div>';
      return;
    }

    if (mt === 'doffer' && st === 'service') {
      rb.style.display = 'flex';
      const activeIdx = id === 'D5' ? 1 : id === 'D6' ? 2 : 0;
      rb.innerHTML = ['D4', 'D5', 'D6'].map(function (nid, i) {
        return '<button type="button" class="rightbar-btn ' + (activeIdx === i ? 'active' : '') + '" style="flex:0 0 60px;" data-nav="' + nid + '">' +
          Icons.DOFFER_SERVICE[i] +
        '</button>';
      }).join('') + '<div style="flex:1;background:transparent;"></div>';
      return;
    }

    if (mt === 'machine' && st === 'settings') {
      rb.style.display = 'flex';
      const items = [
        { name: 'System', locked: false },
        { name: 'Stoppage', locked: false },
        { name: 'User', locked: true },
        { name: 'Configuration', locked: false },
        { name: 'Shift', locked: false },
        { name: 'Machine counter', locked: false },
        { name: 'History', locked: true }
      ];
      rb.innerHTML = items.map(function (it) {
        const active = (id === 'M1' && it.name === 'System') ? 'active' : '';
        return '<button type="button" class="rightbar-btn ' + active + (it.locked ? ' locked' : '') + '" style="flex:0 0 62px;font-size:12.5px;font-weight:' + (active ? '600' : '400') + ';" data-m1-side="' + it.name + '">' + tr(it.name) + '</button>';
      }).join('') + '<div style="flex:1;background:transparent;"></div>';
      return;
    }

    rb.style.display = 'none';
    rb.innerHTML = '';
  }

  function renderBottomBar() {
    const bb = document.getElementById('hmi-bottombar');
    const id = State.route.screenId;
    if (['S2', 'S3', 'S4', 'S5'].indexOf(id) >= 0) {
      bb.style.display = 'flex';
      const map = ['S2', 'S3', 'S4', 'S5'];
      bb.innerHTML = map.map(function (nid, i) {
        const wideCls = i === 3 ? ' bottombar-btn-wide' : '';
        return '<button type="button" class="bottombar-btn' + wideCls + (id === nid ? ' active' : '') + '" data-bb-wind="' + nid + '">' +
          Icons.WIND_BOTTOM[i] +
        '</button>';
      }).join('');
      return;
    }
    if (['S8', 'S9', 'S10'].indexOf(id) >= 0) {
      bb.style.display = 'flex';
      const map = ['S8', 'S9', 'S10'];
      bb.innerHTML = map.map(function (nid, i) {
        return '<button type="button" class="bottombar-btn ' + (id === nid ? 'active' : '') + '" data-nav="' + nid + '">' +
          Icons.AUX_BOTTOM[i] +
        '</button>';
      }).join('');
      return;
    }
    bb.style.display = 'none';
    bb.innerHTML = '';
  }

  function renderContent() {
    const content = document.getElementById('hmi-content');
    const id = State.route.screenId;
    const d = State.data;
    let html = '';

    if (window.EasySpin.ScreensSpinning[id]) html = window.EasySpin.ScreensSpinning[id](d);
    else if (window.EasySpin.ScreensDoffer[id]) html = window.EasySpin.ScreensDoffer[id](d);
    else if (window.EasySpin.ScreensConveyor[id]) html = window.EasySpin.ScreensConveyor[id](d);
    else if (id === 'M1') html = window.EasySpin.ScreensMachine.M1(d);
    else html = window.EasySpin.ScreensMachine.placeholder(State.route.placeholderInfo);

    content.innerHTML = html;
    content.classList.toggle('help-mode', State.ui.helpMode);
  }

  function renderFooter() {
    const footer = document.getElementById('hmi-footer');
    const ctx = State.getActiveContext();
    let timeStr = I18n ? I18n.formatTime(ctx.time) : ctx.time;
    let dateStr = I18n ? I18n.formatDate(ctx.date) : ctx.date;
    if (State.data.meta.liveClock) {
      const now = new Date();
      if (I18n && I18n.getLang() === 'vi') {
        timeStr = now.toLocaleTimeString('vi-VN', { hour12: false });
        dateStr = now.toLocaleDateString('vi-VN');
      } else {
        timeStr = now.toLocaleTimeString('en-US');
        dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      }
    }
    const log1 = ctx.log1 ? (I18n ? I18n.formatLog(ctx.log1) : ctx.log1) : '&nbsp;';
    const log2 = I18n ? I18n.formatLog(ctx.log2) : ctx.log2;
    footer.innerHTML =
      '<div class="footer-logs">' +
        '<div class="footer-log-line">' + log1 + '</div>' +
        '<div class="footer-log-line">' + log2 + '</div>' +
      '</div>' +
      '<div class="footer-clock">' +
        '<div>' + timeStr + '</div>' +
        '<div>' + dateStr + '</div>' +
      '</div>';
  }

  function renderCompareLayers() {
    const stage = document.getElementById('stage');
    const overlay = document.getElementById('ref-overlay');
    const side = document.getElementById('ref-side-panel');
    const meta = Meta[State.route.screenId];
    const hasRef = meta && meta.refImage;

    stage.classList.toggle('compare-side-by-side', State.ui.compareMode === 'side' && hasRef);

    if (State.ui.compareMode === 'overlay' && hasRef) {
      overlay.classList.add('visible');
      overlay.innerHTML = '<img src="' + meta.refImage + '" style="opacity:' + State.ui.overlayOpacity + ';" alt="Reference overlay"/>';
    } else {
      overlay.classList.remove('visible');
      overlay.innerHTML = '';
    }

    if (State.ui.compareMode === 'side' && hasRef) {
      side.innerHTML =
        '<div class="ref-side-hdr"><span>Ảnh gốc máy thật: ' + meta.code + ' — ' + meta.title + '</span><button type="button" class="wd-btn" style="flex:0 0 auto;" id="btn-close-side">Đóng</button></div>' +
        '<img src="' + meta.refImage + '" alt="Reference photo"/>';
      const btn = document.getElementById('btn-close-side');
      if (btn) btn.addEventListener('click', function () {
        State.ui.compareMode = 'off';
        renderAll();
      });
    }

    updateScale();
  }

  function renderDrawer() {
    const drawer = document.getElementById('wrapper-drawer');
    const meta = Meta[State.route.screenId];
    const banner = document.getElementById('help-banner');
    drawer.classList.toggle('open', State.ui.drawerOpen);
    banner.classList.toggle('visible', State.ui.helpMode);

    if (!State.ui.drawerOpen) return;

    drawer.innerHTML =
      '<div class="wd-section">' +
        '<div class="wd-title">Màn hình hiện tại</div>' +
        '<div class="wd-meta-info">' +
          (meta ? ('<b>' + meta.code + ': ' + meta.title + '</b><br/>' + meta.vnTitle + '<br/><span style="opacity:.75;">Nguồn gốc: ' + (meta.machineContext === 'may01' ? 'Máy 01 (TN)' : 'Máy 15 (Inbetriebnahme)') + '</span>') : '<b>Placeholder</b> — Chưa có ảnh chụp gốc') +
        '</div>' +
      '</div>' +
      '<div class="wd-section">' +
        '<div class="wd-title">Chuyển nhanh 20 màn hình</div>' +
        '<div class="wd-screen-grid">' +
          window.EasySpin.SCREEN_ORDER.map(function (sid) {
            return '<button type="button" class="wd-scr-btn ' + (State.route.screenId === sid ? 'active' : '') + '" data-nav="' + sid + '" title="' + Meta[sid].title + '">' + sid + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="wd-section">' +
        '<div class="wd-title">Ngôn ngữ giao diện</div>' +
        '<div class="wd-row">' +
          '<button type="button" class="wd-btn ' + (I18n.getLang() === 'vi' ? 'active' : '') + '" data-set-lang="vi">Tiếng Việt</button>' +
          '<button type="button" class="wd-btn ' + (I18n.getLang() === 'en' ? 'active' : '') + '" data-set-lang="en">English</button>' +
        '</div>' +
      '</div>' +
      '<div class="wd-section">' +
        '<div class="wd-title">Đối chiếu ảnh gốc 1:1</div>' +
        '<div class="wd-row">' +
          '<button type="button" class="wd-btn ' + (State.ui.compareMode === 'off' ? 'active' : '') + '" data-cmp="off">Tắt</button>' +
          '<button type="button" class="wd-btn ' + (State.ui.compareMode === 'side' ? 'active' : '') + '" data-cmp="side">Song song</button>' +
          '<button type="button" class="wd-btn ' + (State.ui.compareMode === 'overlay' ? 'active' : '') + '" data-cmp="overlay">Lồng mờ</button>' +
        '</div>' +
        (State.ui.compareMode === 'overlay' ? '<input type="range" min="0.1" max="0.95" step="0.05" value="' + State.ui.overlayOpacity + '" class="wd-slider" id="wd-opacity"/>' : '') +
      '</div>' +
      '<div class="wd-section">' +
        '<div class="wd-title">Chế độ & Hồ sơ máy</div>' +
        '<select class="wd-select" id="wd-profile" style="margin-bottom:8px;">' +
          '<option value="unified" ' + (State.data.meta.profileMode === 'unified' ? 'selected' : '') + '>Hợp nhất (Đủ 20 màn hình)</option>' +
          '<option value="may01" ' + (State.data.meta.profileMode === 'may01' ? 'selected' : '') + '>Máy 01 — TN (Spinning)</option>' +
          '<option value="may15" ' + (State.data.meta.profileMode === 'may15' ? 'selected' : '') + '>Máy 15 — Inbetriebnahme (Doffer)</option>' +
        '</select>' +
        '<div class="wd-row">' +
          '<button type="button" class="wd-btn ' + (State.ui.helpMode ? 'active' : '') + '" id="wd-help-btn">Chú thích VN (?)</button>' +
          '<button type="button" class="wd-btn ' + (State.data.meta.liveClock ? 'active' : '') + '" id="wd-clock-btn">Đồng hồ thật</button>' +
        '</div>' +
      '</div>' +
      '<div class="wd-section">' +
        '<div class="wd-row">' +
          '<button type="button" class="wd-btn" id="wd-export-btn">Xuất JSON</button>' +
          '<button type="button" class="wd-btn danger" id="wd-reset-btn">Khôi phục gốc</button>' +
        '</div>' +
      '</div>';

    bindDrawerEvents(drawer);
  }

  function bindDrawerEvents(drawer) {
    drawer.querySelectorAll('[data-nav]').forEach(function (b) {
      b.addEventListener('click', function () { navigateTo(b.getAttribute('data-nav')); });
    });
    drawer.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        I18n.setLang(b.getAttribute('data-set-lang'));
        renderAll();
      });
    });
    drawer.querySelectorAll('[data-cmp]').forEach(function (b) {
      b.addEventListener('click', function () {
        State.ui.compareMode = b.getAttribute('data-cmp');
        renderAll();
      });
    });
    const op = document.getElementById('wd-opacity');
    if (op) op.addEventListener('input', function () {
      State.ui.overlayOpacity = parseFloat(op.value);
      const img = document.querySelector('#ref-overlay img');
      if (img) img.style.opacity = String(State.ui.overlayOpacity);
    });
    const prof = document.getElementById('wd-profile');
    if (prof) prof.addEventListener('change', function () {
      State.data.meta.profileMode = prof.value;
      State.save();
      renderAll();
    });
    const helpBtn = document.getElementById('wd-help-btn');
    if (helpBtn) helpBtn.addEventListener('click', function () {
      State.ui.helpMode = !State.ui.helpMode;
      renderAll();
    });
    const clockBtn = document.getElementById('wd-clock-btn');
    if (clockBtn) clockBtn.addEventListener('click', function () {
      State.data.meta.liveClock = !State.data.meta.liveClock;
      State.save();
      syncClockTimer();
      renderAll();
    });
    const expBtn = document.getElementById('wd-export-btn');
    if (expBtn) expBtn.addEventListener('click', function () {
      const blob = new Blob([JSON.stringify(State.data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'easyspin-parameters.json';
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast('Đã xuất easyspin-parameters.json');
    });
    const resetBtn = document.getElementById('wd-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', function () {
      State.resetAll();
      showToast('Đã khôi phục thông số gốc từ 20 ảnh');
      renderAll();
    });
  }

  function bindShellEvents() {
    document.querySelectorAll('[data-main-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const mt = btn.getAttribute('data-main-tab');
        if (mt === 'spinning') navigateTo('S2');
        else if (mt === 'doffer') navigateTo('D1');
        else if (mt === 'conveyor') navigateTo('C1');
        else if (mt === 'machine') navigateTo('M1');
        else if (mt === 'statistics') navigatePlaceholder('statistics', '', tr('Statistics (Thống kê)'), tr('Chưa có nội dung gốc cho phân hệ Statistics trong bộ 21 ảnh.'));
        else if (mt === 'alarms') navigatePlaceholder('alarms', '', tr('Alarms (Cảnh báo & Lịch sử lỗi)'), tr('Chưa có nội dung gốc cho phân hệ Alarms trong bộ 21 ảnh.'));
      });
    });

    document.querySelectorAll('[data-sub-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const mt = State.route.mainTab;
        const st = btn.getAttribute('data-sub-tab');
        if (mt === 'spinning') {
          if (st === 'parameters') navigateTo('S2');
          else navigatePlaceholder('spinning', st, tr('Spinning') + ' > ' + tr(window.EasySpin.SUBTAB_LABELS[st]), 'Chưa có ảnh chụp màn hình gốc cho tab này.');
        } else if (mt === 'doffer') {
          if (st === 'operation') navigateTo('D1');
          else if (st === 'parameters') navigateTo('D2');
          else if (st === 'service') navigateTo('D6');
          else if (st === 'teaching') {
            if (State.data.meta.userRole !== 'Inbetriebnahme' && State.data.meta.profileMode !== 'may15') {
              showToast('Cần quyền Inbetriebnahme (bấm nút Chìa khóa) để mở Teaching');
              return;
            }
            navigateTo('D7');
          }
        } else if (mt === 'conveyor') {
          if (st === 'operation') navigateTo('C1');
          else if (st === 'parameters') navigateTo('C2');
          else navigatePlaceholder('conveyor', st, tr('Conveyor') + ' > ' + tr('Service'), 'Chưa có ảnh chụp màn hình gốc cho ' + tr('Conveyor') + ' > ' + tr('Service') + '.');
        } else if (mt === 'machine') {
          if (st === 'settings') navigateTo('M1');
          else navigatePlaceholder('machine', st, tr('Machine') + ' > ' + tr(window.EasySpin.SUBTAB_LABELS[st]), 'Chưa có ảnh chụp màn hình gốc cho mục này.');
        }
      });
    });

    const pwr = document.getElementById('btn-sys-power');
    if (pwr) pwr.addEventListener('click', function () {
      Numpad.openChoice({
        title: 'SAURER EasySpin HMI',
        value: 'info',
        options: [
          { value: 'tools', label: 'Mở / Đóng Công cụ HMI & Đối chiếu ảnh' },
          { value: 'reset', label: 'Khôi phục toàn bộ thông số gốc' }
        ],
        onConfirm: function (v) {
          if (v === 'tools') { State.ui.drawerOpen = !State.ui.drawerOpen; renderAll(); }
          if (v === 'reset') { State.resetAll(); showToast('Đã khôi phục thông số gốc'); renderAll(); }
        }
      });
    });

    const keyBtn = document.getElementById('btn-sys-key');
    if (keyBtn) keyBtn.addEventListener('click', function () {
      Numpad.openLogin(function (role) {
        showToast('Đã chuyển tài khoản: ' + role);
        renderAll();
      });
    });

    const helpBtn = document.getElementById('btn-sys-help');
    if (helpBtn) helpBtn.addEventListener('click', function () {
      State.ui.helpMode = !State.ui.helpMode;
      renderAll();
    });

    // Rightbar Spinning
    document.querySelectorAll('[data-rb-spin]').forEach(function (b) {
      b.addEventListener('click', function () {
        const idx = Number(b.getAttribute('data-rb-spin'));
        const map = [null, 'S1', 'S2', 'S6', 'S7', 'S8'];
        if (map[idx]) navigateTo(map[idx]);
        else navigatePlaceholder('spinning', 'parameters', tr('Spinning') + ' > ' + tr('Parameters') + ' > ' + tr('Spindle / Traveler'), 'Icon phụ đầu tiên này chưa có ảnh chụp màn hình gốc.');
      });
    });

    // Bottom bar Winding
    document.querySelectorAll('[data-bb-wind]').forEach(function (b) {
      b.addEventListener('click', function () {
        const t = b.getAttribute('data-bb-wind');
        if (t === 'PH') navigatePlaceholder('spinning', 'parameters', tr('Sub-tab 5'), 'Tab phụ thứ 5 của Winding chưa có ảnh chụp màn hình gốc.');
        else navigateTo(t);
      });
    });

    // Machine M1 right sidebar
    document.querySelectorAll('[data-m1-side]').forEach(function (b) {
      b.addEventListener('click', function () {
        const name = b.getAttribute('data-m1-side');
        if (name === 'System') navigateTo('M1');
        else navigatePlaceholder('machine', 'settings', tr('Machine') + ' > ' + tr('Settings') + ' > ' + tr(name), 'Mục ' + tr(name) + ' chưa có ảnh chụp màn hình gốc.');
      });
    });
  }

  function bindContentEvents() {
    const content = document.getElementById('hmi-content');

    content.querySelectorAll('[data-nav]').forEach(function (b) {
      b.addEventListener('click', function () { navigateTo(b.getAttribute('data-nav')); });
    });

    content.querySelectorAll('[data-edit]').forEach(function (b) {
      b.addEventListener('click', function () {
        const path = b.getAttribute('data-edit');
        Numpad.open({
          title: b.getAttribute('data-title') || path,
          unit: b.getAttribute('data-unit') || '',
          value: State.getByPath(path),
          defaultValue: b.getAttribute('data-def'),
          min: parseFloat(b.getAttribute('data-min')),
          max: parseFloat(b.getAttribute('data-max')),
          decimals: parseInt(b.getAttribute('data-dec'), 10),
          allowText: b.getAttribute('data-text') === '1',
          onConfirm: function (val) {
            State.setByPath(path, val);
            renderAll();
          }
        });
      });
    });

    content.querySelectorAll('[data-choice]').forEach(function (b) {
      b.addEventListener('click', function () {
        const path = b.getAttribute('data-choice');
        const list = (b.getAttribute('data-choices') || '').split('|').map(function (x) { return { value: x, label: tr(x) }; });
        Numpad.openChoice({
          title: b.getAttribute('data-title') || tr('Select option'),
          value: State.getByPath(path),
          options: list,
          onConfirm: function (val) {
            if (path === 'M1.language') {
              I18n.setLang(val === 'Tiếng Việt' ? 'vi' : 'en');
            } else {
              State.setByPath(path, val);
            }
            renderAll();
          }
        });
      });
    });

    content.querySelectorAll('[data-action="toggle-clock"]').forEach(function (b) {
      b.addEventListener('click', function () {
        State.data.meta.liveClock = !State.data.meta.liveClock;
        State.save();
        syncClockTimer();
        showToast(State.data.meta.liveClock ? 'Đang chạy đồng hồ thực tế' : 'Đã giữ mốc giờ ảnh chụp gốc');
        renderFooter();
      });
    });

    // S2 table events
    content.querySelectorAll('[data-s2-row]').forEach(function (tr) {
      tr.addEventListener('click', function () {
        State.data.S2.selectedRow = Number(tr.getAttribute('data-s2-row'));
        State.save();
        renderContent();
      });
    });
    content.querySelectorAll('[data-s2-edit]').forEach(function (td) {
      td.addEventListener('click', function (ev) {
        ev.stopPropagation();
        const rowIdx = Number(td.getAttribute('data-row'));
        const field = td.getAttribute('data-s2-edit');
        const row = State.data.S2.steps[rowIdx];
        State.data.S2.selectedRow = rowIdx;
        const fieldName = field === 'ringRail' ? tr('Ring rail') : field === 'speed' ? tr('Speed') : tr('% speed');
        Numpad.open({
          title: tr('Step') + ' ' + row.step + ' — ' + fieldName,
          unit: field === 'ringRail' ? 'mm' : field === 'speed' ? 'rpm' : '%',
          value: row[field],
          min: field === 'ringRail' ? 0 : field === 'speed' ? 5000 : 20,
          max: field === 'ringRail' ? 196 : field === 'speed' ? 22000 : 100,
          decimals: 0,
          onConfirm: function (val) {
            if (field === 'pct') {
              const maxSpd = Math.max.apply(null, State.data.S2.steps.map(function (x) { return x.speed; })) || 18500;
              row.speed = Math.round((val / 100) * maxSpd);
              row.pct = val;
            } else {
              row[field] = val;
            }
            State.save();
            renderContent();
          }
        });
      });
    });
    content.querySelectorAll('[data-s2-move]').forEach(function (b) {
      b.addEventListener('click', function () {
        const dir = b.getAttribute('data-s2-move');
        const len = State.data.S2.steps.length;
        if (dir === 'top') State.data.S2.selectedRow = 0;
        else if (dir === 'bot') State.data.S2.selectedRow = len - 1;
        else if (dir === 'up') State.data.S2.selectedRow = Math.max(0, State.data.S2.selectedRow - 1);
        else if (dir === 'down') State.data.S2.selectedRow = Math.min(len - 1, State.data.S2.selectedRow + 1);
        State.save();
        renderContent();
      });
    });

    // S7 gear table selection
    content.querySelectorAll('[data-gear]').forEach(function (tr) {
      tr.addEventListener('click', function () {
        const parts = tr.getAttribute('data-gear').split(':');
        State.data.S7.gearTop = Number(parts[0]);
        State.data.S7.gearBottom = Number(parts[1]);
        State.data.S7.breakDraft = parseFloat(parts[2]);
        State.save();
        renderContent();
      });
    });

    // Doffer toggles & actions
    content.querySelectorAll('[data-dof-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        const key = b.getAttribute('data-dof-toggle');
        State.data.doffer[key] = !State.data.doffer[key];
        State.save();
        renderContent();
      });
    });

    content.querySelectorAll('[data-d2-stop]').forEach(function (b) {
      b.addEventListener('click', function () {
        State.data.doffer.freeStop = Number(b.getAttribute('data-d2-stop'));
        State.save();
        renderContent();
      });
    });
    content.querySelectorAll('[data-d2-tile]').forEach(function (b) {
      b.addEventListener('click', function () {
        State.data.doffer.selectedStopBtn = Number(b.getAttribute('data-d2-tile'));
        State.save();
        renderContent();
      });
    });

    // D4 Manual 1 & D7 Teaching controls
    content.querySelectorAll('[data-d4-act]').forEach(function (b) {
      b.addEventListener('click', function () {
        const act = b.getAttribute('data-d4-act');
        if (act === 'up') {
          State.data.doffer.armPosition = 'up';
          State.data.doffer.heightPct = Math.min(88, State.data.doffer.heightPct + 18);
        } else if (act === 'down') {
          State.data.doffer.armPosition = 'down';
          State.data.doffer.heightPct = Math.max(4, State.data.doffer.heightPct - 18);
        } else if (act === 'in' || act === 'out') {
          State.data.doffer.armSwivel = act;
        }
        State.save();
        renderContent();
      });
    });
    content.querySelectorAll('[data-d4-rail]').forEach(function (b) {
      b.addEventListener('click', function () {
        State.data.doffer.railMode = b.getAttribute('data-d4-rail');
        State.save();
        renderContent();
      });
    });
    content.querySelectorAll('[data-d4-tog]').forEach(function (b) {
      b.addEventListener('click', function () {
        const k = b.getAttribute('data-d4-tog');
        State.data.doffer[k] = !State.data.doffer[k];
        State.save();
        renderContent();
      });
    });

    // D5 Manual 2
    content.querySelectorAll('[data-d5-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        const idx = Number(b.getAttribute('data-d5-btn'));
        State.data.doffer.manual2[idx] = !State.data.doffer.manual2[idx];
        State.save();
        renderContent();
      });
    });

    // D6 Step list
    content.querySelectorAll('[data-d6-step]').forEach(function (tr) {
      tr.addEventListener('click', function () {
        State.data.doffer.selectedStepNo = Number(tr.getAttribute('data-d6-step'));
        State.save();
        renderContent();
      });
    });
    content.querySelectorAll('[data-d6-page]').forEach(function (b) {
      b.addEventListener('click', function () {
        const v = b.getAttribute('data-d6-page');
        if (v === 'prev') State.data.doffer.stepPage = Math.max(1, State.data.doffer.stepPage - 1);
        else if (v === 'next') State.data.doffer.stepPage = Math.min(4, State.data.doffer.stepPage + 1);
        else State.data.doffer.stepPage = Number(v);
        State.save();
        renderContent();
      });
    });
    content.querySelectorAll('[data-d6-move]').forEach(function (b) {
      b.addEventListener('click', function () {
        const delta = Number(b.getAttribute('data-d6-move'));
        const cur = State.data.doffer.selectedStepNo;
        State.data.doffer.selectedStepNo = Math.max(29, Math.min(38, cur + delta));
        State.save();
        renderContent();
      });
    });

    // D7 Teaching checkboxes
    content.querySelectorAll('[data-teach-idx]').forEach(function (b) {
      b.addEventListener('click', function () {
        const idx = Number(b.getAttribute('data-teach-idx'));
        State.data.doffer.teachingSelectedIdx = idx;
        State.data.doffer.teachingChecked[idx] = !State.data.doffer.teachingChecked[idx];
        State.save();
        renderContent();
      });
    });
  }

  function initTooltips() {
    const box = document.getElementById('vi-tooltip-box');
    document.addEventListener('mousemove', function (ev) {
      if (!State.ui.helpMode) {
        box.classList.remove('visible');
        return;
      }
      const target = ev.target.closest('[data-tip]');
      if (!target) {
        box.classList.remove('visible');
        return;
      }
      const key = target.getAttribute('data-tip');
      const txt = window.EasySpin.TOOLTIPS_VI[key];
      if (!txt) {
        box.classList.remove('visible');
        return;
      }
      box.innerHTML = '<div class="tt-title">Giải thích kỹ thuật (' + key + ')</div><div>' + txt + '</div>';
      box.classList.add('visible');
      const bx = Math.min(window.innerWidth - 325, ev.clientX + 16);
      const by = Math.min(window.innerHeight - 130, ev.clientY + 16);
      box.style.left = bx + 'px';
      box.style.top = by + 'px';
    });
  }

  function syncClockTimer() {
    clearInterval(clockTimer);
    if (State.data.meta.liveClock) {
      clockTimer = setInterval(renderFooter, 1000);
    }
  }

  function renderLangPill() {
    const lang = I18n ? I18n.getLang() : 'vi';
    document.querySelectorAll('[data-lang-pill]').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-lang-pill') === lang);
    });
  }

  function renderAll() {
    if (I18n) I18n.syncBodyClass();
    renderLangPill();
    renderHeader();
    renderSubbar();
    renderStatus();
    renderRightBar();
    renderBottomBar();
    renderContent();
    renderFooter();
    renderCompareLayers();
    renderDrawer();
    bindShellEvents();
    bindContentEvents();
  }

  function init() {
    const params = new URLSearchParams(window.location.search || '');
    const hashId = (window.location.hash || '').replace(/^#/, '').trim();
    const screenParam = params.get('screen') || (Meta[hashId] ? hashId : '');
    const phParam = params.get('placeholder');
    const pureParam = params.get('pure');
    const langParam = params.get('lang');

    if (langParam === 'en' || langParam === 'vi') {
      I18n.setLang(langParam, { save: false });
    } else if (I18n) {
      I18n.syncBodyClass();
    }

    if (pureParam === '1') {
      document.body.classList.add('pure-capture');
    }

    if (phParam) {
      const phMap = {
        alarms: ['alarms', '', tr('Alarms (Cảnh báo & Lịch sử lỗi)'), tr('Chưa có nội dung gốc cho phân hệ Alarms.')],
        statistics: ['statistics', '', tr('Statistics (Thống kê)'), tr('Chưa có nội dung gốc cho phân hệ Statistics.')],
        overview: ['machine', 'overview', tr('Machine') + ' > ' + tr('Overview'), 'Chưa có nội dung gốc cho màn hình ' + tr('Overview') + '.'],
        article: ['machine', 'article', tr('Machine') + ' > ' + tr('Article'), 'Chưa có nội dung gốc cho màn hình ' + tr('Article') + '.']
      };
      const entry = phMap[phParam] || ['alarms', '', phParam, 'Chưa có nội dung gốc cho màn hình này.'];
      State.route.screenId = 'PLACEHOLDER';
      State.route.mainTab = entry[0];
      State.route.subTab = entry[1];
      State.route.placeholderInfo = { label: entry[2], desc: entry[3] };
    } else if (screenParam && Meta[screenParam]) {
      State.route.screenId = screenParam;
      State.route.mainTab = Meta[screenParam].mainTab;
      State.route.subTab = Meta[screenParam].subTab;
      State.route.placeholderInfo = null;
    }

    const stageEl = document.getElementById('stage');
    const lxStage = document.getElementById('lichxich-stage');
    const btnLichXich = document.getElementById('wrapper-nav-lichxich');
    const btnEasySpin = document.getElementById('wrapper-nav-easyspin');
    const lxImg = document.getElementById('lx-sheet-img');
    const lxViewport = document.getElementById('lx-sheet-viewport');
    const lxPdfDl = document.getElementById('lx-pdf-dl');
    const lxPrevBtn = document.getElementById('lx-prev-btn');
    const lxNextBtn = document.getElementById('lx-next-btn');
    const zoomOutBtn = document.getElementById('zoom-out-btn');
    const zoomInBtn = document.getElementById('zoom-in-btn');
    const zoomSlider = document.getElementById('zoom-slider');
    const zoomResetBtn = document.getElementById('zoom-reset-btn');

    const LX_SHEETS = [
      {
        id: 'nam2027',
        img: 'assets/lich-xich/lich_bao_duong_nam_2027.png',
        pdf: 'assets/lich-xich/pdf/lich_bao_duong_nam_2027.pdf',
        pdfName: 'lich_bao_duong_nam_2027.pdf',
        alt: 'LỊCH BẢO DƯỠNG NĂM 2027'
      },
      {
        id: 'daumo2027',
        img: 'assets/lich-xich/lich_dau_mo_2027.png',
        pdf: 'assets/lich-xich/pdf/lich_dau_mo_2027.pdf',
        pdfName: 'lich_dau_mo_2027.pdf',
        alt: 'Lịch dầu mỡ 2027'
      },
      {
        id: 't1',
        img: 'assets/lich-xich/lich_thang_1_2027.png',
        pdf: 'assets/lich-xich/pdf/lich_thang_1_2027.pdf',
        pdfName: 'lich_thang_1_2027.pdf',
        alt: 'Kế hoạch bảo trì Tháng 1/2027'
      }
    ];
    let lxActiveId = 't1';

    function clampZoom(v) {
      return Math.max(70, Math.min(300, Math.round(v / 5) * 5));
    }

    function syncZoomUI() {
      const z = zoomState[appMode];
      if (zoomSlider) zoomSlider.value = String(z);
      if (zoomResetBtn) zoomResetBtn.textContent = z + '%';
    }

    function applyLxZoom() {
      if (!lxImg || !lxViewport) return;
      const z = zoomState.lichxich;
      if (z === 100) {
        lxImg.classList.add('fit');
        lxImg.classList.remove('zoomed');
        lxImg.style.width = '';
        lxViewport.classList.remove('zoomed');
      } else {
        lxImg.classList.remove('fit');
        lxImg.classList.add('zoomed');
        lxImg.style.width = z + '%';
        lxViewport.classList.toggle('zoomed', z > 100);
      }
    }

    function setActiveZoom(nextPct) {
      zoomState[appMode] = clampZoom(nextPct);
      syncZoomUI();
      if (appMode === 'lichxich') applyLxZoom();
      else updateScale();
    }

    function setLxSheet(sheetId) {
      const idx = LX_SHEETS.findIndex(function (s) { return s.id === sheetId; });
      const info = LX_SHEETS[idx >= 0 ? idx : 2];
      lxActiveId = info.id;
      if (lxImg) {
        lxImg.src = info.img;
        lxImg.alt = info.alt;
      }
      if (lxPdfDl) {
        lxPdfDl.href = info.pdf;
        lxPdfDl.setAttribute('download', info.pdfName);
      }
      document.querySelectorAll('[data-lx-sheet]').forEach(function (btn) {
        const isAct = btn.getAttribute('data-lx-sheet') === info.id;
        btn.classList.toggle('active', isAct);
        btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
      });
      if (lxPrevBtn) lxPrevBtn.disabled = (idx <= 0);
      if (lxNextBtn) lxNextBtn.disabled = (idx >= LX_SHEETS.length - 1);
      if (lxViewport) { lxViewport.scrollTop = 0; lxViewport.scrollLeft = 0; }
      applyLxZoom();
    }

    function setAppMode(mode) {
      if (!stageEl || !lxStage || !btnLichXich || !btnEasySpin) return;
      appMode = (mode === 'lichxich') ? 'lichxich' : 'easyspin';
      const isLx = (appMode === 'lichxich');
      document.body.classList.toggle('mode-lichxich', isLx);
      btnLichXich.classList.toggle('active', isLx);
      btnEasySpin.classList.toggle('active', !isLx);
      stageEl.style.display = isLx ? 'none' : '';
      lxStage.classList.toggle('active', isLx);
      lxStage.setAttribute('aria-hidden', isLx ? 'false' : 'true');
      syncZoomUI();
      if (isLx) setLxSheet(lxActiveId);
      else updateScale();
    }

    if (btnLichXich && btnEasySpin) {
      btnLichXich.addEventListener('click', function () { setAppMode('lichxich'); });
      btnEasySpin.addEventListener('click', function () { setAppMode('easyspin'); });
    }
    document.querySelectorAll('[data-lx-sheet]').forEach(function (btn) {
      btn.addEventListener('click', function () { setLxSheet(btn.getAttribute('data-lx-sheet')); });
    });
    if (lxPrevBtn) lxPrevBtn.addEventListener('click', function () {
      const idx = LX_SHEETS.findIndex(function (s) { return s.id === lxActiveId; });
      if (idx > 0) setLxSheet(LX_SHEETS[idx - 1].id);
    });
    if (lxNextBtn) lxNextBtn.addEventListener('click', function () {
      const idx = LX_SHEETS.findIndex(function (s) { return s.id === lxActiveId; });
      if (idx < LX_SHEETS.length - 1) setLxSheet(LX_SHEETS[idx + 1].id);
    });
    if (zoomSlider) zoomSlider.addEventListener('input', function () {
      setActiveZoom(Number(zoomSlider.value));
    });
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', function () {
      setActiveZoom(zoomState[appMode] - 15);
    });
    if (zoomInBtn) zoomInBtn.addEventListener('click', function () {
      setActiveZoom(zoomState[appMode] + 15);
    });
    if (zoomResetBtn) zoomResetBtn.addEventListener('click', function () {
      setActiveZoom(100);
    });
    if (lxImg) lxImg.addEventListener('dblclick', function () {
      setActiveZoom(zoomState.lichxich === 100 ? 150 : 100);
    });
    if (params.get('view') === 'lichxich') {
      const sh = params.get('sheet');
      if (sh) lxActiveId = sh;
      setAppMode('lichxich');
    } else {
      syncZoomUI();
      setLxSheet(lxActiveId);
    }
    const langBtn = document.getElementById('wrapper-lang-btn');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        const next = I18n.getLang() === 'vi' ? 'en' : 'vi';
        I18n.setLang(next);
        showToast(next === 'vi' ? 'Đã chuyển sang Tiếng Việt' : 'Switched to English');
        renderAll();
      });
    }
    const toggleBtn = document.getElementById('wrapper-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        State.ui.drawerOpen = !State.ui.drawerOpen;
        renderDrawer();
      });
    }
    window.addEventListener('resize', updateScale);
    initTooltips();
    syncClockTimer();
    renderAll();
    updateScale();
  }

  window.EasySpin.App = {
    init: init,
    navigateTo: navigateTo,
    renderAll: renderAll
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
