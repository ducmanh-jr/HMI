(function () {
  window.EasySpin = window.EasySpin || {};

  // Exact EN -> VI dictionary (incremental: screen-by-screen starting from S1)
  const DICT_VI = {
    // ===== Shared Shell / Navigation =====
    'Machine': 'Máy',
    'Spinning': 'Kéo sợi',
    'Doffer': 'Đổ sợi',
    'Conveyor': 'Băng tải',
    'Statistics': 'Thống kê',
    'Alarms': 'Cảnh báo',
    'Overview': 'Tổng quan',
    'Article': 'Mặt hàng',
    'Settings': 'Cài đặt',
    'Operation': 'Vận hành',
    'Parameters': 'Thông số',
    'Service': 'Bảo trì',
    'Teaching': 'Dạy vị trí',
    'May 01': 'May 01',
    'TN': 'TN',
    'Inbetriebnahme': 'Inbetriebnahme',

    // ===== Numpad & Choice Modals =====
    'Enter value': 'Nhập giá trị',
    'Select option': 'Chọn giá trị',
    'Default': 'Mặc định',
    'Cancel': 'Hủy',
    'CLR': 'Xóa',
    'ESC': 'Thoát',
    'Min:': 'Tối thiểu:',
    'Max:': 'Tối đa:',
    'User Authorization (EasySpin Key)': 'Phân quyền người dùng (Khóa EasySpin)',
    'TN — Operator (Máy 01)': 'TN — Vận hành (Máy 01)',
    'Inbetriebnahme — Commissioning (Full / Teaching)': 'Vận hành thử — Kỹ thuật (Đủ quyền / Dạy vị trí)',
    'System Info / Reset': 'Thông tin hệ thống / Khôi phục',
    'Switch User Role (TN / Inbetriebnahme)': 'Đổi quyền người dùng (TN / Inbetriebnahme)',
    'Mở / Đóng Công cụ HMI & Đối chiếu ảnh': 'Mở / Đóng Công cụ HMI & Đối chiếu ảnh',
    'Khôi phục toàn bộ thông số gốc': 'Khôi phục toàn bộ thông số gốc',

    // ===== Common Options =====
    'On': 'Bật',
    'Off': 'Tắt',
    'Yes': 'Có',
    'No': 'Không',
    'Before': 'Trước',
    'After': 'Sau',
    'Same': 'Cùng lúc',
    'Message': 'Thông báo',
    'Stop': 'Dừng',

    // ===== S1: Initial Spinning =====
    'Initial Spinning': 'Khởi động kéo sợi',
    'Top reversing point': 'Điểm đảo chiều trên',
    'Spindle start pos.': 'VT khởi động cọc',
    'Spindle start<->RB reversal': 'KĐ cọc ↔ đảo chiều RB',
    'Spindle start <-> RB reversal': 'KĐ cọc ↔ đảo chiều RB',
    'RB speed-init. spinning up': 'Tốc độ RB-KĐ kéo lên',
    'Spindle lead time': 'TG cọc chạy trước',
    'Drafting system delay': 'Độ trễ bộ kéo dài',
    'RB speed-init. spinning down1': 'Tốc độ RB-KĐ kéo xuống 1',
    'Ring rail fast down': 'Cầu khuyên hạ nhanh',
    'RB speed-init. spinning down2': 'Tốc độ RB-KĐ kéo xuống 2',
    'Spinning start position': 'Vị trí bắt đầu kéo sợi',
    'Duration "Normal acceleration"': 'TG "Tăng tốc bình thường"',
    'Normal acceleration': 'Tăng tốc bình thường',
    'Time until "Normal accelerat."': 'TG đến "Tăng tốc thường"',
    'Time until Normal accel.': 'TG đến "Tăng tốc thường"',
    'Duration"Start-up acceleration"': 'TG "Tăng tốc khởi động"',
    'Start-up acceleration': 'Tăng tốc khởi động',
    // S1 Chart SVG
    'Ring rail position [mm]': 'Vị trí cầu khuyên [mm]',
    'Time [s]': 'Thời gian [s]',
    'Spind. speed [rpm]': 'Tốc độ cọc [rpm]',
    'Delivery': 'Cấp sợi',

    // ===== S2: Speed Curve =====
    'Speed Curve': 'Biểu đồ tốc độ',
    'Step': 'Bước',
    'Ring rail': 'Cầu khuyên',
    'Speed': 'Tốc độ',
    '% speed': '% tốc độ',
    'Details': 'Chi tiết',
    'Ø Speed=': 'Ø Tốc độ=',

    // ===== S3: Double Stroke Parameters =====
    'Double stroke parameters': 'Thông số hành trình kép',
    'Tube taper': 'Độ côn ống sợi',
    'RB lowering': 'Hạ RB',
    'Bottom RB stop': 'Dừng RB tại đáy',
    'Stroke height': 'Chiều cao hành trình',
    'Displacement': 'Độ dịch chuyển',
    'Winding length': 'Chiều dài quấn',
    'Ring rail speed up/down': 'Tốc độ cầu khuyên lên/xuống',
    'Stroke height [mm]': 'Chiều cao hành trình [mm]',
    'Length [m]': 'Chiều dài [m]',

    // ===== S4: Layer Control Parameters =====
    'Layer control parameters': 'Thông số điều khiển lớp',
    'Start of normal speed': 'Bắt đầu tốc độ thường',
    'End of normal speed': 'Kết thúc tốc độ thường',
    'Start of speed increase': 'Bắt đầu tăng tốc',
    'End of speed increase': 'Kết thúc tăng tốc',
    'Speed increase': 'Mức tăng tốc',
    'Switching points': 'Điểm chuyển',
    'Layer control Off': 'Tắt điều khiển lớp',
    'Layer control On': 'Bật điều khiển lớp',
    'Layer control status': 'Trạng thái điều khiển lớp',
    'Status': 'Trạng thái',

    // ===== S5: Cop base & OptiStart =====
    'Cop base': 'Đế ống sợi',
    'Remaining double strokes': 'Số hành trình kép còn lại',
    'Initial stroke': 'Hành trình ban đầu',
    'OptiStart': 'OptiStart',
    'Remaining time': 'Thời gian còn lại',
    'Duration': 'Thời lượng',
    'OptiStart Duration': 'Thời lượng OptiStart',
    'Initial spindle speed': 'Tốc độ cọc ban đầu',

    // ===== S6: Final Spinning =====
    'Final Spinning': 'Kết thúc kéo sợi',
    'Max. ring rail height': 'Chiều cao cầu khuyên max.',
    'Position "Cop full"': 'Vị trí "Đầy búp"',
    'Position Cop full': 'Vị trí "Đầy búp"',
    'No. of backwinding wraps': 'Số vòng quấn ngược',
    'Backwinding wraps': 'Vòng quấn ngược',
    'No. of underwinding wraps': 'Số vòng quấn chân',
    'Underwinding wraps': 'Vòng quấn chân',
    'Underwinding delivery': 'Cấp sợi quấn chân',
    'Duration "Normal delay"': 'TG "Trễ bình thường"',
    'Normal delay': 'Trễ bình thường',
    'No. of tip winding wraps': 'Số vòng quấn đầu búp',
    'Tip winding wraps': 'Vòng quấn đầu búp',
    'Tip winding': 'Quấn đầu búp',
    'Tip winding position': 'Vị trí quấn đầu búp',
    'RB speed-final spinning up': 'Tốc độ RB-KT kéo lên',
    'RB speed-final spinning max.': 'Tốc độ RB-KT kéo max.',
    'Yarn guide opening position': 'VT mở thanh dẫn sợi',
    'Yarn guide opening pos.': 'VT mở thanh dẫn sợi',
    'Underwinding position': 'Vị trí quấn chân',
    'Delivery [m/min]': 'Cấp sợi [m/min]',

    // ===== S7: Draft / Twist & Spindle Drive =====
    'Draft / twist': 'Kéo dài / độ săn',
    'Current draft': 'Kéo dài hiện tại',
    'Current twist': 'Độ săn hiện tại',
    'Offset draft': 'Bù kéo dài',
    'Offset twist': 'Bù độ săn',
    'Nominal draft': 'Kéo dài danh nghĩa',
    'Yarn meas./labor': 'Đo sợi / PTN',
    'Break draft': 'Kéo dài sơ bộ',
    'Upper gear teeth': 'Số răng bánh răng trên',
    'Lower gear teeth': 'Số răng bánh răng dưới',
    'Spindle drive': 'Truyền động cọc',
    'Run-out frequency': 'Tần số ngắt',
    'Start voltage': 'Điện áp khởi động',
    'Spindle brake': 'Phanh cọc',
    'Boot-up ramp duration': 'TG dốc khởi động',

    // ===== S8: OptiSuction =====
    'OptiSuction': 'OptiSuction',
    'Low-pressure 2': 'Áp suất thấp 2',
    'Low-pressure': 'Áp suất thấp',
    'FU frequency 2': 'Tần số FU 2',
    'FU frequency': 'Tần số FU',
    'Nom. low-pressure': 'Áp suất thấp DN',
    'Nominal frequency': 'Tần số danh nghĩa',
    'Wait until pressure is present': 'Chờ đủ áp suất',
    'Wait until pressure': 'Chờ đủ áp suất',
    'Delay time low-pressure error': 'TG trễ lỗi áp suất thấp',
    'Delay time error': 'TG trễ báo lỗi',

    // ===== S9: Traveling cleaner =====
    'Traveling cleaner': 'Quạt vệ sinh di động',
    'Traveling cleaner free': 'Quạt vệ sinh sẵn sàng',
    'Time trav. cleaner/spindle': 'TG quạt vệ sinh / cọc',
    'Upper sensor': 'Cảm biến trên',
    'Lower sensor': 'Cảm biến dưới',

    // ===== S10: Clamping spindle - ZUW =====
    'Clamping spindle - ZUW (ZeroUnderWinding)': 'Cọc kẹp - ZUW (ZeroUnderWinding)',
    'Initial speed': 'Tốc độ ban đầu',
    'ZUW Initial speed': 'Tốc độ ban đầu ZUW',
    'Number of double strokes at Initial speed': 'Số hành trình kép ở tốc độ đầu',
    'Double strokes at Initial speed': 'Hành trình kép ở tốc độ đầu',
    'Underwinding ramp duration-off': 'TG giảm tốc tắt quấn chân',
    'Opening speed': 'Tốc độ mở kẹp',

    // ===== Doffer Common Header & Status (D1–D7, C1–C2) =====
    'Standard BobbinTray': 'Standard BobbinTray',
    'State': 'Trạng thái',
    'Enab. doffing': 'CP đổ sợi',
    'Doff. counter': 'Bộ đếm đổ',
    'Doff. counter:': 'Bộ đếm đổ:',
    'Move belt': 'Chạy băng tải',
    'Remove cops and feed tubes': 'Lấy búp sợi và cấp ống',
    'Process interruption': 'Tạm ngắt chu trình',
    'Doffing monitoring': 'Giám sát đổ sợi',
    'Open Service Steps': 'Mở bảng bước bảo trì',
    'Open Parameters': 'Mở thông số',

    // ===== D2: Stops during doffing =====
    'Stops during doffing': 'Điểm dừng khi đổ sợi',
    'Free stop': 'Dừng tự do',
    'Swivel in': 'Xoay vào',
    'Bars up': 'Nâng thanh',
    'Grip tubes': 'Kẹp ống',
    'Lift cops': 'Nhấc búp sợi',
    'Drop cops': 'Thả búp sợi',
    'Lift empty': 'Nhấc thanh trống',
    'Swivel out': 'Xoay ra',

    // ===== D3: Timers & Voltage =====
    'Time after depressurizat.': 'TG sau khi xả khí',
    'Settling time after swiveling in the doffing bar': 'TG ổn định sau khi xoay vào thanh đổ sợi',
    'Frequency inverter start-up voltage': 'Điện áp khởi động biến tần',
    'Time until anc. equipment in stationary position': 'TG đến khi TB phụ ở vị trí đứng yên',

    // ===== D4 / D6 / D7: Service & Teaching =====
    'Open Step List': 'Mở danh sách bước',
    'No.': 'STT',
    'Phase': 'Giai đoạn',
    'Automatic step': 'Bước tự động',
    'Transfer tubes': 'Chuyển ống',
    'Move conveyor belt to the delivery pos': 'Đưa băng tải đến VT giao ống',
    'Doffing bars downwards to tubes': 'Hạ thanh đổ sợi xuống ống',
    'Pressurize grippers to take tubes': 'Cấp khí ngàm kẹp lấy ống',
    'Doffing bars upward with tubes': 'Nâng thanh đổ sợi mang ống',
    'Move conveyor belt to intermediate position': 'Đưa băng tải đến VT trung gian',
    'Doffing bars downwards with tubes': 'Hạ thanh đổ sợi mang ống',
    'Depressurize grippers to drop tubes': 'Xả khí ngàm kẹp thả ống',
    'Empty bars upward from tubes': 'Nâng thanh trống khỏi ống',
    'Move conveyor belt to doffing position': 'Đưa băng tải đến VT đổ sợi',
    'Doffing position': 'Vị trí đổ sợi',
    'Intermediate position': 'Vị trí trung gian',
    'Grippers pressurized': 'Ngàm kẹp đã cấp khí',
    'Grippers depressurized': 'Ngàm kẹp đã xả khí',
    'Doff. bars swiveled in': 'Thanh đổ sợi đã xoay vào',
    'Doff. bars swiveled out': 'Thanh đổ sợi đã xoay ra',
    'Additional conditions': 'Điều kiện bổ sung',
    'Previous page': 'Trang trước',
    'Next page': 'Trang sau',
    'Previous step': 'Bước trước',
    'Next step': 'Bước sau',
    'Save step': 'Lưu bước',
    'Save teaching': 'Lưu dạy vị trí',
    'Position': 'Vị trí',

    // ===== C1 & C2: Conveyor =====
    'Conveyor Parameters': 'Thông số băng tải',
    'Time until cop transfer error': 'TG đến khi lỗi chuyển búp sợi',
    'Cop transfer error time': 'TG lỗi chuyển búp sợi',
    'Tube settling time': 'TG ổn định ống',
    'Load/transfer time': 'TG nạp / chuyển ống',
    'Pause during tube loading': 'TG dừng khi nạp ống',
    'Pause during cop transfer': 'TG dừng khi chuyển búp',
    'Feed plate delay': 'Độ trễ đĩa cấp',
    'Cop trolley size': 'Cỡ xe gom búp',
    'Feed plate pause': 'TG dừng đĩa cấp',
    'Elevator pause': 'TG dừng thang nâng',
    'Feed tubes': 'Cấp ống',

    // ===== M1: Machine > Settings > System =====
    'System': 'Hệ thống',
    'Stoppage': 'Dừng máy',
    'User': 'Người dùng',
    'Configuration': 'Cấu hình',
    'Shift': 'Ca làm',
    'Machine counter': 'Bộ đếm máy',
    'History': 'Lịch sử',
    'Machine name': 'Tên máy',
    'Date and time': 'Ngày và giờ',
    'Max. doffing time': 'TG đổ sợi max.',
    'Screen saver': 'Bảo vệ màn hình',
    'Autom. shift': 'Tự động đổi ca',
    'Production monitoring': 'Giám sát sản xuất',
    'Units': 'Đơn vị',
    'Language': 'Ngôn ngữ',
    'Productivity': 'Năng suất',
    'Count': 'Chi số sợi',
    'Production weight': 'Khối lượng SX',
    'Length': 'Chiều dài',
    'Twist': 'Độ săn',
    'Clock info': 'Bật/tắt đồng hồ thực tế',

    // ===== Placeholder quick links =====
    'Speed Curve (S2)': 'Biểu đồ tốc độ (S2)',
    'Doffer Operation (D1)': 'Vận hành đổ sợi (D1)',
    'Conveyor Operation (C1)': 'Vận hành băng tải (C1)',
    'Settings > System (M1)': 'Cài đặt > Hệ thống (M1)',
    'Statistics (Thống kê)': 'Thống kê (Statistics)',
    'Alarms (Cảnh báo & Lịch sử lỗi)': 'Cảnh báo & Lịch sử lỗi',
    'Spindle / Traveler': 'Cọc / Khuyên',
    'Sub-tab 5': 'Tab phụ 5',
    'Chưa có nội dung gốc cho phân hệ Statistics trong bộ 21 ảnh.': 'Chưa có nội dung gốc cho phân hệ Thống kê trong bộ 21 ảnh.',
    'Chưa có nội dung gốc cho phân hệ Alarms trong bộ 21 ảnh.': 'Chưa có nội dung gốc cho phân hệ Cảnh báo trong bộ 21 ảnh.',
    'Chưa có nội dung gốc cho phân hệ Alarms.': 'Chưa có nội dung gốc cho phân hệ Cảnh báo.',
    'Chưa có nội dung gốc cho phân hệ Statistics.': 'Chưa có nội dung gốc cho phân hệ Thống kê.'
  };

  function getLang() {
    const meta = window.EasySpin.State && window.EasySpin.State.data && window.EasySpin.State.data.meta;
    if (meta && (meta.lang === 'en' || meta.lang === 'vi')) return meta.lang;
    return 'vi';
  }

  function setLang(lang, opts) {
    const norm = lang === 'en' ? 'en' : 'vi';
    const state = window.EasySpin.State;
    if (state && state.data && state.data.meta) {
      state.data.meta.lang = norm;
      if (state.data.M1) {
        state.data.M1.language = norm === 'vi' ? 'Tiếng Việt' : 'English';
      }
      if (!opts || opts.save !== false) state.save();
    }
    syncBodyClass(norm);
  }

  function syncBodyClass(lang) {
    const l = lang || getLang();
    document.body.classList.toggle('lang-vi', l === 'vi');
    document.body.classList.toggle('lang-en', l === 'en');
    document.documentElement.lang = l;
  }

  function t(enStr) {
    if (enStr === null || enStr === undefined) return '';
    const s = String(enStr);
    if (getLang() !== 'vi') return s;
    return Object.prototype.hasOwnProperty.call(DICT_VI, s) ? DICT_VI[s] : s;
  }

  function tOpt(val) {
    return t(val);
  }

  const MONTHS_EN = {
    Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06',
    Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12'
  };

  function to24h(h, m, s, ampm) {
    let hh = parseInt(h, 10);
    if (ampm === 'PM' && hh < 12) hh += 12;
    if (ampm === 'AM' && hh === 12) hh = 0;
    const pad = function (n) { return String(n).padStart(2, '0'); };
    return pad(hh) + ':' + m + (s !== undefined ? ':' + s : '');
  }

  function formatDate(dateStr) {
    if (getLang() !== 'vi' || !dateStr) return dateStr || '';
    const m = String(dateStr).match(/^([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{4})$/);
    if (!m || !MONTHS_EN[m[1]]) return dateStr;
    return String(m[2]).padStart(2, '0') + '/' + MONTHS_EN[m[1]] + '/' + m[3];
  }

  function formatTime(timeStr) {
    if (getLang() !== 'vi' || !timeStr) return timeStr || '';
    const m = String(timeStr).match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s+(AM|PM)$/);
    if (!m) return timeStr;
    return to24h(m[1], m[2], m[3], m[4]);
  }

  function formatLog(logStr) {
    if (getLang() !== 'vi' || !logStr) return logStr || '';
    let s = String(logStr);
    // e.g. "Dec 26, 2026 7:14:51 AM  Program start"
    s = s.replace(/^([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{4})\s+(\d{1,2}):(\d{2}):(\d{2})\s+(AM|PM)/, function (_, mon, d, y, h, mi, sec, ap) {
      const mm = MONTHS_EN[mon] || mon;
      return String(d).padStart(2, '0') + '/' + mm + '/' + y + ' ' + to24h(h, mi, sec, ap);
    });
    s = s.replace('Program start', 'Khởi động chương trình');
    s = s.replace('"On" button on the control panel was actuated', 'Đã nhấn nút "Bật" trên bảng điều khiển');
    s = s.replace('Current article is selected without settings', 'Mặt hàng hiện tại chưa có cài đặt');
    return s;
  }

  window.EasySpin.I18n = {
    DICT_VI: DICT_VI,
    getLang: getLang,
    setLang: setLang,
    syncBodyClass: syncBodyClass,
    t: t,
    tOpt: tOpt,
    formatDate: formatDate,
    formatTime: formatTime,
    formatLog: formatLog
  };
})();
