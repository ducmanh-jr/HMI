(function () {
  window.EasySpin = window.EasySpin || {};

  window.EasySpin.TOOLTIPS_VI = {
    // S1 Initial Spinning
    's1.topReversingPoint': 'Điểm đảo chiều trên của cầu khuyên trong giai đoạn khởi động (mm). Ảnh hưởng vùng quấn chân khởi đầu.',
    's1.spindleStartPos': 'Vị trí cầu khuyên (mm) mà tại đó cọc bắt đầu quay khi khởi động máy sau khi đổ sợi.',
    's1.spindleStartReversal': 'Quan hệ giữa thời điểm cọc bắt đầu quay và điểm đảo chiều cầu khuyên (Before = trước, After = sau).',
    's1.rbSpeedInitUp': 'Tốc độ nâng cầu khuyên (mm/s) khi khởi động lên ở chu kỳ đầu.',
    's1.spindleLeadTime': 'Thời gian cọc quay sớm trước khi hệ thống cấp sợi chạy (giây).',
    's1.draftingDelay': 'Độ trễ khởi động của bộ kéo dài so với cọc (giây), giúp giảm đứt sợi đầu ca/sau đổ sợi.',
    's1.rbSpeedInitDown1': 'Tốc độ hạ cầu khuyên đoạn 1 khi khởi động (mm/s).',
    's1.ringRailFastDown': 'Vị trí/ngưỡng tốc độ hạ nhanh cầu khuyên khi khởi động (mm).',
    's1.rbSpeedInitDown2': 'Tốc độ hạ cầu khuyên đoạn 2 khi tiến gần điểm bắt đầu quấn (mm/s).',
    's1.spinningStartPos': 'Vị trí bắt đầu kéo sợi (mm) trên lõi ống sau khi thay ống rỗng.',
    's1.normalAccelDuration': 'Thời gian gia tốc bình thường (s) để cọc đạt tốc độ kéo sợi cài đặt.',
    's1.timeUntilNormalAccel': 'Thời gian giữ trước khi chuyển sang giai đoạn gia tốc bình thường (s).',
    's1.startupAccelDuration': 'Thời gian gia tốc khởi động ban đầu (s).',

    // S2 Speed Curve
    's2.table': 'Bảng đường cong tốc độ cọc theo chiều cao cầu khuyên (Ring rail mm). Bấm vào ô để chỉnh qua bàn phím số ảo.',
    's2.chart': 'Đồ thị tốc độ cọc (rpm) ứng với mặt cắt búp sợi. Tốc độ trung bình Ø Speed được tính tự động theo các bước.',

    // S3 Double Stroke
    's3.tubeTaper': 'Độ côn của ống sợi (Tube taper), dùng để tính bù dịch chuyển khi quấn các lớp sợi.',
    's3.rbLowering': 'Độ hạ cầu khuyên (mm) sau mỗi chu kỳ/đoạn dịch chuyển.',
    's3.bottomRbStop': 'Bật/tắt chế độ dừng cầu khuyên ở điểm đáy (Bottom RB stop).',
    's3.strokeHeight': 'Chiều cao hành trình kép của cầu khuyên (mm). Giá trị lớn làm búp sợi có lớp quấn dài hơn.',
    's3.displacement': 'Độ dịch chuyển cầu khuyên (mm) sau mỗi hành trình kép để xây dần thân búp sợi.',
    's3.windingLength': 'Chiều dài sợi quấn trong một hành trình kép (m).',
    's3.speedUpDown': 'Tỷ lệ tốc độ đi lên / đi xuống của cầu khuyên (ví dụ 1 : 1.0 là đều nhau).',

    // S4 Layer Control
    's4.startNormal': 'Phần trăm hành trình bắt đầu giữ tốc độ bình thường (%).',
    's4.endNormal': 'Phần trăm hành trình kết thúc giữ tốc độ bình thường (%).',
    's4.startIncrease': 'Phần trăm hành trình bắt đầu tăng tốc theo lớp (%).',
    's4.endIncrease': 'Phần trăm hành trình kết thúc tăng tốc theo lớp (%).',
    's4.speedIncrease': 'Mức tăng tốc độ cọc trong vùng Layer control (%).',
    's4.switchOff': 'Vị trí cầu khuyên (mm) tự động tắt chế độ Layer control khi gần đầy ống.',
    's4.switchOn': 'Vị trí cầu khuyên (mm) bắt đầu bật chế độ Layer control khi qua đế búp.',
    's4.status': 'Trạng thái bật/tắt tính năng điều khiển tốc độ theo lớp (Layer control).',

    // S5 Cop base & OptiStart
    's5.copBaseInitialStroke': 'Phần trăm hành trình khởi tạo ban đầu để tạo đế búp sợi chắc chắn (%).',
    's5.copBaseOn': 'Bật/tắt chế độ xây đế ống sợi (Cop base).',
    's5.optiStartDuration': 'Tổng thời gian chạy mềm OptiStart (phút) dùng để chạy rà khuyên mới.',
    's5.optiStartInitSpeed': 'Tốc độ cọc khởi đầu của chương trình OptiStart (%).',
    's5.optiStartOn': 'Bật/tắt chương trình chạy rà khuyên tự động OptiStart.',

    // S6 Final Spinning
    's6.maxRingRailHeight': 'Chiều cao tối đa cho phép của cầu khuyên (mm).',
    's6.copFullPos': 'Vị trí cầu khuyên báo đầy búp sợi (Cop full, mm) để dừng và gọi giàn đổ sợi.',
    's6.backwindingWraps': 'Số vòng quấn ngược khi kết thúc búp sợi.',
    's6.underwindingWraps': 'Số vòng quấn chân dưới (underwinding) giữ đầu sợi trước khi đổ.',
    's6.underwindingDelivery': 'Tốc độ cấp sợi khi quấn chân (m/min).',
    's6.normalDelay': 'Thời gian trễ bình thường trong pha dừng máy đổ sợi (s).',
    's6.tipWindingWraps': 'Số vòng quấn đầu búp (Tip winding). Bị khóa khi nút trạng thái là Off.',
    's6.tipWindingOn': 'Bật/tắt chức năng quấn đầu búp sợi (Tip winding).',
    's6.tipWindingPos': 'Vị trí thực hiện quấn đầu búp (mm).',
    's6.rbSpeedFinalUp': 'Tốc độ cầu khuyên đi lên trong pha kết thúc kéo sợi (mm/s).',
    's6.rbSpeedFinalMax': 'Tốc độ tối đa cầu khuyên hạ xuống khi về vị trí quấn chân (mm/s).',
    's6.yarnGuideOpenPos': 'Vị trí mở thanh dẫn sợi (lappet/yarn guide) trước khi đổ sợi (mm).',
    's6.underwindingPos': 'Vị trí thấp nhất của cầu khuyên khi quấn chân dưới (mm, thường là giá trị âm).',

    // S7 Draft/Twist & Drive
    's7.offsetDraft': 'Độ bù tinh chỉnh tổng kéo dài (%).',
    's7.offsetTwist': 'Độ bù tinh chỉnh độ săn (%).',
    's7.nominalDraft': 'Tổng kéo dài danh nghĩa (Nominal draft).',
    's7.gearTable': 'Bảng tra tỷ số kéo dài sơ bộ (Break draft) theo cặp bánh răng 37 răng và 47 răng. Bấm để chọn.',
    's7.runOutFreq': 'Tần số ngắt/dừng biến tần cọc (Hz).',
    's7.spindleBrake': 'Bật/tắt phanh điện cọc (Spindle brake).',
    's7.startVoltage': 'Điện áp khởi động biến tần cọc (V).',
    's7.bootUpRamp': 'Thời gian dốc khởi động biến tần cọc (s).',

    // S8 OptiSuction
    's8.nomLowPress': 'Ngưỡng áp suất âm hút mối đứt danh nghĩa (%). Hệ thống tự điều chỉnh tần số quạt.',
    's8.nomFreq': 'Tần số quạt hút danh nghĩa (Hz).',
    's8.waitUntilPress': 'Chờ đạt đủ áp suất âm rồi mới cho phép chạy máy.',
    's8.delayLowPressError': 'Thời gian trễ (s) trước khi báo lỗi áp suất hút thấp.',

    // S9 Traveling Cleaner
    's9.timePerSpindle': 'Thời gian rô-bốt quạt vệ sinh đi qua mỗi cọc/khoang (s).',
    's9.sensors': 'Giá trị vị trí/cảm biến hành trình rô-bốt vệ sinh (125 mm / 89 mm / 12 mm).',

    // S10 Clamping Spindle ZUW
    's10.initialSpeed': 'Tốc độ cọc khởi động ban đầu cho cụm cọc kẹp không quấn chân ZUW (rpm).',
    's10.doubleStrokesAtInit': 'Số hành trình kép thực hiện ở tốc độ khởi đầu.',
    's10.rampDurationOff': 'Thời gian giảm tốc tắt quá trình kẹp (s).',
    's10.openingSpeed': 'Tốc độ cọc để mở ngàm kẹp giải phóng đầu sợi (rpm).',

    // Doffer D1-D7
    'd.processInterruption': 'Ngắt tạm thời chu trình tự động (Process interruption) để kiểm tra an toàn.',
    'd.doffingMonitoring': 'Bật/tắt giám sát cảm biến đổ sợi tự động (Doffing monitoring).',
    'd.freeStop': 'Chọn bước dừng tự do trong chu trình đổ sợi (0 = không dừng).',
    'd.timeAfterDepress': 'Thời gian chờ sau khi xả áp khí màng hơi kẹp ống (s).',
    'd.settlingTime': 'Thời gian ổn định sau khi xoay thanh đổ sợi vào vị trí (s).',
    'd.inverterStartVoltage': 'Điện áp khởi động biến tần nâng hạ giàn đổ sợi (V).',
    'd.ancStationaryTime': 'Thời gian chờ trước khi đưa thiết bị phụ trợ về vị trí đỗ (s).',
    'd.stepList': 'Danh sách bước tự động trang 4/4 (bước 29–38). Bấm vào từng dòng để xem trạng thái cảm biến Details.',
    'd.teaching': 'Màn hình dạy vị trí (Teaching) dành cho quyền kỹ thuật Inbetriebnahme. Tích chọn các mốc chiều cao cần lưu.',

    // Conveyor C1-C2
    'c.copTransferErrorTime': 'Thời gian tối đa (s) chờ chuyển búp trước khi báo lỗi băng tải.',
    'c.tubeSettlingTime': 'Thời gian ổn định ống rỗng trên chốt băng tải (s).',
    'c.loadTransferTime': 'Thời gian nạp/chuyển ống giữa băng tải và giàn đổ sợi (s).',
    'c.pauseTubeLoading': 'Thời gian dừng chờ trong bước nạp ống rỗng (s).',
    'c.pauseCopTransfer': 'Thời gian dừng chờ trong bước chuyển búp đầy (s).',
    'c.feedPlateDelay': 'Độ trễ đĩa cấp ống (s).',
    'c.copTrolleySize': 'Cài đặt số lượng/dung lượng xe chứa búp sợi (0 = không giới hạn).',
    'c.feedPlatePause': 'Thời gian tạm dừng đĩa cấp ống (s).',
    'c.elevatorPause': 'Thời gian tạm dừng thang nâng ống (s).',
    'c.feedTubes': 'Bật/tắt chế độ tự động cấp ống rỗng (Feed tubes).',

    // Machine M1
    'm1.machineName': 'Tên/số hiệu máy hiển thị trên thanh trạng thái.',
    'm1.maxDoffingTime': 'Thời gian đổ sợi tối đa cho phép (phút).',
    'm1.automShift': 'Tự động đổi ca làm việc theo lịch giờ.',
    'm1.prodMonitoring': 'Chế độ giám sát sản lượng (Message = hiện thông báo).'
  };
})();
