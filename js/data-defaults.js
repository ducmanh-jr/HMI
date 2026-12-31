(function () {
  window.EasySpin = window.EasySpin || {};

  window.EasySpin.DEFAULTS = {
    meta: {
      lang: 'vi', // 'vi' (default) | 'en'
      profileMode: 'unified', // 'unified' | 'may01' | 'may15'
      userRole: 'Inbetriebnahme', // 'TN' | 'Inbetriebnahme'
      userRolePinned: false, // false => unified auto-matches TN on May 01 & Inbetriebnahme on May 15
      liveClock: false,
      snapshotClockMay01: { time: '7:54:56 AM', date: 'Dec 30, 2026', runTime: '9:08', meters: 6829312, machine: 'May 01', shift: 'C', logLine1: '', logLine2: 'Dec 26, 2026 7:14:51 AM  Program start' },
      snapshotClockMay15: { time: '2:25:14 PM', date: 'Dec 30, 2026', runTime: '15:43', meters: 952823, machine: '15', shift: 'C', logLine1: '"On" button on the control panel was actuated', logLine2: 'Dec 10, 2026 5:12:06 PM  Program start' }
    },

    // S1 - Initial Spinning (May 01)
    S1: {
      topReversingPoint: 70,
      spindleStartPos: 45,
      spindleStartReversal: 'Before',
      rbSpeedInitUp: 45,
      spindleLeadTime: 0.0,
      draftingDelay: 0.2,
      rbSpeedInitDown1: 30,
      ringRailFastDown: 30,
      rbSpeedInitDown2: 30,
      spinningStartPos: 10,
      normalAccelDuration: 15.0,
      timeUntilNormalAccel: 4.0,
      startupAccelDuration: 12.0
    },

    // S2 - Speed Curve (May 01)
    S2: {
      steps: [
        { step: 1, ringRail: 10, speed: 13505, pct: 73 },
        { step: 2, ringRail: 25, speed: 13505, pct: 73 },
        { step: 3, ringRail: 35, speed: 17575, pct: 95 },
        { step: 4, ringRail: 50, speed: 18500, pct: 100 },
        { step: 5, ringRail: 130, speed: 18500, pct: 100 },
        { step: 10, ringRail: 143, speed: 17205, pct: 93 }
      ],
      selectedRow: 0,
      baseMaxSpeed: 18500
    },

    // S3 - Double Stroke (May 01)
    S3: {
      tubeTaper: '1 : 99',
      rbLowering: 5,
      bottomRbStop: 'On',
      strokeHeight: 48,
      displacement: 0.370,
      windingLength: 8.0,
      speedUpDown: '1 : 1.0'
    },

    // S4 - Layer Control (May 01)
    S4: {
      startNormal: 70,
      endNormal: 80,
      startIncrease: 80,
      endIncrease: 70,
      speedIncrease: 1,
      switchOff: 125,
      switchOn: 80,
      status: 'Off',
      avgDelta: 0.7
    },

    // S5 - Cop base & OptiStart (May 01)
    S5: {
      copBaseRemaining: 0,
      copBaseInitialStroke: 55,
      copBaseOn: 'On',
      optiStartRemaining: 0,
      optiStartDuration: 150,
      optiStartInitSpeed: 80,
      optiStartOn: 'Off'
    },

    // S6 - Final Spinning (May 01)
    S6: {
      maxRingRailHeight: 196,
      copFullPos: 143,
      backwindingWraps: 2.0,
      underwindingWraps: 1.5,
      underwindingDelivery: 5.5,
      normalDelay: 15.0,
      tipWindingWraps: 3.5,
      tipWindingOn: 'Off',
      tipWindingPos: 6,
      rbSpeedFinalUp: 15,
      rbSpeedFinalMax: 55,
      yarnGuideOpenPos: 0,
      underwindingPos: -8,
      underwindingRpm: 5810
    },

    // S7 - Draft / Twist & Spindle Drive (May 01)
    S7: {
      currentDraft: 46.03,
      currentTwist: 1019.5,
      offsetDraft: -1.50,
      offsetTwist: 2.00,
      nominalDraft: 46.05,
      yarnUnit: 'NeB',
      breakDraft: 1.204,
      gearTop: 47,
      gearBottom: 47,
      gearTable37: [
        [35, 1.14], [36, 1.17], [37, 1.20], [38, 1.24], [39, 1.27], [40, 1.30]
      ],
      gearTable47: [
        [44, 1.13], [45, 1.15], [46, 1.18], [47, 1.20], [48, 1.23], [49, 1.25], [50, 1.28], [51, 1.31], [52, 1.33]
      ],
      runOutFreq: 0.5,
      spindleBrake: 'Yes',
      startVoltage: 5.0,
      bootUpRamp: 6.0
    },

    // S8 - OptiSuction (May 01)
    S8: {
      lowPress2: 41.34,
      lowPress1: 68.27,
      fuFreq2: 110.39,
      fuFreq1: 110.43,
      nomLowPress: 68.47,
      nomFreq: 130.00,
      waitUntilPress: 'Off',
      delayLowPressError: 300,
      optiSuctionOn: 'On'
    },

    // S9 - Traveling cleaner (May 01)
    S9: {
      timePerSpindle: 5.0,
      distUpper: 125,
      distMid: 89,
      distLower: 12,
      cleanerFree: true,
      autoRunMode: true
    },

    // S10 - Clamping spindle - ZUW (May 01)
    S10: {
      initialSpeed: 5800,
      doubleStrokesAtInit: 1,
      rampDurationOff: 5.0,
      openingSpeed: 6000
    },

    // D1–D7 Doffer (Machine 15)
    doffer: {
      title: 'Standard BobbinTray',
      state: 'On',
      enabDoffing: 'No',
      step: 30,
      doffCounter: 8405,
      processInterruption: false,
      doffingMonitoring: true,
      // D2 Stops during doffing
      freeStop: 0,
      activeStopMarks: [1, 2, 7, 13, 14, 18, 26, 28],
      selectedStopBtn: null,
      // D3 Timers
      timeAfterDepress: 5.0,
      settlingTime: 0.3,
      inverterStartVoltage: 28.0,
      ancStationaryTime: 1800,
      // D4 Manual 1
      armPosition: 'up', // 'up' | 'mid' | 'down'
      armSwivel: 'out', // 'in' | 'out'
      heightPct: 22,
      gripperPress1: false,
      gripperPress2: false,
      lampOn: false,
      railMode: 'park', // 'top' | 'wrench' | 'park' | 'home'
      // D5 Manual 2
      manual2: [false, false, false, false],
      // D6 Step list page 4/4 (steps 29-38)
      selectedStepNo: 30,
      stepPage: 4,
      steps29to38: [
        { no: 29, phase: 'Move belt', step: 'Move conveyor belt to the delivery pos', leds: [true, false, false, true, false, true], sensors: [true, false, false, true, false, true, true] },
        { no: 30, phase: 'Move belt', step: 'Remove cops and feed tubes', leds: [false, false, false, true, true, false], sensors: [true, true, true, true, true, true, true] },
        { no: 31, phase: 'Transfer tubes', step: 'Doffing bars downwards to tubes', leds: [true, true, false, true, true, false], sensors: [true, true, false, true, true, false, true] },
        { no: 32, phase: 'Transfer tubes', step: 'Pressurize grippers to take tubes', leds: [true, true, true, false, true, false], sensors: [true, true, true, false, true, false, true] },
        { no: 33, phase: 'Transfer tubes', step: 'Doffing bars upward with tubes', leds: [false, true, true, false, true, false], sensors: [false, true, true, false, true, false, true] },
        { no: 34, phase: 'Transfer tubes', step: 'Move conveyor belt to intermediate position', leds: [false, true, true, false, false, true], sensors: [false, true, true, false, false, true, true] },
        { no: 35, phase: 'Transfer tubes', step: 'Doffing bars downwards with tubes', leds: [true, true, true, false, false, true], sensors: [true, true, true, false, false, true, true] },
        { no: 36, phase: 'Transfer tubes', step: 'Depressurize grippers to drop tubes', leds: [true, true, false, true, false, true], sensors: [true, true, false, true, false, true, true] },
        { no: 37, phase: 'Transfer tubes', step: 'Empty bars upward from tubes', leds: [false, true, false, true, false, true], sensors: [false, true, false, true, false, true, true] },
        { no: 38, phase: 'Transfer tubes', step: 'Move conveyor belt to doffing position', leds: [true, false, false, true, false, true], sensors: [true, false, false, true, false, true, true] }
      ],
      sensorLabels: [
        'Doffing position',
        'Intermediate position',
        'Grippers pressurized',
        'Grippers depressurized',
        'Doff. bars swiveled in',
        'Doff. bars swiveled out',
        'Additional conditions'
      ],
      // D7 Teaching (8 items)
      teachingChecked: [true, true, true, true, true, true, true, true],
      teachingSelectedIdx: 5
    },

    // C1–C2 Conveyor (Machine 15)
    conveyor: {
      beltCount: 434,
      copTrolleyCount: 0,
      copTransferErrorTime: 300.0,
      tubeSettlingTime: 0.6,
      loadTransferTime: 2.0,
      pauseTubeLoading: 2.0,
      pauseCopTransfer: 5.0,
      feedPlateDelay: 0.6,
      copTrolleySize: 0,
      feedPlatePause: 0.6,
      elevatorPause: 0.6,
      feedTubes: 'On'
    },

    // M1 Machine Settings > System (Machine 15)
    M1: {
      machineName: '15',
      maxDoffingTime: 5,
      automShift: 'Yes',
      screenSaver: 'On',
      prodMonitoring: 'Message',
      language: 'English',
      units: {
        delivery: 'm/min',
        twist: 'T/m',
        count: 'NeB',
        length: 'm',
        productivity: 'g/Sph',
        weight: 'kg',
        lowPressure: 'mbar'
      },
      activeSideItem: 'System'
    }
  };

  // Exact metadata for all 20 reconstructed screens + placeholders
  window.EasySpin.SCREENS_META = {
    S1: {
      id: 'S1', code: 'S1', title: 'Initial Spinning', vnTitle: 'Khởi động kéo sợi',
      mainTab: 'spinning', subTab: 'parameters', rightIdx: 1, bottomIdx: null,
      refImage: 'assets/refs/S1.jpg', machineContext: 'may01',
      logTime: '7:54:20 AM', logDate: 'Dec 30, 2026', meters: 6829294, runTime: '9:08'
    },
    S2: {
      id: 'S2', code: 'S2', title: 'Speed Curve', vnTitle: 'Biểu đồ tốc độ cọc',
      mainTab: 'spinning', subTab: 'parameters', rightIdx: 2, bottomIdx: 0,
      refImage: 'assets/refs/S2.jpg', machineContext: 'may01',
      logTime: '7:54:56 AM', logDate: 'Dec 30, 2026', meters: 6829312, runTime: '9:08'
    },
    S3: {
      id: 'S3', code: 'S3', title: 'Double Stroke Parameters', vnTitle: 'Hành trình kép tạo dáng ống',
      mainTab: 'spinning', subTab: 'parameters', rightIdx: 2, bottomIdx: 1,
      refImage: 'assets/refs/S3.jpg', machineContext: 'may01',
      logTime: '7:55:03 AM', logDate: 'Dec 30, 2026', meters: 6829312, runTime: '9:09'
    },
    S4: {
      id: 'S4', code: 'S4', title: 'Layer Control Parameters', vnTitle: 'Điều khiển tốc độ theo lớp',
      mainTab: 'spinning', subTab: 'parameters', rightIdx: 2, bottomIdx: 2,
      refImage: 'assets/refs/S4.jpg', machineContext: 'may01',
      logTime: '7:55:09 AM', logDate: 'Dec 30, 2026', meters: 6829312, runTime: '9:09'
    },
    S5: {
      id: 'S5', code: 'S5', title: 'Cop base & OptiStart', vnTitle: 'Tạo đế ống sợi & Khởi động mềm',
      mainTab: 'spinning', subTab: 'parameters', rightIdx: 2, bottomIdx: 3,
      refImage: 'assets/refs/S5.jpg', machineContext: 'may01',
      logTime: '7:55:19 AM', logDate: 'Dec 30, 2026', meters: 6829312, runTime: '9:09'
    },
    S6: {
      id: 'S6', code: 'S6', title: 'Final Spinning', vnTitle: 'Kết thúc kéo sợi & Đầy ống',
      mainTab: 'spinning', subTab: 'parameters', rightIdx: 3, bottomIdx: null,
      refImage: 'assets/refs/S6.jpg', machineContext: 'may01',
      logTime: '7:55:28 AM', logDate: 'Dec 30, 2026', meters: 6829312, runTime: '9:08'
    },
    S7: {
      id: 'S7', code: 'S7', title: 'Draft / Twist & Spindle Drive', vnTitle: 'Bộ kéo dài, độ săn & Biến tần cọc',
      mainTab: 'spinning', subTab: 'parameters', rightIdx: 4, bottomIdx: null,
      refImage: 'assets/refs/S7.jpg', machineContext: 'may01',
      logTime: '7:55:34 AM', logDate: 'Dec 30, 2026', meters: 6829312, runTime: '9:08'
    },
    S8: {
      id: 'S8', code: 'S8', title: 'OptiSuction', vnTitle: 'Hệ thống hút mối đứt OptiSuction',
      mainTab: 'spinning', subTab: 'parameters', rightIdx: 5, bottomIdx: 0,
      refImage: 'assets/refs/S8.jpg', machineContext: 'may01',
      logTime: '7:55:40 AM', logDate: 'Dec 30, 2026', meters: 6829312, runTime: '9:08'
    },
    S9: {
      id: 'S9', code: 'S9', title: 'Traveling Cleaner', vnTitle: 'Rô-bốt quạt vệ sinh di động',
      mainTab: 'spinning', subTab: 'parameters', rightIdx: 5, bottomIdx: 1,
      refImage: 'assets/refs/S9.jpg', machineContext: 'may01',
      logTime: '7:55:45 AM', logDate: 'Dec 30, 2026', meters: 6829330, runTime: '9:08'
    },
    S10: {
      id: 'S10', code: 'S10', title: 'Clamping Spindle - ZUW', vnTitle: 'Cọc kẹp sợi không quấn chân (ZUW)',
      mainTab: 'spinning', subTab: 'parameters', rightIdx: 5, bottomIdx: 2,
      refImage: 'assets/refs/S10.jpg', machineContext: 'may01',
      logTime: '7:55:50 AM', logDate: 'Dec 30, 2026', meters: 6829330, runTime: '9:08'
    },
    D1: {
      id: 'D1', code: 'D1', title: 'Doffer - Operation', vnTitle: 'Vận hành giàn đổ sợi tự động',
      mainTab: 'doffer', subTab: 'operation', rightIdx: null, bottomIdx: null,
      refImage: 'assets/refs/D1.jpg', machineContext: 'may15',
      logTime: '2:25:14 PM', logDate: 'Dec 30, 2026', meters: 952823, runTime: '15:43',
      log1: ''
    },
    D2: {
      id: 'D2', code: 'D2', title: 'Doffer - Stops during doffing', vnTitle: 'Các điểm dừng trong chu trình đổ sợi',
      mainTab: 'doffer', subTab: 'parameters', rightIdx: 0, bottomIdx: null,
      refImage: 'assets/refs/D2.jpg', machineContext: 'may15',
      logTime: '2:21:30 PM', logDate: 'Dec 30, 2026', meters: 952769, runTime: '15:42'
    },
    D3: {
      id: 'D3', code: 'D3', title: 'Doffer - Timers & Voltage', vnTitle: 'Thông số thời gian & điện áp giàn đổ sợi',
      mainTab: 'doffer', subTab: 'parameters', rightIdx: 1, bottomIdx: null,
      refImage: 'assets/refs/D3.jpg', machineContext: 'may15',
      logTime: '2:25:33 PM', logDate: 'Dec 30, 2026', meters: 952841, runTime: '15:42'
    },
    D4: {
      id: 'D4', code: 'D4', title: 'Doffer - Service Manual 1', vnTitle: 'Điều khiển tay nâng/hạ & xoay giàn đổ sợi',
      mainTab: 'doffer', subTab: 'service', rightIdx: 0, bottomIdx: null,
      refImage: 'assets/refs/D4.jpg', machineContext: 'may15',
      logTime: '2:21:14 PM', logDate: 'Dec 30, 2026', meters: 952751, runTime: '15:43'
    },
    D5: {
      id: 'D5', code: 'D5', title: 'Doffer - Service Manual 2', vnTitle: 'Điều khiển tay kẹp/thả ống băng tải',
      mainTab: 'doffer', subTab: 'service', rightIdx: 1, bottomIdx: null,
      refImage: 'assets/refs/D5.jpg', machineContext: 'may15',
      logTime: '2:21:11 PM', logDate: 'Dec 30, 2026', meters: 952751, runTime: '15:43'
    },
    D6: {
      id: 'D6', code: 'D6', title: 'Doffer - Step List (29–38)', vnTitle: 'Bảng trình tự bước đổ sợi (trang 4/4)',
      mainTab: 'doffer', subTab: 'service', rightIdx: 2, bottomIdx: null,
      refImage: 'assets/refs/D6.jpg', machineContext: 'may15',
      logTime: '2:21:19 PM', logDate: 'Dec 30, 2026', meters: 952769, runTime: '15:43'
    },
    D7: {
      id: 'D7', code: 'D7', title: 'Doffer - Teaching', vnTitle: 'Dạy vị trí (Teaching) giàn đổ sợi',
      mainTab: 'doffer', subTab: 'teaching', rightIdx: null, bottomIdx: null,
      refImage: 'assets/refs/D7.jpg', machineContext: 'may15',
      logTime: '2:21:23 PM', logDate: 'Dec 30, 2026', meters: 952769, runTime: '15:42'
    },
    C1: {
      id: 'C1', code: 'C1', title: 'Conveyor - Operation', vnTitle: 'Vận hành băng tải ống BobbinTray',
      mainTab: 'conveyor', subTab: 'operation', rightIdx: null, bottomIdx: null,
      refImage: 'assets/refs/C1.jpg', machineContext: 'may15',
      logTime: '2:25:48 PM', logDate: 'Dec 30, 2026', meters: 952841, runTime: '15:42'
    },
    C2: {
      id: 'C2', code: 'C2', title: 'Conveyor - Parameters', vnTitle: 'Thông số thời gian băng tải & cấp ống',
      mainTab: 'conveyor', subTab: 'parameters', rightIdx: null, bottomIdx: null,
      refImage: 'assets/refs/C2.jpg', machineContext: 'may15',
      logTime: '2:20:38 PM', logDate: 'Dec 30, 2026', meters: 952751, runTime: '15:42',
      log1: ''
    },
    M1: {
      id: 'M1', code: 'M1', title: 'Machine - Settings > System', vnTitle: 'Cài đặt hệ thống & Đơn vị đo',
      mainTab: 'machine', subTab: 'settings', rightIdx: 0, bottomIdx: null,
      refImage: 'assets/refs/M1.jpg', machineContext: 'may15',
      logTime: '2:21:52 PM', logDate: 'Dec 30, 2026', meters: 952769, runTime: '15:42'
    }
  };

  window.EasySpin.SCREEN_ORDER = [
    'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10',
    'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7',
    'C1', 'C2', 'M1'
  ];

  window.EasySpin.MAIN_TABS = [
    { id: 'machine', label: 'Machine', subTabs: ['overview', 'article', 'settings', 'service'] },
    { id: 'spinning', label: 'Spinning', subTabs: ['operation', 'parameters', 'service'] },
    { id: 'doffer', label: 'Doffer', subTabs: ['operation', 'parameters', 'service', 'teaching'] },
    { id: 'conveyor', label: 'Conveyor', subTabs: ['operation', 'parameters', 'service'] },
    { id: 'statistics', label: 'Statistics', subTabs: [] },
    { id: 'alarms', label: 'Alarms', subTabs: [] }
  ];

  window.EasySpin.SUBTAB_LABELS = {
    overview: 'Overview',
    article: 'Article',
    settings: 'Settings',
    operation: 'Operation',
    parameters: 'Parameters',
    service: 'Service',
    teaching: 'Teaching'
  };
})();
