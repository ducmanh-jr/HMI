(function () {
  window.EasySpin = window.EasySpin || {};

  function getModalRoot() {
    return document.getElementById('hmi-modal-root');
  }

  function closeModal() {
    const root = getModalRoot();
    if (root) root.innerHTML = '';
  }

  function tr(s) {
    return (window.EasySpin.I18n && window.EasySpin.I18n.t) ? window.EasySpin.I18n.t(s) : s;
  }

  function openNumpad(opts) {
    const root = getModalRoot();
    if (!root) return;

    const title = opts.title || tr('Enter value');
    const unit = opts.unit || '';
    const min = opts.min !== undefined ? opts.min : -999999;
    const max = opts.max !== undefined ? opts.max : 999999;
    const decimals = opts.decimals !== undefined ? opts.decimals : 2;
    let buf = String(opts.value !== undefined ? opts.value : '');
    let fresh = true;

    function render() {
      root.innerHTML =
        '<div class="hmi-modal-backdrop" id="np-backdrop">' +
          '<div class="hmi-modal" style="width:330px;">' +
            '<div class="hmi-modal-hdr">' +
              '<span>' + escapeHtml(title) + '</span>' +
              '<span style="font-size:12px;opacity:.85;">' + escapeHtml(unit) + '</span>' +
            '</div>' +
            '<div class="hmi-modal-body">' +
              '<div class="numpad-meta">' +
                '<span>' + tr('Min:') + ' ' + min + '</span>' +
                '<span>' + tr('Max:') + ' ' + max + '</span>' +
              '</div>' +
              '<div class="numpad-display" id="np-display">' + escapeHtml(buf || '0') + '</div>' +
              '<div class="numpad-grid">' +
                '<button class="numpad-key" data-k="7">7</button>' +
                '<button class="numpad-key" data-k="8">8</button>' +
                '<button class="numpad-key" data-k="9">9</button>' +
                '<button class="numpad-key key-fn" data-k="BS">←</button>' +
                '<button class="numpad-key" data-k="4">4</button>' +
                '<button class="numpad-key" data-k="5">5</button>' +
                '<button class="numpad-key" data-k="6">6</button>' +
                '<button class="numpad-key key-fn" data-k="CLR">' + tr('CLR') + '</button>' +
                '<button class="numpad-key" data-k="1">1</button>' +
                '<button class="numpad-key" data-k="2">2</button>' +
                '<button class="numpad-key" data-k="3">3</button>' +
                '<button class="numpad-key key-ok" data-k="OK">OK</button>' +
                '<button class="numpad-key" data-k="0">0</button>' +
                '<button class="numpad-key" data-k=".">.</button>' +
                '<button class="numpad-key key-fn" data-k="NEG">+/-</button>' +
                '<button class="numpad-key key-cancel key-wide" data-k="ESC">' + tr('ESC') + '</button>' +
                '<button class="numpad-key key-fn key-wide" data-k="DEF">' + tr('Default') + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      const display = document.getElementById('np-display');
      root.querySelectorAll('.numpad-key').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const k = btn.getAttribute('data-k');
          if (k === 'ESC') {
            closeModal();
            return;
          }
          if (k === 'CLR') {
            buf = '';
            fresh = false;
          } else if (k === 'BS') {
            buf = buf.slice(0, -1);
            fresh = false;
          } else if (k === 'NEG') {
            if (buf.startsWith('-')) buf = buf.slice(1);
            else buf = '-' + buf;
            fresh = false;
          } else if (k === 'DEF') {
            buf = String(opts.defaultValue !== undefined ? opts.defaultValue : opts.value);
            fresh = true;
          } else if (k === 'OK') {
            if (opts.allowText) {
              opts.onConfirm(buf || String(opts.value));
              closeModal();
              return;
            }
            let num = parseFloat(buf);
            if (isNaN(num)) num = parseFloat(opts.value) || 0;
            num = Math.max(min, Math.min(max, num));
            if (decimals === 0) num = Math.round(num);
            else num = Number(num.toFixed(decimals));
            opts.onConfirm(num);
            closeModal();
            return;
          } else {
            if (fresh) {
              buf = k === '.' ? '0.' : k;
              fresh = false;
            } else {
              if (k === '.' && buf.indexOf('.') >= 0) return;
              buf += k;
            }
          }
          display.textContent = buf || '0';
        });
      });

      document.getElementById('np-backdrop').addEventListener('click', function (ev) {
        if (ev.target.id === 'np-backdrop') closeModal();
      });
    }

    render();
  }

  function openChoiceModal(opts) {
    const root = getModalRoot();
    if (!root) return;
    const options = opts.options || [];
    root.innerHTML =
      '<div class="hmi-modal-backdrop" id="ch-backdrop">' +
        '<div class="hmi-modal" style="width:310px;">' +
          '<div class="hmi-modal-hdr"><span>' + escapeHtml(opts.title || tr('Select option')) + '</span></div>' +
          '<div class="hmi-modal-body" style="display:flex;flex-direction:column;gap:8px;">' +
            options.map(function (o) {
              const active = o.value === opts.value;
              return '<button class="hmi-btn ' + (active ? 'active' : '') + '" style="width:100%;justify-content:space-between;" data-val="' + escapeHtml(String(o.value)) + '">' +
                '<span>' + escapeHtml(o.label) + '</span>' +
                (active ? '<span class="hmi-led green"></span>' : '<span class="hmi-led off"></span>') +
              '</button>';
            }).join('') +
            '<button class="hmi-btn" style="margin-top:6px;width:100%;" id="ch-cancel">' + tr('Cancel') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    root.querySelectorAll('[data-val]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        opts.onConfirm(btn.getAttribute('data-val'));
        closeModal();
      });
    });
    document.getElementById('ch-cancel').addEventListener('click', closeModal);
    document.getElementById('ch-backdrop').addEventListener('click', function (ev) {
      if (ev.target.id === 'ch-backdrop') closeModal();
    });
  }

  function openRoleLoginModal(onChanged) {
    const currentRole = window.EasySpin.State.data.meta.userRole;
    openChoiceModal({
      title: tr('User Authorization (EasySpin Key)'),
      value: currentRole,
      options: [
        { value: 'TN', label: tr('TN — Operator (Máy 01)') },
        { value: 'Inbetriebnahme', label: tr('Inbetriebnahme — Commissioning (Full / Teaching)') }
      ],
      onConfirm: function (role) {
        window.EasySpin.State.data.meta.userRole = role;
        window.EasySpin.State.data.meta.userRolePinned = true;
        window.EasySpin.State.save();
        if (typeof onChanged === 'function') onChanged(role);
      }
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  window.EasySpin.Numpad = {
    open: openNumpad,
    openChoice: openChoiceModal,
    openLogin: openRoleLoginModal,
    close: closeModal
  };
})();
