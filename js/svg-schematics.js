(function () {
  window.EasySpin = window.EasySpin || {};

  // ===== TOP NAV 6 ICONS =====
  const NAV_ICONS = {
    machine: '<svg viewBox="0 0 70 44"><rect x="6" y="15" width="58" height="15" fill="#BAC6DC" stroke="#2D456E" stroke-width="1.5"/><rect x="10" y="18" width="43" height="9" fill="#FFFFFF" stroke="#4D6692" stroke-width="1"/><line x1="14" y1="22.5" x2="49" y2="22.5" stroke="#2C5FA8" stroke-width="1.4" stroke-dasharray="3,2"/><rect x="55" y="17" width="6" height="11" fill="#7D96BE" stroke="#3B527A" stroke-width="0.8"/><rect x="12" y="12" width="12" height="3" fill="#8A9EC0"/></svg>',
    spinning: '<svg viewBox="0 0 70 44"><path d="M31 4 L39 4 L37 17 L43 23 L43 34 L27 34 L27 23 L33 17 Z" fill="#9BB5E0" stroke="#264373" stroke-width="1.5"/><line x1="35" y1="2" x2="35" y2="39" stroke="#264373" stroke-width="1.5"/><path d="M21 32 Q35 42 49 32" fill="none" stroke="#1E74C7" stroke-width="1.8"/><polygon points="46,30 52,32 47,36" fill="#1E74C7"/></svg>',
    doffer: '<svg viewBox="0 0 70 44"><path d="M28 6 L41 6 L41 14 L38 14 L36 37 L30 37 L30 14 L28 14 Z" fill="#9BB5E0" stroke="#264373" stroke-width="1.5"/><path d="M27 37 Q24 22 33 10" fill="none" stroke="#264373" stroke-width="1.6"/></svg>',
    conveyor: '<svg viewBox="0 0 70 44"><rect x="17" y="7" width="13" height="30" rx="2" fill="#DCE4F3" stroke="#264373" stroke-width="1.6"/><line x1="23.5" y1="11" x2="23.5" y2="33" stroke="#264373" stroke-width="1.5"/><line x1="32" y1="22" x2="53" y2="22" stroke="#264373" stroke-width="2.2"/><polygon points="49,16.5 58,22 49,27.5" fill="#264373"/></svg>',
    statistics: '<svg viewBox="0 0 70 44"><rect x="12" y="8" width="46" height="28" fill="#FFFFFF" stroke="#264373" stroke-width="1.5"/><rect x="17" y="20" width="5" height="12" fill="#3D5988"/><rect x="24" y="13" width="5" height="19" fill="#3D5988"/><rect x="31" y="22" width="5" height="10" fill="#3D5988"/><polyline points="16,32 29,23 39,27 54,13" fill="none" stroke="#2D4A78" stroke-width="2"/></svg>',
    alarms: '<svg viewBox="0 0 70 44"><path d="M23 11 L10 34 L36 34 Z" fill="#DCE4F3" stroke="#264373" stroke-width="1.8" stroke-linejoin="round"/><text x="23" y="31" font-size="18" font-weight="800" fill="#1C345E" text-anchor="middle">!</text><circle cx="44" cy="23" r="9" fill="#DCE4F3" stroke="#264373" stroke-width="1.8"/><line x1="50" y1="29" x2="58" y2="37" stroke="#264373" stroke-width="2.6" stroke-linecap="round"/></svg>'
  };

  // ===== RIGHT BAR ICONS (SPINNING — 1:1 to s6_rb_icon_1..6.png) =====
  const SPIN_RIGHT_ICONS = [
    // 0: Spindle/Cop with 3D brown arrow wrapping RIGHT->LEFT across front + lime-green eyeglasses
    '<svg viewBox="0 0 100 54" width="96" height="52">' +
      // Back half of 3D brown arrow going behind right side of cop
      '<path d="M34 22 C44 21 44 28 36 29" fill="none" stroke="#3F1E1A" stroke-width="3.2" stroke-linecap="round"/>' +
      // Slim vertical light-gray cop/bobbin
      '<path d="M29.5 6 H32.5 V15 L36 22 V39 L33 45 H29 L26 39 V22 L29.5 15 Z" fill="#E3E6EE" stroke="#3C4454" stroke-width="1.25" stroke-linejoin="round"/>' +
      '<line x1="31" y1="7" x2="31" y2="15" stroke="#9AA3B6" stroke-width="0.8"/>' +
      // Front half of 3D brown arrow sweeping LEFT across front of cop
      '<path d="M40 26.5 C38 28.5 32 29.5 26 28.8" fill="none" stroke="#4D241E" stroke-width="3.4" stroke-linecap="round"/>' +
      '<polygon points="27,23.5 19.5,28.5 27,33" fill="#3F1E1A"/>' +
      // Lime-green eyeglasses with two angled temple arms
      '<path d="M47 36 L51.5 32.5 L61 32.5" fill="none" stroke="#2D3542" stroke-width="1.3" stroke-linecap="round"/>' +
      '<path d="M67 36 L74 33" fill="none" stroke="#2D3542" stroke-width="1.3" stroke-linecap="round"/>' +
      '<path d="M55.6 39.5 Q57 37.5 58.4 39.5" fill="none" stroke="#2D3A24" stroke-width="1.4"/>' +
      '<circle cx="51" cy="40" r="4.8" fill="#8AE828" stroke="#2D3A24" stroke-width="1.25"/>' +
      '<circle cx="63" cy="40" r="4.8" fill="#8AE828" stroke="#2D3A24" stroke-width="1.25"/>' +
    '</svg>',
    // 1: Initial Spinning (thick lime-green ribbon ONLY on flat left + first tall peak + drop to first valley)
    '<svg viewBox="0 0 100 54" width="96" height="52">' +
      '<polyline points="10,42 21,42 28,21 33,38" fill="none" stroke="#45821C" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<polyline points="10,42 21,42 28,21 33,38" fill="none" stroke="#96EE36" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<polyline points="33,38 37,31 39,35 43,28 45,32 49,25 51,29 55,22 57,26 61,19 63,23 67,16 69,20 73,13 81,42 91,42" fill="none" stroke="#4A2E2C" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>' +
    '</svg>',
    // 2: Winding (shifted left to clear flyout arrow; thick lime-green ribbon hugging middle 7 sawtooth peaks)
    '<svg viewBox="0 0 100 54" width="96" height="52">' +
      '<polyline points="8,42 18,42 24,21 29,38" fill="none" stroke="#4A2E2C" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<polyline points="29,38 33,31 35,35 39,28 41,32 45,25 47,29 51,22 53,26 57,19 59,23 63,16 65,20 69,13" fill="none" stroke="#45821C" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<polyline points="29,38 33,31 35,35 39,28 41,32 45,25 47,29 51,22 53,26 57,19 59,23 63,16 65,20 69,13" fill="none" stroke="#96EE36" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<polyline points="69,13 76,42 84,42" fill="none" stroke="#4A2E2C" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>' +
    '</svg>',
    // 3: Final Spinning (thick lime-green ribbon ONLY on final steep drop + flat right tail)
    '<svg viewBox="0 0 100 54" width="96" height="52">' +
      '<polyline points="10,42 21,42 28,21 33,38 37,31 39,35 43,28 45,32 49,25 51,29 55,22 57,26 61,19 63,23 67,16 69,20 73,13" fill="none" stroke="#4A2E2C" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<polyline points="73,13 81,42 91,42" fill="none" stroke="#45821C" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<polyline points="73,13 81,42 91,42" fill="none" stroke="#96EE36" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>' +
    '</svg>',
    // 4: Spindle Drive — 3-Phase Electric Motor (side view with green square terminal box)
    '<svg viewBox="0 0 100 54" width="96" height="52">' +
      // Narrow drive shaft left
      '<rect x="16" y="24" width="9" height="4" fill="#C4CCD9" stroke="#3B4556" stroke-width="1.1"/>' +
      // Left end-bell flange
      '<rect x="25" y="15" width="6" height="22" rx="1" fill="#A6B1C4" stroke="#3B4556" stroke-width="1.2"/>' +
      // Double-bar mounting foot underneath
      '<rect x="34" y="42" width="28" height="2.6" fill="#9AA6BA" stroke="#3B4556" stroke-width="1"/>' +
      '<rect x="32" y="44.6" width="32" height="2.8" fill="#8C98AE" stroke="#3B4556" stroke-width="1"/>' +
      // Finned slate-gray cylindrical body
      '<rect x="31" y="10" width="34" height="32" rx="2" fill="#B4BED0" stroke="#3B4556" stroke-width="1.3"/>' +
      '<line x1="31" y1="14" x2="65" y2="14" stroke="#586278" stroke-width="1.1"/>' +
      '<line x1="31" y1="18" x2="65" y2="18" stroke="#586278" stroke-width="1.1"/>' +
      '<line x1="31" y1="22" x2="65" y2="22" stroke="#586278" stroke-width="1.1"/>' +
      '<line x1="31" y1="26" x2="65" y2="26" stroke="#586278" stroke-width="1.1"/>' +
      '<line x1="31" y1="30" x2="65" y2="30" stroke="#586278" stroke-width="1.1"/>' +
      '<line x1="31" y1="34" x2="65" y2="34" stroke="#586278" stroke-width="1.1"/>' +
      '<line x1="31" y1="38" x2="65" y2="38" stroke="#586278" stroke-width="1.1"/>' +
      // Right rounded fan cowl / end cap
      '<path d="M65 11 H70 Q75 11 75 16 V36 Q75 41 70 41 H65 Z" fill="#C2CBDA" stroke="#3B4556" stroke-width="1.2"/>' +
      // Small top/bottom/side lugs
      '<rect x="46" y="10" width="4" height="4" fill="#9AA6BA" stroke="#3B4556" stroke-width="0.9"/>' +
      '<rect x="46" y="38" width="4" height="4" fill="#9AA6BA" stroke="#3B4556" stroke-width="0.9"/>' +
      '<rect x="33" y="23" width="6" height="6" fill="#DCE2EE" stroke="#3B4556" stroke-width="0.9"/>' +
      '<rect x="57" y="23" width="6" height="6" fill="#DCE2EE" stroke="#3B4556" stroke-width="0.9"/>' +
      // Central square terminal box with crisp green border
      '<rect x="41" y="19" width="14" height="14" fill="#DCE2EE" stroke="#4AB828" stroke-width="2.2"/>' +
    '</svg>',
    // 5: Auxiliary (3-in-1 miniature: Traveling cleaner + Floor rail + OptiSuction fan + ZUW cradle)
    '<svg viewBox="0 0 100 54" width="96" height="52">' +
      // Left: Traveling cleaner slanted track + carriage head + 3 long vertical hoses
      '<line x1="8" y1="21" x2="31" y2="8" stroke="#6E7789" stroke-width="0.9"/>' +
      '<line x1="8" y1="25" x2="31" y2="12" stroke="#6E7789" stroke-width="0.9"/>' +
      '<rect x="14" y="10" width="14" height="7" rx="1" fill="#636B7C" stroke="#2D3542" stroke-width="1"/>' +
      '<line x1="13" y1="17" x2="13" y2="45" stroke="#5EA628" stroke-width="2.4" stroke-linecap="round"/>' +
      '<line x1="13" y1="17" x2="13" y2="45" stroke="#96EE36" stroke-width="1" stroke-linecap="round"/>' +
      '<path d="M20 17 C18.5 22 21.5 27 20 32 C18.5 37 21.5 41 20 45" fill="none" stroke="#5B4D6B" stroke-width="2.2" stroke-linecap="round"/>' +
      '<line x1="27" y1="17" x2="27" y2="45" stroke="#5EA628" stroke-width="2.4" stroke-linecap="round"/>' +
      '<line x1="27" y1="17" x2="27" y2="45" stroke="#96EE36" stroke-width="1" stroke-linecap="round"/>' +
      // Middle-bottom: Floor guide / rail
      '<line x1="31" y1="44" x2="52" y2="44" stroke="#2E3542" stroke-width="1.8" stroke-linecap="round"/>' +
      '<line x1="35" y1="26" x2="35" y2="44" stroke="#4D5566" stroke-width="1.2"/>' +
      '<line x1="43" y1="28" x2="43" y2="44" stroke="#4D5566" stroke-width="1.2"/>' +
      '<line x1="50" y1="35" x2="50" y2="44" stroke="#4D5566" stroke-width="1.2"/>' +
      '<rect x="43" y="38" width="7" height="5" fill="#8AE828" stroke="#3B7A18" stroke-width="0.9"/>' +
      // Top-right: OptiSuction radial impeller fan (6 curved spiral blades + bright pale hub)
      '<circle cx="66" cy="18" r="12.5" fill="#8CE43A" stroke="#2D7818" stroke-width="1.2"/>' +
      '<path d="M66 15 Q70 9 76 11 M68.6 16.5 Q75 15 77 21 M68.6 19.5 Q72 26 67 29.5 M66 21 Q62 27 56 25 M63.4 19.5 Q57 21 55 15 M63.4 16.5 Q60 10 65 6.5" fill="none" stroke="#266B14" stroke-width="1.5" stroke-linecap="round"/>' +
      '<circle cx="66" cy="18" r="3.2" fill="#EAF8DC" stroke="#266B14" stroke-width="1"/>' +
      // Bottom-right: ZUW cream-white cup nestled inside dark-brown U-cradle
      '<circle cx="67" cy="38" r="6.2" fill="#F2EDE0" stroke="#5A4B3C" stroke-width="1"/>' +
      '<path d="M59.5 39 C60.5 46 73.5 46 74.5 39 L72 39 C71.2 43.2 62.8 43.2 62 39 Z" fill="#6B3A26" stroke="#3E1F12" stroke-width="0.9"/>' +
    '</svg>'
  ];

  // ===== BOTTOM BAR ICONS (WINDING S2-S5: EXACTLY 4 BUTTONS, #4 DOUBLE-WIDE) =====
  const WIND_BOTTOM_ICONS = [
    // 0: Speed curve (rounded green trapezoid + circular double-arrows left of Y-axis)
    '<svg viewBox="0 0 100 46" width="96" height="44">' +
      '<line x1="34" y1="39" x2="82" y2="39" stroke="#363D4A" stroke-width="1.1"/>' +
      '<polygon points="80,36.8 85,39 80,41.2" fill="#363D4A"/>' +
      '<line x1="34" y1="39" x2="34" y2="8" stroke="#363D4A" stroke-width="1.1"/>' +
      '<polygon points="31.8,11 34,6 36.2,11" fill="#363D4A"/>' +
      '<path d="M35.5 39 L35.5 22 Q36.5 14 48 13 L68 13 Q74 13 75 21 L76.5 39" fill="none" stroke="#629834" stroke-width="4.2" stroke-linejoin="round"/>' +
      '<path d="M35.5 39 L35.5 22 Q36.5 14 48 13 L68 13 Q74 13 75 21 L76.5 39" fill="none" stroke="#A6DC6C" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M18 17 A6.5 6.5 0 0 1 28 17" fill="none" stroke="#5A6475" stroke-width="1"/>' +
      '<path d="M28 24 A6.5 6.5 0 0 1 18 24" fill="none" stroke="#5A6475" stroke-width="1"/>' +
      '<polygon points="18,20.5 14,22.5 18,24.5" fill="#363D4A"/>' +
      '<polygon points="28,16.5 32,18.5 28,20.5" fill="#363D4A"/>' +
    '</svg>',
    // 1: Double stroke (blue triangle + short upward continuation leg)
    '<svg viewBox="0 0 100 46" width="96" height="44">' +
      '<line x1="22" y1="37" x2="80" y2="37" stroke="#363D4A" stroke-width="1.1"/>' +
      '<polygon points="78,34.8 83,37 78,39.2" fill="#363D4A"/>' +
      '<line x1="28" y1="43" x2="28" y2="7" stroke="#363D4A" stroke-width="1.1"/>' +
      '<polygon points="25.8,10 28,5 30.2,10" fill="#363D4A"/>' +
      '<polyline points="26,35 28,37 56,9 70,32 75,24" fill="none" stroke="#2D5DA8" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<polyline points="26,35 28,37 56,9 70,32 75,24" fill="none" stroke="#80AEEB" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>' +
    '</svg>',
    // 2: Layer control (blue peak with tail above + green valley below)
    '<svg viewBox="0 0 100 46" width="96" height="44">' +
      '<line x1="24" y1="24" x2="80" y2="24" stroke="#363D4A" stroke-width="1.1"/>' +
      '<polygon points="78,21.8 83,24 78,26.2" fill="#363D4A"/>' +
      '<line x1="28" y1="41" x2="28" y2="6" stroke="#363D4A" stroke-width="1.1"/>' +
      '<polygon points="25.8,9 28,4 30.2,9" fill="#363D4A"/>' +
      '<polyline points="26,22 28,24 56,4 69,20 74,14" fill="none" stroke="#2D5DA8" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<polyline points="26,22 28,24 56,4 69,20 74,14" fill="none" stroke="#80AEEB" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<polyline points="24,31 39,31 46,41 61,41 67,31 78,31" fill="none" stroke="#3D9A24" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<polyline points="24,31 39,31 46,41 61,41 67,31 78,31" fill="none" stroke="#9EE462" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>' +
    '</svg>',
    // 3: Cop base & OptiStart (COMBINED DOUBLE-WIDE BUTTON: cop left + OptiStart graph/traveller/blue arrow right)
    '<svg viewBox="0 0 156 46" width="152" height="44">' +
      // Left: Slim shaped yarn cop silhouette
      '<polygon points="40,5 44,5 44,10 49,17 49,35 44,41 44,43 40,43 40,41 35,35 35,17 40,10" fill="#F0F2F7" stroke="#363D4A" stroke-width="1.2"/>' +
      '<line x1="36.5" y1="34" x2="39.5" y2="39" stroke="#7FC92C" stroke-width="1.4"/>' +
      '<line x1="47.5" y1="34" x2="44.5" y2="39" stroke="#7FC92C" stroke-width="1.4"/>' +
      // Right: OptiStart miniature axes + green curve + traveller + blue circular arrow
      '<line x1="84" y1="38" x2="132" y2="38" stroke="#363D4A" stroke-width="1.1"/>' +
      '<polygon points="130,35.8 135,38 130,40.2" fill="#363D4A"/>' +
      '<line x1="84" y1="38" x2="84" y2="8" stroke="#363D4A" stroke-width="1.1"/>' +
      '<polygon points="81.8,11 84,6 86.2,11" fill="#363D4A"/>' +
      '<polyline points="85,35 94,28 112,24 126,24" fill="none" stroke="#4D8A2C" stroke-width="4" stroke-linejoin="round"/>' +
      '<polyline points="85,35 94,28 112,24 126,24" fill="none" stroke="#A6E064" stroke-width="1.7" stroke-linejoin="round"/>' +
      '<path d="M98 15 A14 14 0 1 0 120 17" fill="none" stroke="#2D4A9E" stroke-width="2" stroke-linecap="round"/>' +
      '<polygon points="116.5,19 121.5,13 123.5,20" fill="#2D4A9E"/>' +
      '<path d="M109 6 H116 V20 H109 V17 H112 V9 H109 Z" fill="#F2F4F8" stroke="#495264" stroke-width="1"/>' +
    '</svg>'
  ];

  // ===== BOTTOM BAR ICONS (AUX S8-S10 — 1:1 to s8_ref_bb_z.png) =====
  const AUX_BOTTOM_ICONS = [
    // 0: OptiSuction radial impeller fan (10 curved spiral blades + bright glowing center hub)
    '<svg viewBox="0 0 88 46" width="84" height="44">' +
      '<defs><radialGradient id="auxFanHub" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="48%" stop-color="#B0ED70"/><stop offset="100%" stop-color="#2E7A1A"/></radialGradient></defs>' +
      '<circle cx="44" cy="23" r="16.5" fill="#A4EC58" stroke="#367C20" stroke-width="1.1"/>' +
      [0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map(function (a) {
        return '<path d="M44 18.5 Q51 11 58.5 15" fill="none" stroke="#2D6E18" stroke-width="1.3" stroke-linecap="round" transform="rotate(' + a + ',44,23)"/>';
      }).join('') +
      '<circle cx="44" cy="23" r="5.6" fill="url(#auxFanHub)" stroke="#296414" stroke-width="0.85"/>' +
    '</svg>',
    // 1: Traveling cleaner (slanted twin rail + angled dark-gray carriage + 4 hanging hoses: green, short purple, long purple, green)
    '<svg viewBox="0 0 88 46" width="84" height="44">' +
      '<line x1="24" y1="24" x2="62" y2="6" stroke="#6B7488" stroke-width="0.9"/>' +
      '<line x1="24" y1="28" x2="62" y2="10" stroke="#6B7488" stroke-width="0.9"/>' +
      '<polygon points="36,11 47,6 50,12 39,17" fill="#636B7E" stroke="#2E3542" stroke-width="0.85"/>' +
      '<path d="M35 16 L32 19 L32 39" fill="none" stroke="#6EB828" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M35 16 L32 19 L32 39" fill="none" stroke="#B6F26A" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<line x1="39" y1="15" x2="39" y2="29" stroke="#6A5A86" stroke-width="1.9" stroke-linecap="round"/>' +
      '<path d="M44 13 L46 16 L46 41" fill="none" stroke="#5A4B75" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M48 11 L54 15 L54 41" fill="none" stroke="#6EB828" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M48 11 L54 15 L54 41" fill="none" stroke="#B6F26A" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>',
    // 2: Clamping spindle - ZUW (3D metallic cylinder + cyan-blue top ring + dark notched collar with side lugs + bottom stem)
    '<svg viewBox="0 0 88 46" width="84" height="44">' +
      '<defs><linearGradient id="auxZuwM" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#9298A8"/><stop offset="35%" stop-color="#EAEBF2"/><stop offset="72%" stop-color="#CACEDB"/><stop offset="100%" stop-color="#787E8E"/></linearGradient></defs>' +
      // Bottom narrow dark-rimmed stem
      '<rect x="37" y="34" width="14" height="10" rx="1" fill="url(#auxZuwM)" stroke="#3D4350" stroke-width="0.9"/>' +
      // Main cylindrical brushed-silver barrel
      '<path d="M31 16 H57 L58 33 Q58 35 55 35 H33 Q30 35 30 33 Z" fill="url(#auxZuwM)" stroke="#4D5464" stroke-width="0.95"/>' +
      // Dark notched gear collar + tiny protruding side ears/lugs
      '<rect x="27.5" y="12.5" width="33" height="2.6" rx="0.8" fill="#5D6678" stroke="#363D4C" stroke-width="0.6"/>' +
      '<rect x="30.5" y="10.5" width="27" height="5.5" rx="1" fill="#464E60" stroke="#2B313E" stroke-width="0.8"/>' +
      '<path d="M35 10.5 V16 M40 10.5 V16 M48 10.5 V16 M53 10.5 V16" stroke="#A6B0C4" stroke-width="1"/>' +
      // Soft pastel cyan-blue top ring cap
      '<ellipse cx="44" cy="7" rx="12.5" ry="2.8" fill="#92DEF4" stroke="#3A8CA6" stroke-width="0.85"/>' +
      '<rect x="31.5" y="7" width="25" height="3.8" fill="#7CD0EA" stroke="#3A8CA6" stroke-width="0.7"/>' +
    '</svg>'
  ];

  // ===== DOFFER RIGHTBAR ICONS (1:1 to d2_ref_rb_full.png) =====
  const DOFFER_PARAM_ICONS = [
    // 0: Miniature stepped monochrome timeline matching D2
    '<svg viewBox="0 0 96 54" width="94" height="52">' +
      '<rect x="18" y="22" width="22" height="5.5" fill="#464E5E"/>' +
      '<rect x="34" y="31" width="35" height="5.5" fill="#464E5E"/>' +
      '<rect x="61" y="13" width="17" height="5.5" fill="#7D8596"/>' +
      '<rect x="69" y="22" width="9" height="5.5" fill="#464E5E"/>' +
      '<rect x="34" y="27.5" width="8" height="3.5" fill="#FFFFFF"/>' +
      '<rect x="61" y="18.5" width="8" height="12.5" fill="#FFFFFF"/>' +
      '<rect x="69" y="27.5" width="9" height="3.5" fill="#FFFFFF"/>' +
      '<line x1="34" y1="22" x2="34" y2="38.5" stroke="#2D3442" stroke-width="1"/>' +
      '<line x1="42" y1="22" x2="42" y2="38.5" stroke="#2D3442" stroke-width="1"/>' +
      '<line x1="61" y1="12" x2="61" y2="38.5" stroke="#2D3442" stroke-width="1"/>' +
      '<line x1="69" y1="12" x2="69" y2="38.5" stroke="#2D3442" stroke-width="1"/>' +
    '</svg>',
    // 1: 3 overlapping white clocks cascading diagonally down-right
    '<svg viewBox="0 0 96 54" width="94" height="52">' +
      [
        { cx: 28, cy: 20, rim: '#454E60' },
        { cx: 46, cy: 26, rim: '#5A6478' },
        { cx: 64, cy: 32, rim: '#788296' }
      ].map(function (c) {
        return '<circle cx="' + c.cx + '" cy="' + c.cy + '" r="13.2" fill="#F4F6FC"/>' +
          '<circle cx="' + c.cx + '" cy="' + c.cy + '" r="11.6" fill="#FFFFFF" stroke="' + c.rim + '" stroke-width="1.35"/>' +
          '<line x1="' + c.cx + '" y1="' + (c.cy - 10) + '" x2="' + c.cx + '" y2="' + (c.cy - 8) + '" stroke="' + c.rim + '" stroke-width="0.9"/>' +
          '<line x1="' + c.cx + '" y1="' + (c.cy + 8) + '" x2="' + c.cx + '" y2="' + (c.cy + 10) + '" stroke="' + c.rim + '" stroke-width="0.9"/>' +
          '<line x1="' + (c.cx - 10) + '" y1="' + c.cy + '" x2="' + (c.cx - 8) + '" y2="' + c.cy + '" stroke="' + c.rim + '" stroke-width="0.9"/>' +
          '<line x1="' + (c.cx + 8) + '" y1="' + c.cy + '" x2="' + (c.cx + 10) + '" y2="' + c.cy + '" stroke="' + c.rim + '" stroke-width="0.9"/>' +
          '<polyline points="' + c.cx + ',' + (c.cy - 7.5) + ' ' + c.cx + ',' + c.cy + ' ' + (c.cx + 6.5) + ',' + c.cy + '" fill="none" stroke="' + c.rim + '" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>';
      }).join('') +
    '</svg>'
  ];

  // ===== DOFFER SERVICE RIGHTBAR ICONS (1:1 to d6_zoom_rb.png & d4_ref_rb.png) =====
  const DOFFER_SERVICE_ICONS = [
    // 0: Manual 1 miniature card with 2 detailed outward-tilted blue CAD arms + 3D sensor ring dots
    '<svg viewBox="0 0 96 54" width="94" height="52">' +
      '<rect x="14" y="6" width="68" height="42" rx="1.5" fill="#ECEFF6" stroke="#6E788E" stroke-width="1.2"/>' +
      // Left tilted CAD blue arm
      '<g transform="rotate(-11,32,45)">' +
        '<rect x="28" y="18" width="5" height="28" fill="#B6C6E4" stroke="#2D4A82" stroke-width="0.9"/>' +
        '<rect x="24" y="12" width="11" height="9" rx="1" fill="#4E7BC4" stroke="#1F3666" stroke-width="0.9"/>' +
        '<path d="M35,13 H42 L44,17 H35 Z" fill="#6D94D4" stroke="#1F3666" stroke-width="0.8" stroke-linejoin="round"/>' +
      '</g>' +
      // Right tilted CAD blue arm
      '<g transform="rotate(11,64,45)">' +
        '<rect x="63" y="18" width="5" height="28" fill="#B6C6E4" stroke="#2D4A82" stroke-width="0.9"/>' +
        '<rect x="61" y="12" width="11" height="9" rx="1" fill="#4E7BC4" stroke="#1F3666" stroke-width="0.9"/>' +
        '<path d="M61,13 H54 L52,17 H61 Z" fill="#6D94D4" stroke="#1F3666" stroke-width="0.8" stroke-linejoin="round"/>' +
      '</g>' +
      // 3D ring sensor dots matching original
      '<circle cx="44" cy="11" r="2.6" fill="#DCE2EE" stroke="#6E788E" stroke-width="0.9"/>' +
      '<circle cx="44" cy="11" r="1.0" fill="#6E788E"/>' +
      '<circle cx="52" cy="11" r="2.6" fill="#DCE2EE" stroke="#6E788E" stroke-width="0.9"/>' +
      '<circle cx="52" cy="11" r="1.0" fill="#6E788E"/>' +
      '<circle cx="48" cy="20" r="2.6" fill="#F2DCE2" stroke="#8C5C6C" stroke-width="0.9"/>' +
      '<circle cx="48" cy="20" r="1.0" fill="#A65A6E"/>' +
      '<circle cx="48" cy="39" r="2.6" fill="#F2DCE2" stroke="#8C5C6C" stroke-width="0.9"/>' +
      '<circle cx="48" cy="39" r="1.0" fill="#A65A6E"/>' +
      '<circle cx="20" cy="12" r="2.2" fill="#DCE2EE" stroke="#828CA2" stroke-width="0.8"/>' +
      '<circle cx="76" cy="12" r="2.2" fill="#DCE2EE" stroke="#828CA2" stroke-width="0.8"/>' +
    '</svg>',
    // 1: Manual 2 miniature BobbinTray transfer card (3 T-pedestals, 3 top caps, 2 inverted dark cops, 2 U-arrows, side tubes)
    '<svg viewBox="0 0 96 54" width="94" height="52">' +
      '<rect x="14" y="6" width="68" height="42" rx="1.5" fill="#ECEFF6" stroke="#6E788E" stroke-width="1.2"/>' +
      // Top dark rail + 3 clamping cap blocks
      '<rect x="15" y="7" width="66" height="2.4" fill="#2A313E"/>' +
      '<rect x="20" y="9" width="7" height="3.2" rx="0.6" fill="#2A313E"/>' +
      '<rect x="44" y="9" width="7" height="3.2" rx="0.6" fill="#2A313E"/>' +
      '<rect x="68" y="9" width="7" height="3.2" rx="0.6" fill="#2A313E"/>' +
      // Bottom dark rail + 3 centered T-shaped peg pedestals matching original
      '<rect x="15" y="45" width="66" height="2.4" fill="#2A313E"/>' +
      '<rect x="17" y="42.5" width="11" height="2.5" fill="#2A313E"/>' +
      '<rect x="21.5" y="38.5" width="2" height="4" fill="#2A313E"/>' +
      '<rect x="33" y="42.5" width="12" height="2.5" fill="#2A313E"/>' +
      '<rect x="55" y="42.5" width="12" height="2.5" fill="#2A313E"/>' +
      // Side peeking vertical tubes (left & right edges)
      '<rect x="15.5" y="19" width="3.2" height="22" rx="0.8" fill="#5D8ED6"/>' +
      '<rect x="77.3" y="19" width="3.2" height="22" rx="0.8" fill="#5D8ED6"/>' +
      // 2 inverted dark-navy teardrop/bottle cops centered squarely on T-pedestals #2 & #3
      '<path d="M36.5,24 C36.5,21 41.5,21 41.5,24 L41.5,30 C41.5,33.5 39.7,35.5 39.7,37 V43 H38.3 V37 C38.3,35.5 36.5,33.5 36.5,30 Z" fill="#2D3548" stroke="#181D28" stroke-width="0.6"/>' +
      '<path d="M58.5,24 C58.5,21 63.5,21 63.5,24 L63.5,30 C63.5,33.5 61.7,35.5 61.7,37 V43 H60.3 V37 C60.3,35.5 58.5,33.5 58.5,30 Z" fill="#2D3548" stroke="#181D28" stroke-width="0.6"/>' +
      // 2 smooth blue arched U-turn arrows curving left-down beside each cop
      '<path d="M39,20 C39,12.5 28,12.5 28,22 V30" fill="none" stroke="#5390E2" stroke-width="2.1" stroke-linecap="round"/>' +
      '<polygon points="24.7,28.5 28,35.5 31.3,28.5" fill="#5390E2"/>' +
      '<path d="M61,20 C61,12.5 50,12.5 50,22 V30" fill="none" stroke="#5390E2" stroke-width="2.1" stroke-linecap="round"/>' +
      '<polygon points="46.7,28.5 50,35.5 53.3,28.5" fill="#5390E2"/>' +
    '</svg>',
    // 2: Step List smooth 6-arc geometric rosette/vortex spiral (1:1 to d6_zoom_rb.png)
    '<svg viewBox="0 0 96 54" width="94" height="52">' +
      '<g transform="translate(48,27)">' +
        [0, 60, 120, 180, 240, 300].map(function (a) {
          return '<path d="M-8,-6 C-3,-16 11,-17 17,-4" fill="none" stroke="#F4F6FC" stroke-width="3.2" stroke-linecap="round" transform="rotate(' + a + ')"/>';
        }).join('') +
        [0, 60, 120, 180, 240, 300].map(function (a) {
          return '<path d="M-8,-6 C-3,-16 11,-17 17,-4" fill="none" stroke="#4D5566" stroke-width="1.35" stroke-linecap="round" transform="rotate(' + a + ')"/>';
        }).join('') +
      '</g>' +
    '</svg>'
  ];

  // Reusable 3D industrial HMI LED (green | red | off)
  function led3dSvg(cx, cy, state, r) {
    const rad = r || 5.2;
    const fill = state === 'green' ? '#88EE2E' : (state === 'red' ? '#CA4A66' : '#536051');
    const rim = state === 'green' ? '#367518' : (state === 'red' ? '#6D2234' : '#323A46');
    const glint = state === 'green' ? '#F2FFE4' : (state === 'red' ? '#FCDCE4' : '#DCE2DA');
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (rad + 1.5).toFixed(1) + '" fill="#F0F3FA" opacity="0.9"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + rad.toFixed(1) + '" fill="' + fill + '" stroke="' + rim + '" stroke-width="1.1"/>' +
      '<circle cx="' + (cx - rad * 0.3).toFixed(1) + '" cy="' + (cy - rad * 0.3).toFixed(1) + '" r="' + (rad * 0.32).toFixed(1) + '" fill="' + glint + '" opacity="0.88"/>';
  }

  // ===== COMMON INDUSTRIAL VECTOR ICONS (ZERO EMOJI) =====
  function userIcon(isAdmin) {
    const body = isAdmin ? '#B8343A' : '#355B96';
    return '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="6.2" r="3.6" fill="#E6B89C" stroke="#5A4638" stroke-width="1"/><path d="M3.5 18 C3.5 13 6 11 10 11 C14 11 16.5 13 16.5 18 Z" fill="' + body + '" stroke="#2B3445" stroke-width="1"/></svg>';
  }

  function clockIcon(size) {
    const s = size || 16;
    return '<svg viewBox="0 0 20 20" width="' + s + '" height="' + s + '"><circle cx="10" cy="10" r="8" fill="#F4F6FA" stroke="#4F5E78" stroke-width="1.3"/><path d="M10 5.5 L10 10 L13.5 12" fill="none" stroke="#2E3B52" stroke-width="1.5" stroke-linecap="round"/></svg>';
  }

  function wrenchIcon(color, size) {
    const c = color || '#6C8FD4';
    const s = size || 26;
    const d = 'M21.8 5.2 A6.3 6.3 0 0 0 14.0 14.1 L5.8 22.3 A2.5 2.5 0 0 0 9.4 25.9 L17.6 17.7 A6.3 6.3 0 0 0 26.5 9.9 L22.9 13.5 L18.2 8.8 Z';
    return '<svg viewBox="0 0 32 32" width="' + s + '" height="' + s + '">' +
      '<path d="' + d + '" fill="#F2F5FB" stroke="#F2F5FB" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="' + c + '" stroke="#4C6CAF" stroke-width="0.9" stroke-linejoin="round"/>' +
    '</svg>';
  }

  function floppyIcon(size) {
    const s = size || 24;
    return '<svg viewBox="0 0 28 28" width="' + s + '" height="' + s + '">' +
      '<rect x="2.5" y="2.5" width="23" height="23" rx="2" fill="#F4F6FC" stroke="#F4F6FC" stroke-width="2.4"/>' +
      '<rect x="3" y="3" width="22" height="22" rx="1.8" fill="#82A2DE" stroke="#6283C4" stroke-width="0.9"/>' +
      '<rect x="7" y="3" width="14" height="8" fill="#EDF1FA" stroke="#6E8BC4" stroke-width="0.75"/>' +
      '<rect x="15" y="4.5" width="3.5" height="5" fill="#82A2DE"/>' +
      '<rect x="6" y="14" width="16" height="10.5" fill="#BCCDF0" stroke="#6E8BC4" stroke-width="0.75"/>' +
      '<line x1="8" y1="17.2" x2="20" y2="17.2" stroke="#F4F6FC" stroke-width="1"/>' +
      '<line x1="8" y1="20.4" x2="20" y2="20.4" stroke="#F4F6FC" stroke-width="1"/>' +
    '</svg>';
  }

  function floppyCopyIcon() {
    // 2 soft periwinkle-blue floppy disks linked by a smooth curved blue arrow (1:1 to d7_ref_left.png)
    const miniDisk = function (x, y, s) {
      return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
        '<rect x="0" y="0" width="22" height="22" rx="1.8" fill="#82A2DE" stroke="#5B7DC2" stroke-width="1"/>' +
        '<rect x="4" y="0" width="14" height="8" fill="#EDF1FA" stroke="#6E8BC4" stroke-width="0.7"/>' +
        '<rect x="12" y="1.5" width="3.5" height="5" fill="#82A2DE"/>' +
        '<rect x="3" y="11" width="16" height="10.5" fill="#BCCDF0" stroke="#6E8BC4" stroke-width="0.7"/>' +
      '</g>';
    };
    return '<svg viewBox="0 0 82 32" width="78" height="30">' +
      miniDisk(6, 5, 1.0) +
      '<path d="M31,15 Q38,5 46,12" fill="none" stroke="#F4F6FC" stroke-width="4.2" stroke-linecap="round"/>' +
      '<path d="M31,15 Q38,5 46,12" fill="none" stroke="#6D93DC" stroke-width="2.4" stroke-linecap="round"/>' +
      '<polygon points="44,7.5 50,14 42,15.5" fill="#6D93DC"/>' +
      miniDisk(52, 5, 0.88) +
    '</svg>';
  }

  function verifyCheckIcon() {
    // Overlapping periwinkle-blue & soft white-blue triple checkmarks (1:1 to d7_ref_left.png)
    return '<svg viewBox="0 0 60 32" width="56" height="30">' +
      '<polyline points="20,16 28,25 48,5" fill="none" stroke="#F4F6FC" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polyline points="20,16 28,25 48,5" fill="none" stroke="#B6C6E4" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polyline points="12,16 20,25 40,5" fill="none" stroke="#F4F6FC" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polyline points="12,16 20,25 40,5" fill="none" stroke="#6E94DC" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polyline points="4,16 12,25 32,5" fill="none" stroke="#F4F6FC" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polyline points="4,16 12,25 32,5" fill="none" stroke="#4D74C4" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>';
  }

  function ukFlagIcon() {
    return '<svg viewBox="0 0 28 18" width="26" height="16" style="border:1px solid #596985;flex-shrink:0;"><rect width="28" height="18" fill="#012169"/><path d="M0,0 L28,18 M28,0 L0,18" stroke="#FFFFFF" stroke-width="3.2"/><path d="M0,0 L28,18 M28,0 L0,18" stroke="#C8102E" stroke-width="1.4"/><path d="M14,0 V18 M0,9 H28" stroke="#FFFFFF" stroke-width="5"/><path d="M14,0 V18 M0,9 H28" stroke="#C8102E" stroke-width="2.8"/></svg>';
  }

  function vnFlagIcon() {
    return '<svg viewBox="0 0 28 18" width="26" height="16" style="border:1px solid #7A1E1E;flex-shrink:0;"><rect width="28" height="18" fill="#DA251D"/><polygon points="14,3.4 15.3,7.5 19.6,7.5 16.1,10.0 17.4,14.1 14,11.6 10.6,14.1 11.9,10.0 8.4,7.5 12.7,7.5" fill="#FFFF00"/></svg>';
  }

  function calendarClockIcon() {
    return '<svg viewBox="0 0 38 28" width="34" height="25">' +
      // Lower-left white calendar sheet with 3x5 subtle day-grid dots (1:1 to m1_ref_cal.png)
      '<rect x="6" y="10" width="20" height="15.5" rx="1" fill="#F8F9FC" stroke="#858FA3" stroke-width="0.9"/>' +
      '<line x1="7.5" y1="12.5" x2="24.5" y2="12.5" stroke="#B0B8C8" stroke-width="1"/>' +
      '<g fill="#4E586B">' +
        '<rect x="8.5" y="14.8" width="2" height="2"/><rect x="11.8" y="14.8" width="2" height="2"/><rect x="15.1" y="14.8" width="2" height="2"/><rect x="18.4" y="14.8" width="2" height="2"/><rect x="21.7" y="14.8" width="2" height="2"/>' +
        '<rect x="8.5" y="18.1" width="2" height="2"/><rect x="11.8" y="18.1" width="2" height="2"/><rect x="15.1" y="18.1" width="2" height="2"/><rect x="18.4" y="18.1" width="2" height="2"/><rect x="21.7" y="18.1" width="2" height="2"/>' +
        '<rect x="8.5" y="21.4" width="2" height="2"/><rect x="11.8" y="21.4" width="2" height="2"/><rect x="15.1" y="21.4" width="2" height="2"/><rect x="18.4" y="21.4" width="2" height="2"/>' +
      '</g>' +
      // Upper-right white clock overlapping calendar corner
      '<circle cx="24" cy="10.5" r="8.2" fill="#FFFFFF" stroke="#6E788E" stroke-width="1.05"/>' +
      '<polyline points="24,4.8 24,10.5 29.5,10.5" fill="none" stroke="#3B4454" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>';
  }

  function manometerIcon(high) {
    const ang = high ? 34 : 18;
    return '<svg viewBox="0 0 64 30" width="60" height="28">' +
      '<circle cx="26" cy="15" r="13.2" fill="#F4F6FC"/>' +
      '<circle cx="26" cy="15" r="11.8" fill="#DCE5F8" stroke="#6B8ED2" stroke-width="1.25"/>' +
      '<path d="M18,21 A10,10 0 1 1 34,21" fill="none" stroke="#85A4DF" stroke-width="1.1" stroke-dasharray="1.4,2.3"/>' +
      '<g transform="translate(26,15) rotate(' + ang + ')">' +
        '<line x1="0" y1="4" x2="0" y2="-9" stroke="#3B5D9E" stroke-width="1.8" stroke-linecap="round"/>' +
      '</g>' +
      '<circle cx="26" cy="15" r="1.8" fill="#3B5D9E"/>' +
      '<text x="41" y="11" font-size="8.5" fill="#5A72A0">bar</text>' +
    '</svg>';
  }

  function sunLampIcon(on) {
    const col = on ? '#D99400' : '#6A8ED4';
    const core = on ? '#FFE44D' : '#80A8EA';
    return '<svg viewBox="0 0 38 30" width="36" height="28">' +
      '<g stroke="#F4F6FC" stroke-width="3.2" stroke-linecap="round">' +
        '<path d="M19,2 V7 M19,23 V28 M6,15 H11 M27,15 H32 M10,6 L13.5,9.5 M24.5,20.5 L28,24 M28,6 L24.5,9.5 M13.5,20.5 L10,24"/>' +
      '</g>' +
      '<g stroke="' + col + '" stroke-width="1.4" stroke-linecap="round">' +
        '<path d="M19,2 V7 M19,23 V28 M6,15 H11 M27,15 H32 M10,6 L13.5,9.5 M24.5,20.5 L28,24 M28,6 L24.5,9.5 M13.5,20.5 L10,24"/>' +
      '</g>' +
      '<circle cx="19" cy="15" r="5" fill="' + core + '" stroke="' + col + '" stroke-width="1.2"/>' +
    '</svg>';
  }

  function dofferVerifyIcon() {
    // 1:1 to d4_ref_right.png bottom-right button: slim blue doffer tube with ↱ arrow + single outlined blue checkmark
    return '<svg viewBox="0 0 76 30" width="72" height="28">' +
      // White outer halo
      '<g fill="none" stroke="#F4F6FC" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">' +
        '<path d="M15,7 H19 L22,13 V25 L19,27 H15 L12,25 V13 Z"/>' +
        '<path d="M17,20 V8 Q17,4 23,4 H27"/>' +
        '<polyline points="38,16 47,25 66,6"/>' +
      '</g>' +
      // Blue-outlined doffer tube + ↱ arrow
      '<path d="M15,7 H19 L22,13 V25 L19,27 H15 L12,25 V13 Z" fill="#E3EAF8" stroke="#5378C4" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<path d="M17,20 V8 Q17,4 23,4 H27" fill="none" stroke="#4D74C4" stroke-width="2" stroke-linecap="round"/>' +
      '<polygon points="25,1.2 31.5,4.2 25,7.2" fill="#4D74C4"/>' +
      // Single large crisp outlined periwinkle-blue checkmark
      '<polyline points="38,16 47,25 66,6" fill="none" stroke="#4D74C4" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<polyline points="38,16 47,25 66,6" fill="none" stroke="#DDE7FA" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>' +
    '</svg>';
  }

  function gearBtnIcon() {
    return '<svg viewBox="0 0 32 32" width="28" height="28"><circle cx="16" cy="16" r="8" fill="#B8C4DA" stroke="#36455E" stroke-width="1.6"/><circle cx="16" cy="16" r="3.5" fill="#DCE3F2" stroke="#36455E" stroke-width="1.4"/><path d="M14 4h4l.8 3.2 2.4 1 2.9-1.7 2.8 2.8-1.7 2.9 1 2.4L29 15v4l-3.2.8-1 2.4 1.7 2.9-2.8 2.8-2.9-1.7-2.4 1L18 29h-4l-.8-3.2-2.4-1-2.9 1.7-2.8-2.8 1.7-2.9-1-2.4L3 19v-4l3.2-.8 1-2.4-1.7-2.9 2.8-2.8 2.9 1.7 2.4-1z" fill="none" stroke="#36455E" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  }

  function yarnCalipersIcon() {
    return '<svg viewBox="0 0 60 36" width="58" height="34">' +
      // Vertical twisted yarn strand down the center
      '<rect x="27.5" y="1" width="5" height="34" fill="#ECEEF4" stroke="#8C95A8" stroke-width="0.9"/>' +
      '<path d="M27.5 6 L32.5 11 M27.5 13 L32.5 18 M27.5 20 L32.5 25 M27.5 27 L32.5 32" stroke="#6B758A" stroke-width="1"/>' +
      // Two short blue horizontal arrows pointing INWARD
      '<line x1="9" y1="18" x2="21" y2="18" stroke="#3B72C4" stroke-width="2.2"/>' +
      '<polygon points="19,13.5 26,18 19,22.5" fill="#3B72C4"/>' +
      '<line x1="51" y1="18" x2="39" y2="18" stroke="#3B72C4" stroke-width="2.2"/>' +
      '<polygon points="41,13.5 34,18 41,22.5" fill="#3B72C4"/>' +
    '</svg>';
  }

  function deltaDotsIcon(topColor, botColor) {
    const map = { green: '#30C42A', blue: '#227CE0', red: '#D92228' };
    return '<svg viewBox="0 0 34 34" width="32" height="32">' +
      '<polygon points="11,9 2,25 20,25" fill="none" stroke="#2A3548" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<circle cx="27" cy="11" r="4.5" fill="' + (map[topColor] || topColor) + '" stroke="#22304A" stroke-width="0.9"/>' +
      '<circle cx="27" cy="23" r="4.5" fill="' + (map[botColor] || botColor) + '" stroke="#22304A" stroke-width="0.9"/>' +
    '</svg>';
  }

  function arrowUpIcon() {
    return '<svg viewBox="0 0 30 26" width="28" height="24">' +
      '<path d="M15,3 L6,12 H11.5 V22 H18.5 V12 H24 Z" fill="#F4F6FC" stroke="#F4F6FC" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M15,3 L6,12 H11.5 V22 H18.5 V12 H24 Z" fill="#7096DC" stroke="#4D70B8" stroke-width="1" stroke-linejoin="round"/>' +
    '</svg>';
  }

  function arrowDownIcon() {
    return '<svg viewBox="0 0 30 26" width="28" height="24">' +
      '<path d="M11.5,4 H18.5 V14 H24 L15,23 L6,14 H11.5 Z" fill="#F4F6FC" stroke="#F4F6FC" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M11.5,4 H18.5 V14 H24 L15,23 L6,14 H11.5 Z" fill="#7096DC" stroke="#4D70B8" stroke-width="1" stroke-linejoin="round"/>' +
    '</svg>';
  }

  function swivelOutIcon() {
    // Symmetric curved blue arrows curving OUTWARD-DOWN (↙ left, ↘ right) with white halo
    return '<svg viewBox="0 0 74 26" width="70" height="24">' +
      '<g fill="none" stroke="#F4F6FC" stroke-width="5.6" stroke-linecap="round">' +
        '<path d="M32,12 Q21,5 12,16"/><path d="M42,12 Q53,5 62,16"/>' +
      '</g>' +
      '<g fill="none" stroke="#6E94DC" stroke-width="3.6" stroke-linecap="round">' +
        '<path d="M32,12 Q21,5 12,16"/><path d="M42,12 Q53,5 62,16"/>' +
      '</g>' +
      '<polygon points="10,11 7,20 17,18" fill="#6E94DC" stroke="#F4F6FC" stroke-width="0.9" stroke-linejoin="round"/>' +
      '<polygon points="64,11 67,20 57,18" fill="#6E94DC" stroke="#F4F6FC" stroke-width="0.9" stroke-linejoin="round"/>' +
    '</svg>';
  }

  function swivelInIcon() {
    // Symmetric curved blue arrows curving INWARD-UP (↗ left, ↖ right) with white halo
    return '<svg viewBox="0 0 74 26" width="70" height="24">' +
      '<g fill="none" stroke="#F4F6FC" stroke-width="5.6" stroke-linecap="round">' +
        '<path d="M10,17 Q19,6 30,12"/><path d="M64,17 Q55,6 44,12"/>' +
      '</g>' +
      '<g fill="none" stroke="#6E94DC" stroke-width="3.6" stroke-linecap="round">' +
        '<path d="M10,17 Q19,6 30,12"/><path d="M64,17 Q55,6 44,12"/>' +
      '</g>' +
      '<polygon points="28,7 35,14 25,16" fill="#6E94DC" stroke="#F4F6FC" stroke-width="0.9" stroke-linejoin="round"/>' +
      '<polygon points="46,7 39,14 49,16" fill="#6E94DC" stroke="#F4F6FC" stroke-width="0.9" stroke-linejoin="round"/>' +
    '</svg>';
  }

  function topStopIcon() {
    return '<svg viewBox="0 0 38 28" width="34" height="26">' +
      '<path d="M6,6 H32 M19,25 V11" fill="none" stroke="#F4F6FC" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="6" y1="6" x2="32" y2="6" stroke="#5E85CE" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M16.5,24 V14 H12 L19,7.5 L26,14 H21.5 V24 Z" fill="#7096DC" stroke="#4D70B8" stroke-width="0.9" stroke-linejoin="round"/>' +
    '</svg>';
  }

  function parkPosIcon() {
    return '<svg viewBox="0 0 58 32" width="52" height="28">' +
      // Pale white outer halo matching D1.jpg embossed HMI style
      '<g fill="none" stroke="#F4F6FC" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">' +
        '<path d="M12,28 V7 Q20,10 22,22 M22,22 Q36,7 48,22 M48,13 V28 M12,22 H48"/>' +
      '</g>' +
      // Soft blue-lavender bed fills
      '<path d="M12,22 V8 Q20,11 22,22 Z" fill="#C9D3EA" stroke="#637EB4" stroke-width="1.1" stroke-linejoin="round"/>' +
      '<path d="M22,22 Q36,8 48,22 Z" fill="#C9D3EA" stroke="#637EB4" stroke-width="1.1" stroke-linejoin="round"/>' +
      // Bed headboard, footboard, rail & legs
      '<line x1="12" y1="7" x2="12" y2="28" stroke="#637EB4" stroke-width="1.4" stroke-linecap="round"/>' +
      '<line x1="48" y1="13" x2="48" y2="28" stroke="#637EB4" stroke-width="1.4" stroke-linecap="round"/>' +
      '<line x1="12" y1="22" x2="48" y2="22" stroke="#637EB4" stroke-width="1.4"/>' +
      '<line x1="12" y1="24.5" x2="48" y2="24.5" stroke="#859BC8" stroke-width="0.9"/>' +
    '</svg>';
  }

  function spindleCheckIcon() {
    // Slim vertical white cop with crisp 3D dark curved arrow wrapping RIGHT->LEFT (1:1 to d2_ref_timeline.png)
    return '<svg viewBox="0 0 40 42" width="36" height="38" style="overflow:visible;">' +
      '<path d="M18.5,3 H21.5 V12 L25,18 V32 L21.5,38 H18.5 L15,32 V18 L18.5,12 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<path d="M25,22 C31,21.5 31,26.8 24,27.6" fill="none" stroke="#1E242E" stroke-width="2.8" stroke-linecap="round"/>' +
      '<path d="M18.5,3 H21.5 V12 L25,18 V32 L21.5,38 H18.5 L15,32 V18 L18.5,12 Z" fill="#EFF2F8" stroke="#2B3240" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M27,25.5 C24,27.4 17,27.8 13,26.5" fill="none" stroke="#1E242E" stroke-width="3" stroke-linecap="round"/>' +
      '<polygon points="15,22 8.5,25.8 14,30" fill="#1E242E"/>' +
    '</svg>';
  }

  function dofferUpRightIcon() {
    // Slim vertical white cop with dark curved arrow arching UP-RIGHT (↱) for D2 yellow bar
    return '<svg viewBox="0 0 34 40" width="28" height="34" style="overflow:visible;">' +
      '<path d="M12.5,8 H15.5 L18.5,15 V30 L15.5,36 H12.5 L9.5,30 V15 Z" fill="#F4F6FA" stroke="#F4F6FA" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<path d="M12.5,8 H15.5 L18.5,15 V30 L15.5,36 H12.5 L9.5,30 V15 Z" fill="#EEF1F8" stroke="#2D3542" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M14,24 V11 Q14,6 20,6 H24" fill="none" stroke="#222834" stroke-width="2.2" stroke-linecap="round"/>' +
      '<polygon points="22,2.5 29.5,6 22,9.5" fill="#222834"/>' +
    '</svg>';
  }

  function spiralRunIcon() {
    // Smooth 6-arc geometric rosette/vortex spiral (1:1 to d6_zoom_bottom.png & d6_zoom_rb.png)
    return '<svg viewBox="0 0 42 42" width="38" height="38">' +
      '<g transform="translate(21,21)">' +
        [0, 60, 120, 180, 240, 300].map(function (a) {
          return '<path d="M-6.5,-4.8 C-2.5,-13.2 9,-14 14,-3.2" fill="none" stroke="#F4F6FC" stroke-width="2.8" stroke-linecap="round" transform="rotate(' + a + ')"/>';
        }).join('') +
        [0, 60, 120, 180, 240, 300].map(function (a) {
          return '<path d="M-6.5,-4.8 C-2.5,-13.2 9,-14 14,-3.2" fill="none" stroke="#555E70" stroke-width="1.2" stroke-linecap="round" transform="rotate(' + a + ')"/>';
        }).join('') +
      '</g>' +
    '</svg>';
  }

  function oversizedCheckSvg(checked) {
    // Recessed square checkbox with bold slightly calligraphic checkmark extending past top-right corner (1:1 to d6_zoom_details.png)
    return '<svg viewBox="0 0 28 28" width="26" height="26" style="overflow:visible;">' +
      '<rect x="1.5" y="4.5" width="21" height="21" rx="1.5" fill="#F8F9FC" stroke="#8590A4" stroke-width="1.1"/>' +
      (checked ? '<path d="M5.5,14.5 Q8.8,17.5 11.2,22.2 Q16.5,10.5 26.8,0.8" fill="none" stroke="#3F4654" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' : '') +
    '</svg>';
  }

  function conveyorArrowIcon() {
    // Rounded symmetrical vertical cop inside L-shaped left/bottom carrier bracket + bold dark right arrow (1:1 to d6_zoom_bottom.png)
    return '<svg viewBox="0 0 46 42" width="42" height="38" style="overflow:visible;">' +
      '<path d="M10,8 V35 H26" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="M17.5,2.5 H20.5 V10 L25.5,16 V28 L20.5,33.5 H17.5 L12.5,28 V16 L17.5,10 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<path d="M10,8 V35 H26" fill="none" stroke="#263142" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="M17.5,2.5 H20.5 V10 L25.5,16 V28 L20.5,33.5 H17.5 L12.5,28 V16 L17.5,10 Z" fill="#EDF0F7" stroke="#2B3648" stroke-width="1.15" stroke-linejoin="round"/>' +
      '<line x1="21" y1="21" x2="34" y2="21" stroke="#242B38" stroke-width="3.1"/>' +
      '<polygon points="31.5,15.5 40.5,21 31.5,26.5" fill="#242B38"/>' +
    '</svg>';
  }

  function checkCircleIcon(size, bg) {
    const s = size || 18;
    const c = bg || '#2FB822';
    return '<svg viewBox="0 0 22 22" width="' + s + '" height="' + s + '"><circle cx="11" cy="11" r="10" fill="' + c + '" stroke="#1B6D14" stroke-width="0.9"/><polyline points="6,11.5 9.5,15 16.2,7.5" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function crossCircleIcon(size) {
    const s = size || 18;
    return '<svg viewBox="0 0 22 22" width="' + s + '" height="' + s + '"><circle cx="11" cy="11" r="9.5" fill="#F4F6FA" stroke="#B82A2E" stroke-width="1.3"/><path d="M7,7 L15,15 M15,7 L7,15" stroke="#D1282C" stroke-width="2.6" stroke-linecap="round"/></svg>';
  }

  function bareCrossIcon(size) {
    const s = size || 16;
    return '<svg viewBox="0 0 20 20" width="' + s + '" height="' + s + '"><path d="M4.5,4.5 L15.5,15.5 M15.5,4.5 L4.5,15.5" stroke="#D9282E" stroke-width="2.6" stroke-linecap="round"/></svg>';
  }

  function bareCheckIcon(size) {
    const s = size || 16;
    return '<svg viewBox="0 0 20 20" width="' + s + '" height="' + s + '"><polyline points="3.5,10.5 8,15 16.5,5.5" fill="none" stroke="#7ED44A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function wrenchLedBtnIcon() {
    return '<svg viewBox="0 0 78 28" width="76" height="26">' +
      '<rect x="6" y="8" width="16" height="12" rx="1.5" fill="#DCE0EA" stroke="#9AA3B5" stroke-width="1"/>' +
      '<rect x="9" y="10" width="10" height="8" rx="1" fill="#E8ECF4"/>' +
      '<path d="M51 5 A6 6 0 0 0 43.8 13.6 L36.2 21.2 A2.3 2.3 0 0 0 39.5 24.5 L47.1 16.9 A6 6 0 0 0 55.7 9.7 L52.3 13.1 L47.6 8.4 Z" fill="#B52B2E" stroke="#5A1416" stroke-width="1" stroke-linejoin="round"/>' +
    '</svg>';
  }

  function s9BadgeIcon(idx) {
    if (idx === 0) {
      // Operator: dark hair/cap, warm skin face, GREEN collared shirt (1:1 to s9_ref_badges.png)
      return '<svg viewBox="0 0 32 34" width="30" height="32">' +
        '<path d="M6 31 C6 22 10 19 16 19 C22 19 26 22 26 31 Z" fill="#5CB858" stroke="#2D6A2A" stroke-width="1.1"/>' +
        '<path d="M12.5 19 L16 24 L19.5 19" fill="#E6F5E4" stroke="#2D6A2A" stroke-width="0.9"/>' +
        '<circle cx="16" cy="12" r="5.5" fill="#E69E7E" stroke="#5C3B2E" stroke-width="1"/>' +
        '<path d="M10 11 C10 5.5 13 3.5 16 3.5 C20 3.5 22 6 22 11 L20 9.5 C17 7.5 13 7.5 10 11 Z" fill="#323846" stroke="#1E222B" stroke-width="0.8"/>' +
      '</svg>';
    }
    if (idx === 1) {
      // 3D bevelled rectangular silver button with glowing cyan-blue LED square + large green check circle
      return '<svg viewBox="0 0 68 34" width="66" height="32">' +
        '<defs><linearGradient id="s9BtnBg" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#F6F7FB"/><stop offset="68%" stop-color="#E4E7F0"/><stop offset="100%" stop-color="#C8CEDE"/>' +
        '</linearGradient></defs>' +
        '<rect x="1.5" y="1.5" width="65" height="31" rx="3" fill="url(#s9BtnBg)" stroke="#4D5566" stroke-width="1.2"/>' +
        '<rect x="12" y="11" width="13" height="11" rx="1.5" fill="#6ED8F8" stroke="#3094B8" stroke-width="1"/>' +
        '<rect x="14.5" y="13" width="8" height="4" rx="0.8" fill="#B8F0FF" opacity="0.75"/>' +
        '<circle cx="46" cy="17" r="10.5" fill="#46B828" stroke="#226812" stroke-width="0.9"/>' +
        '<polyline points="40.8,17.2 44.5,20.8 51.5,12.8" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>';
    }
    if (idx === 2) {
      // Slim light-gray cop with 3D brown curved arrow sweeping RIGHT -> LEFT across front
      return '<svg viewBox="0 0 32 34" width="30" height="32">' +
        '<path d="M18.5 14 C26 13.5 26 19.5 20 20.5" fill="none" stroke="#3F1E1A" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M14.5 3 H17.5 V10 L20.5 15 V27 L17.5 31 H14.5 L11.5 27 V15 L14.5 10 Z" fill="#E6E9F0" stroke="#3B4252" stroke-width="1.15" stroke-linejoin="round"/>' +
        '<path d="M23 18 C21 19.8 16 20.5 11.5 19.8" fill="none" stroke="#4D241E" stroke-width="2.7" stroke-linecap="round"/>' +
        '<polygon points="12.5,16 6.5,19.6 12.5,23" fill="#3F1E1A"/>' +
      '</svg>';
    }
    if (idx === 3) {
      // Doffer: slim vertical tube/cop with dark curved arrow arching UP-RIGHT (↱)
      return '<svg viewBox="0 0 32 34" width="30" height="32">' +
        '<path d="M10.5 5 H13.5 L16 12 V27 L13.5 31 H10.5 L8 27 V12 Z" fill="#E6E9F0" stroke="#3B4252" stroke-width="1.15" stroke-linejoin="round"/>' +
        '<path d="M12 21 V11 Q12 7 17 7 H21" fill="none" stroke="#303642" stroke-width="2" stroke-linecap="round"/>' +
        '<polygon points="19,3.5 26,7 19,10.5" fill="#303642"/>' +
      '</svg>';
    }
    // 4: Crisp slim blue Sigma Σ
    return '<svg viewBox="0 0 28 32" width="26" height="30"><polyline points="21,6 7,6 15.5,16 7,26 21,26" fill="none" stroke="#4C82D4" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  }

  function s9ModeBtnIcon(auto) {
    // Matches bottom-left button in s9_ref_machine.png: cyan LED + circle I + dot ring + mini horizontal machine
    return '<svg viewBox="0 0 96 32" width="92" height="30">' +
      '<rect x="6" y="10" width="14" height="12" rx="1.5" fill="' + (auto ? '#6ED8F8' : '#CED4E2') + '" stroke="' + (auto ? '#2E8FB0' : '#7D8699') + '" stroke-width="1"/>' +
      '<circle cx="32" cy="17" r="9.5" fill="#F2F4F9" stroke="#3C4454" stroke-width="1.2"/>' +
      '<line x1="32" y1="12" x2="32" y2="22" stroke="#2D3442" stroke-width="2.2" stroke-linecap="round"/>' +
      // Upper-right small dark dot in ring
      '<circle cx="52" cy="10" r="6" fill="#E8EBF2" stroke="#495264" stroke-width="1"/>' +
      '<circle cx="52" cy="10" r="3" fill="#2B303C"/>' +
      // Lower-right mini horizontal spinning machine icon
      '<rect x="62" y="19" width="28" height="8" rx="1" fill="#CFD5E4" stroke="#4D576B" stroke-width="0.9"/>' +
      '<line x1="65" y1="23" x2="87" y2="23" stroke="#5378B8" stroke-width="1.4" stroke-dasharray="2.5,1.5"/>' +
      '<rect x="62" y="16" width="5" height="3" fill="#7D8BA6"/>' +
      '<rect x="85" y="16" width="5" height="3" fill="#7D8BA6"/>' +
    '</svg>';
  }

  // ===== D2: 8 REAL PROCESS STEP TILES (1:1 to d2_ref_left3_full.png & d2_ref_bot5.png) =====
  function renderD2StopTileSvg(idx) {
    const miniFrame = function (copsUp) {
      const cy = copsUp ? 12 : 48;
      return '<g transform="translate(114,4)">' +
        '<rect x="16" y="4" width="6" height="62" fill="#E3E8F4" stroke="#263042" stroke-width="1"/>' +
        '<line x1="11" y1="6" x2="11" y2="34" stroke="#2E384B" stroke-width="1.1"/>' +
        '<line x1="7" y1="10" x2="7" y2="35" stroke="#2E384B" stroke-width="1"/>' +
        '<line x1="27" y1="6" x2="27" y2="34" stroke="#2E384B" stroke-width="1.1"/>' +
        '<line x1="31" y1="10" x2="31" y2="35" stroke="#2E384B" stroke-width="1"/>' +
        '<line x1="14" y1="4" x2="24" y2="4" stroke="#263042" stroke-width="1.1"/>' +
        '<polygon points="16,30 6,35 4,32 7,40 12,40 16,36" fill="#DCE3F2" stroke="#263042" stroke-width="0.9" stroke-linejoin="round"/>' +
        '<polygon points="22,30 32,35 34,32 31,40 26,40 22,36" fill="#DCE3F2" stroke="#263042" stroke-width="0.9" stroke-linejoin="round"/>' +
        // Lower pins
        '<line x1="13" y1="46" x2="13" y2="66" stroke="#263042" stroke-width="1"/>' +
        '<line x1="25" y1="46" x2="25" y2="66" stroke="#263042" stroke-width="1"/>' +
        '<line x1="3" y1="66" x2="35" y2="66" stroke="#263042" stroke-width="1.5"/>' +
        // 2 slim vivid-blue conical cops (upper for tiles 0..2, lower for tiles 3..7)
        '<polygon points="8.5,' + cy + ' 11,' + (cy + 5) + ' 11,' + (cy + 18) + ' 6,' + (cy + 18) + ' 6,' + (cy + 5) + '" fill="#3A86CC" stroke="#1E4168" stroke-width="0.7"/>' +
        '<polygon points="29.5,' + cy + ' 32,' + (cy + 5) + ' 32,' + (cy + 18) + ' 27,' + (cy + 18) + ' 27,' + (cy + 5) + '" fill="#3A86CC" stroke="#1E4168" stroke-width="0.7"/>' +
      '</g>';
    };

    const armLeft = function (x, y, h, tilt) {
      return '<g transform="rotate(' + (tilt || 0) + ',' + x + ',' + (y + h) + ')">' +
        '<rect x="' + (x - 2.5) + '" y="' + (y + 10) + '" width="5" height="' + (h - 10) + '" fill="#E4E9F4" stroke="#2D3648" stroke-width="1"/>' +
        '<path d="M' + (x - 6) + ',' + (y + 2) + ' H' + (x + 11) + ' L' + (x + 14) + ',' + (y + 8) + ' H' + (x + 4) + ' V' + (y + 16) + ' H' + (x - 4) + ' Z" fill="#CBD4E6" stroke="#263042" stroke-width="1" stroke-linejoin="round"/>' +
      '</g>';
    };
    const armRight = function (x, y, h, tilt) {
      return '<g transform="rotate(' + (tilt || 0) + ',' + x + ',' + (y + h) + ')">' +
        '<rect x="' + (x - 2.5) + '" y="' + (y + 10) + '" width="5" height="' + (h - 10) + '" fill="#E4E9F4" stroke="#2D3648" stroke-width="1"/>' +
        '<path d="M' + (x + 6) + ',' + (y + 2) + ' H' + (x - 11) + ' L' + (x - 14) + ',' + (y + 8) + ' H' + (x - 4) + ' V' + (y + 16) + ' H' + (x + 4) + ' Z" fill="#CBD4E6" stroke="#263042" stroke-width="1" stroke-linejoin="round"/>' +
      '</g>';
    };

    if (idx === 0) {
      // Short upright inward-facing grippers + 2 curved OUTWARD arrows above (copsUp)
      return '<svg viewBox="0 0 156 76" width="152" height="74">' +
        '<path d="M38,16 Q22,15 11,24" fill="none" stroke="#364256" stroke-width="1.15"/>' +
        '<polyline points="17,24.5 10.5,24.5 13.5,19" fill="none" stroke="#364256" stroke-width="1.15" stroke-linejoin="round"/>' +
        '<path d="M62,16 Q78,15 89,24" fill="none" stroke="#364256" stroke-width="1.15"/>' +
        '<polyline points="83,24.5 89.5,24.5 86.5,19" fill="none" stroke="#364256" stroke-width="1.15" stroke-linejoin="round"/>' +
        armLeft(33, 44, 28, 0) + armRight(67, 44, 28, 0) +
        miniFrame(true) + '</svg>';
    }
    if (idx === 1) {
      // Outward-tilted arms + straight UP arrow (copsUp)
      return '<svg viewBox="0 0 156 76" width="152" height="74">' +
        '<line x1="50" y1="36" x2="50" y2="11" stroke="#364256" stroke-width="1.15"/>' +
        '<polyline points="45.5,16.5 50,10 54.5,16.5" fill="none" stroke="#364256" stroke-width="1.15" stroke-linejoin="round"/>' +
        armLeft(28, 36, 36, -16) + armRight(72, 36, 36, 16) +
        miniFrame(true) + '</svg>';
    }
    if (idx === 2) {
      // Tall posts holding 2 full light-blue tapered cops + small outward-down arrows (copsUp)
      return '<svg viewBox="0 0 156 76" width="152" height="74">' +
        '<path d="M22,38 Q13,40 8,45" fill="none" stroke="#364256" stroke-width="1.05"/>' +
        '<polyline points="12.5,45.5 7.5,45.5 10,41" fill="none" stroke="#364256" stroke-width="1.05" stroke-linejoin="round"/>' +
        '<path d="M78,38 Q87,40 92,45" fill="none" stroke="#364256" stroke-width="1.05"/>' +
        '<polyline points="87.5,45.5 92.5,45.5 90,41" fill="none" stroke="#364256" stroke-width="1.05" stroke-linejoin="round"/>' +
        armLeft(27, 8, 64, 0) + armRight(73, 8, 64, 0) +
        '<polygon points="40,17 44,24 44,49 40,54 36,49 36,24" fill="#A8CEF2" stroke="#315A8A" stroke-width="0.9"/>' +
        '<polygon points="60,17 64,24 64,49 60,54 56,49 56,24" fill="#A8CEF2" stroke="#315A8A" stroke-width="0.9"/>' +
        miniFrame(true) + '</svg>';
    }
    if (idx === 3) {
      // Low upright grippers holding tops of 2 light-blue cops + straight UP arrow (copsDown)
      return '<svg viewBox="0 0 156 76" width="152" height="74">' +
        '<line x1="50" y1="42" x2="50" y2="17" stroke="#364256" stroke-width="1.15"/>' +
        '<polyline points="45.5,22.5 50,16 54.5,22.5" fill="none" stroke="#364256" stroke-width="1.15" stroke-linejoin="round"/>' +
        '<polygon points="41,53 44.5,60 44.5,72 37.5,72 37.5,60" fill="#A8CEF2" stroke="#315A8A" stroke-width="0.9"/>' +
        '<polygon points="59,53 62.5,60 62.5,72 55.5,72 55.5,60" fill="#A8CEF2" stroke="#315A8A" stroke-width="0.9"/>' +
        armLeft(31, 46, 26, 0) + armRight(69, 46, 26, 0) +
        miniFrame(false) + '</svg>';
    }
    if (idx === 4) {
      // BobbinTray transfer: dark top clamping bar + 3 dark teal-blue full cops alternating with 2 empty pins + right arrow to |
      return '<svg viewBox="0 0 156 76" width="152" height="74">' +
        '<rect x="6" y="18" width="76" height="4" fill="#1F2530"/>' +
        '<rect x="12" y="22" width="6" height="3" fill="#1F2530"/>' +
        '<rect x="41" y="22" width="6" height="3" fill="#1F2530"/>' +
        '<rect x="70" y="22" width="6" height="3" fill="#1F2530"/>' +
        // 3 dark teal-blue full cops
        '<polygon points="15,28 19,38 19,61 15,66 11,61 11,38" fill="#3B728C" stroke="#1E3F50" stroke-width="0.8"/>' +
        '<polygon points="44,28 48,38 48,61 44,66 40,61 40,38" fill="#3B728C" stroke="#1E3F50" stroke-width="0.8"/>' +
        '<polygon points="73,28 77,38 77,61 73,66 69,61 69,38" fill="#3B728C" stroke="#1E3F50" stroke-width="0.8"/>' +
        // 2 empty vertical pins alternating between cops
        '<rect x="28.5" y="34" width="2.2" height="32" fill="#4D70A1"/>' +
        '<rect x="57.5" y="34" width="2.2" height="32" fill="#4D70A1"/>' +
        // Dark bottom tray rail with pads
        '<rect x="6" y="66" width="76" height="4" fill="#1F2530"/>' +
        '<rect x="10" y="63" width="10" height="3" fill="#1F2530"/>' +
        '<rect x="39" y="63" width="10" height="3" fill="#1F2530"/>' +
        '<rect x="68" y="63" width="10" height="3" fill="#1F2530"/>' +
        // Right arrow pointing to vertical bar |
        '<line x1="84" y1="45" x2="100" y2="45" stroke="#364256" stroke-width="1.2"/>' +
        '<polyline points="95.5,41 101,45 95.5,49" fill="none" stroke="#364256" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<line x1="104.5" y1="33" x2="104.5" y2="57" stroke="#364256" stroke-width="1.1"/>' +
        miniFrame(false) + '</svg>';
    }
    if (idx === 5) {
      // Short upright grippers holding 2 thin pale-blue empty tubes + 2 curved OUTWARD arrows above (copsDown)
      return '<svg viewBox="0 0 156 76" width="152" height="74">' +
        '<path d="M29,28 Q17,28 10,36" fill="none" stroke="#364256" stroke-width="1.1"/>' +
        '<polyline points="15.5,36 9.5,36.5 11.5,31" fill="none" stroke="#364256" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<path d="M71,28 Q83,28 90,36" fill="none" stroke="#364256" stroke-width="1.1"/>' +
        '<polyline points="84.5,36 90.5,36.5 88.5,31" fill="none" stroke="#364256" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<rect x="39.5" y="49" width="3.5" height="23" fill="#B6D4F2" stroke="#3E6A99" stroke-width="0.7"/>' +
        '<rect x="57" y="49" width="3.5" height="23" fill="#B6D4F2" stroke="#3E6A99" stroke-width="0.7"/>' +
        armLeft(31, 41, 31, 0) + armRight(69, 41, 31, 0) +
        miniFrame(false) + '</svg>';
    }
    if (idx === 6) {
      // Tall vertical posts raised to top with EMPTY grippers + small outward-down arrows (copsDown)
      return '<svg viewBox="0 0 156 76" width="152" height="74">' +
        '<path d="M22,38 Q13,40 8,45" fill="none" stroke="#364256" stroke-width="1.05"/>' +
        '<polyline points="12.5,45.5 7.5,45.5 10,41" fill="none" stroke="#364256" stroke-width="1.05" stroke-linejoin="round"/>' +
        '<path d="M78,38 Q87,40 92,45" fill="none" stroke="#364256" stroke-width="1.05"/>' +
        '<polyline points="87.5,45.5 92.5,45.5 90,41" fill="none" stroke="#364256" stroke-width="1.05" stroke-linejoin="round"/>' +
        armLeft(27, 8, 64, 0) + armRight(73, 8, 64, 0) +
        miniFrame(false) + '</svg>';
    }
    // 7: Outward-tilted arms + 2 curved INWARD arrows above (copsDown)
    return '<svg viewBox="0 0 156 76" width="152" height="74">' +
      '<path d="M12,24 Q24,14 39,16" fill="none" stroke="#364256" stroke-width="1.15"/>' +
      '<polyline points="34,12 40,16 33.5,19.5" fill="none" stroke="#364256" stroke-width="1.15" stroke-linejoin="round"/>' +
      '<path d="M88,24 Q76,14 61,16" fill="none" stroke="#364256" stroke-width="1.15"/>' +
      '<polyline points="66,12 60,16 66.5,19.5" fill="none" stroke="#364256" stroke-width="1.15" stroke-linejoin="round"/>' +
      armLeft(28, 36, 36, -16) + armRight(72, 36, 36, 16) +
      miniFrame(false) + '</svg>';
  }

  // ===== C2: 10 CONVEYOR PARAMETER VECTOR ICONS (1:1 to c2_ref_err/bot/right.png) =====
  function renderC2Icon(kind) {
    const miniClock = function (cx, cy, r) {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 1.4) + '" fill="#F5F7FC"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFFFFF" stroke="#4D7EC8" stroke-width="1.3"/>' +
        '<line x1="' + cx + '" y1="' + (cy - r + 1.2) + '" x2="' + cx + '" y2="' + (cy - r + 3.2) + '" stroke="#4D7EC8" stroke-width="0.9"/>' +
        '<line x1="' + cx + '" y1="' + (cy + r - 3.2) + '" x2="' + cx + '" y2="' + (cy + r - 1.2) + '" stroke="#4D7EC8" stroke-width="0.9"/>' +
        '<line x1="' + (cx - r + 1.2) + '" y1="' + cy + '" x2="' + (cx - r + 3.2) + '" y2="' + cy + '" stroke="#4D7EC8" stroke-width="0.9"/>' +
        '<line x1="' + (cx + r - 3.2) + '" y1="' + cy + '" x2="' + (cx + r - 1.2) + '" y2="' + cy + '" stroke="#4D7EC8" stroke-width="0.9"/>' +
        '<polyline points="' + cx + ',' + (cy - r * 0.62) + ' ' + cx + ',' + cy + ' ' + (cx + r * 0.56) + ',' + cy + '" fill="none" stroke="#2D5AA8" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>';
    };

    // Detailed EasySpin blue-framed hourglass with sand pile
    const hourglass = function (cx, y) {
      return '<g transform="translate(' + cx + ',' + y + ')">' +
        // Curved glass body (top + bottom bulbs)
        '<path d="M-9.5,2 C-9.5,11 -4.5,15 -1.4,18 C-4.5,21 -9.5,25 -9.5,34 H9.5 C9.5,25 4.5,21 1.4,18 C4.5,15 9.5,11 9.5,2 Z" fill="#F2F6FC" stroke="#4D7CC8" stroke-width="1.35" stroke-linejoin="round"/>' +
        // Pale blue upper sand residue + lower settled sand cone
        '<path d="M-6.2,9.5 C-3,13 -1.2,15 0,17 C1.2,15 3,13 6.2,9.5 Z" fill="#9EC1EE" opacity="0.55"/>' +
        '<path d="M-7.8,33.2 Q0,24.5 7.8,33.2 Z" fill="#7CA7E4"/>' +
        '<line x1="0" y1="18" x2="0" y2="27" stroke="#6E9CE0" stroke-width="1.1"/>' +
        // Wide flared blue top & bottom caps
        '<rect x="-12" y="0" width="24" height="2.8" rx="1" fill="#5D8AD4" stroke="#2C5699" stroke-width="0.7"/>' +
        '<rect x="-12" y="33.2" width="24" height="2.8" rx="1" fill="#5D8AD4" stroke="#2C5699" stroke-width="0.7"/>' +
      '</g>';
    };

    // Tiny orbital dual-dot rotation indicator seen on C2 icons
    const spinDots = function (cx, cy) {
      return '<g transform="translate(' + cx + ',' + cy + ')">' +
        '<ellipse cx="0" cy="0" rx="6.2" ry="3.8" fill="none" stroke="#8592AC" stroke-width="0.9"/>' +
        '<polygon points="-7.6,-0.5 -5.2,-2.2 -4.6,1.2" fill="#2A3242"/>' +
        '<polygon points="7.6,0.5 5.2,2.2 4.6,-1.2" fill="#2A3242"/>' +
      '</g>';
    };

    // 4-notch scalloped rotary feed plate (star disk)
    const feedPlate = function (cx, cy, r) {
      const n = r * 0.46;
      const w = r * 0.24;
      return '<g transform="translate(' + cx + ',' + cy + ')">' +
        '<path d="M' + (-w).toFixed(1) + ',' + (-r).toFixed(1) +
        ' A' + r + ',' + r + ' 0 0 0 ' + (-r).toFixed(1) + ',' + (-w).toFixed(1) +
        ' L' + (-r + n).toFixed(1) + ',' + (-w).toFixed(1) +
        ' L' + (-r + n).toFixed(1) + ',' + w.toFixed(1) +
        ' L' + (-r).toFixed(1) + ',' + w.toFixed(1) +
        ' A' + r + ',' + r + ' 0 0 0 ' + (-w).toFixed(1) + ',' + r.toFixed(1) +
        ' L' + (-w).toFixed(1) + ',' + (r - n).toFixed(1) +
        ' L' + w.toFixed(1) + ',' + (r - n).toFixed(1) +
        ' L' + w.toFixed(1) + ',' + r.toFixed(1) +
        ' A' + r + ',' + r + ' 0 0 0 ' + r.toFixed(1) + ',' + w.toFixed(1) +
        ' L' + (r - n).toFixed(1) + ',' + w.toFixed(1) +
        ' L' + (r - n).toFixed(1) + ',' + (-w).toFixed(1) +
        ' L' + r.toFixed(1) + ',' + (-w).toFixed(1) +
        ' A' + r + ',' + r + ' 0 0 0 ' + w.toFixed(1) + ',' + (-r).toFixed(1) +
        ' L' + w.toFixed(1) + ',' + (-r + n).toFixed(1) +
        ' L' + (-w).toFixed(1) + ',' + (-r + n).toFixed(1) +
        ' Z" fill="#F0F2F8" stroke="#4D5668" stroke-width="1.0" stroke-linejoin="round"/>' +
        '<circle cx="0" cy="0" r="1.4" fill="#323A4A"/>' +
      '</g>';
    };

    // Miniature striated conical cop on peg base
    const miniCop = function (cx, yTop, h, idSuffix) {
      const yBot = yTop + h;
      const ySh = yTop + h * 0.28;
      const yTp = yBot - h * 0.24;
      const poly = 'M' + (cx - 2.4) + ',' + (yTop + 4) + ' L' + (cx + 2.4) + ',' + (yTop + 4) +
        ' L' + (cx + 5.8) + ',' + ySh + ' L' + (cx + 4.8) + ',' + yTp + ' L' + (cx + 2.8) + ',' + yBot +
        ' L' + (cx - 2.8) + ',' + yBot + ' L' + (cx - 4.8) + ',' + yTp + ' L' + (cx - 5.8) + ',' + ySh + ' Z';
      let lines = '';
      for (let sy = yTop + 6; sy < yBot; sy += 2.2) {
        lines += '<line x1="' + (cx - 6.5) + '" y1="' + sy.toFixed(1) + '" x2="' + (cx + 6.5) + '" y2="' + sy.toFixed(1) + '" stroke="#5D6880" stroke-width="0.9"/>';
      }
      const cid = 'c2Cop_' + idSuffix;
      return '<defs><clipPath id="' + cid + '"><path d="' + poly + '"/></clipPath></defs>' +
        '<rect x="' + (cx - 2.4) + '" y="' + yTop + '" width="4.8" height="4.5" fill="#C4CCE0" stroke="#465166" stroke-width="0.7"/>' +
        '<path d="' + poly + '" fill="#DDE3F0"/>' +
        '<g clip-path="url(#' + cid + ')">' + lines + '</g>' +
        '<path d="' + poly + '" fill="none" stroke="#465166" stroke-width="0.85"/>' +
        '<rect x="' + (cx - 9.5) + '" y="' + yBot + '" width="19" height="3" fill="#EEF1F8" stroke="#364052" stroke-width="0.85"/>';
    };

    // Slim periwinkle-blue empty tube on peg base
    const miniTube = function (cx, yTop, h) {
      return '<rect x="' + (cx - 2.5) + '" y="' + yTop + '" width="5" height="' + h + '" rx="1" fill="#8CB6F2" stroke="#365D9E" stroke-width="0.85"/>' +
        '<rect x="' + (cx - 10) + '" y="' + (yTop + h) + '" width="20" height="3" fill="#EEF1F8" stroke="#364052" stroke-width="0.85"/>';
    };

    // Fat arrow helper
    const hArrow = function (x, y, dir, fill, stroke, len) {
      const L = len || 14;
      if (dir === 'right') {
        return '<path d="M' + x + ',' + (y - 2.6) + ' H' + (x + L - 6) + ' V' + (y - 6) + ' L' + (x + L) + ',' + y + ' L' + (x + L - 6) + ',' + (y + 6) + ' V' + (y + 2.6) + ' H' + x + ' Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="0.75" stroke-linejoin="round"/>';
      }
      return '<path d="M' + x + ',' + (y - 2.6) + ' H' + (x - L + 6) + ' V' + (y - 6) + ' L' + (x - L) + ',' + y + ' L' + (x - L + 6) + ',' + (y + 6) + ' V' + (y + 2.6) + ' H' + x + ' Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="0.75" stroke-linejoin="round"/>';
    };

    // Mini tilted elevator belt segment with cleats
    const miniBeltSeg = function (cx, cy, rot) {
      return '<g transform="translate(' + cx + ',' + cy + ') rotate(' + rot + ')">' +
        '<path d="M-2.8,-9 H-5.2 M-2.8,-3 H-5.2 M-2.8,3 H-5.2 M-2.8,9 H-5.2 M2.8,-8 H5.2 M2.8,-2 H5.2 M2.8,4 H5.2 M2.8,9 H5.2" stroke="#535D70" stroke-width="1.05" stroke-linecap="round"/>' +
        '<rect x="-2.8" y="-12" width="5.6" height="24" rx="2.5" fill="#E8ECF6" stroke="#3D4658" stroke-width="1.0"/>' +
      '</g>';
    };

    switch (kind) {
      case 'errorTimer':
        return '<svg viewBox="0 0 88 46" width="84" height="44">' +
          miniClock(22, 22, 13.5) +
          '<path d="M60,6 L41,39 H79 Z" fill="#FBF5EE" stroke="#525866" stroke-width="2.6" stroke-linejoin="round"/>' +
          '<rect x="58.2" y="15.5" width="3.6" height="12.5" rx="1" fill="#2A303C"/>' +
          '<circle cx="60" cy="32.5" r="2.1" fill="#2A303C"/>' +
        '</svg>';
      case 'tubeSettling':
        return '<svg viewBox="0 0 112 58" width="106" height="55">' +
          miniCop(38, 8, 41, 'ts') +
          hArrow(33, 27, 'left', '#6EA0EE', '#3B6CB8', 16) +
          hArrow(43, 27, 'right', '#6EA0EE', '#3B6CB8', 16) +
          '<line x1="20" y1="53.5" x2="56" y2="53.5" stroke="#2D3544" stroke-width="1.5"/>' +
          miniClock(82, 22, 13.5) +
        '</svg>';
      case 'loadTransfer':
        return '<svg viewBox="0 0 112 58" width="106" height="55">' +
          miniCop(34, 8, 41, 'lt') +
          hArrow(25, 29, 'right', '#6EA0EE', '#3B6CB8', 25) +
          '<line x1="12" y1="53.5" x2="66" y2="53.5" stroke="#2D3544" stroke-width="1.5"/>' +
          miniClock(82, 22, 13.5) +
        '</svg>';
      case 'pauseLoad':
        return '<svg viewBox="0 0 116 88" width="110" height="83">' +
          miniTube(30, 2, 35) +
          hArrow(40, 17, 'left', '#687082', '#2E3646', 24) +
          spinDots(44, 30) +
          hourglass(45, 48) +
          miniTube(82, 24, 35) +
          hArrow(92, 39, 'left', '#687082', '#2E3646', 24) +
          spinDots(96, 52) +
        '</svg>';
      case 'pauseCop':
        return '<svg viewBox="0 0 116 88" width="110" height="83">' +
          miniCop(25, 2, 35, 'pc1') +
          hArrow(14, 19, 'right', '#687082', '#2E3646', 26) +
          spinDots(42, 30) +
          hourglass(45, 48) +
          miniCop(76, 24, 35, 'pc2') +
          hArrow(65, 41, 'right', '#687082', '#2E3646', 26) +
          spinDots(94, 52) +
        '</svg>';
      case 'feedPlateDelay':
        return '<svg viewBox="0 0 76 44" width="72" height="42">' +
          miniClock(17, 16, 11.5) +
          spinDots(25, 34) +
          feedPlate(54, 24, 13) +
        '</svg>';
      case 'copTrolley':
        return renderElevatorGraphic(null, 92);
      case 'feedPlatePause':
        return '<svg viewBox="0 0 86 58" width="82" height="55">' +
          feedPlate(16, 15, 12.5) +
          spinDots(16, 37) +
          hourglass(42, 16) +
          spinDots(69, 17) +
          feedPlate(69, 40, 12.5) +
        '</svg>';
      case 'elevatorPause':
        return '<svg viewBox="0 0 86 58" width="82" height="55">' +
          miniBeltSeg(18, 15, 32) +
          spinDots(16, 36) +
          hourglass(42, 16) +
          spinDots(69, 17) +
          miniBeltSeg(69, 40, 32) +
        '</svg>';
      case 'feedTubes':
        return '<svg viewBox="0 0 82 42" width="78" height="40">' +
          // Empty peg rack left
          '<line x1="12" y1="32" x2="34" y2="32" stroke="#465166" stroke-width="1.4"/>' +
          '<line x1="14" y1="27" x2="14" y2="32" stroke="#465166" stroke-width="1.1"/>' +
          '<line x1="21" y1="27" x2="21" y2="32" stroke="#465166" stroke-width="1.1"/>' +
          '<line x1="28" y1="27" x2="28" y2="32" stroke="#465166" stroke-width="1.1"/>' +
          // Mini inclined elevator belt rising up-right
          miniBeltSeg(44, 21, 30) +
          '<path d="M47,10 L51,8 L50,13" fill="none" stroke="#4D78C2" stroke-width="1.2" stroke-linejoin="round"/>' +
          // Tube hopper bin right
          '<rect x="55" y="21" width="16" height="11" fill="#DCE3F2" stroke="#465166" stroke-width="1.1"/>' +
          '<line x1="58" y1="22.5" x2="58" y2="31" stroke="#6E7B96" stroke-width="1.4" stroke-dasharray="2,1.5"/>' +
          '<line x1="62" y1="22.5" x2="62" y2="31" stroke="#6E7B96" stroke-width="1.4" stroke-dasharray="2,1.5"/>' +
          '<line x1="66" y1="22.5" x2="66" y2="31" stroke="#6E7B96" stroke-width="1.4" stroke-dasharray="2,1.5"/>' +
        '</svg>';
      default:
        return '';
    }
  }

  // ===== S7: Isometric 3-Roller Drafting & 4-Spindle Schematic (Exact 1:1 to s7_ref_draft_full.png) =====
  function renderDraftTwistGraphic() {
    const rollerGrooves = function (x0, y0, dx, dy, count) {
      let s = '';
      for (let i = 0; i < count; i++) {
        const t = i / count;
        const bx = x0 + dx * t;
        const by = y0 + dy * t;
        s += '<line x1="' + bx.toFixed(1) + '" y1="' + (by - 5).toFixed(1) + '" x2="' + (bx + 5).toFixed(1) + '" y2="' + (by + 7).toFixed(1) + '" stroke="#656D7E" stroke-width="0.9"/>';
      }
      return s;
    };
    return '' +
      '<svg viewBox="0 0 250 112" width="248" height="108">' +
      '<defs>' +
        '<linearGradient id="s7RollGrad" x1="0" y1="0" x2="0.4" y2="1">' +
          '<stop offset="0%" stop-color="#D2D6E2"/>' +
          '<stop offset="45%" stop-color="#F6F7FA"/>' +
          '<stop offset="100%" stop-color="#9BA3B5"/>' +
        '</linearGradient>' +
        '<linearGradient id="s7BeltGrad" x1="0" y1="0" x2="1" y2="0.3">' +
          '<stop offset="0%" stop-color="#565B68"/>' +
          '<stop offset="50%" stop-color="#767C8C"/>' +
          '<stop offset="100%" stop-color="#484D5A"/>' +
        '</linearGradient>' +
      '</defs>' +

      // ---- ROLLER 1 (Top-left, sloping UP-RIGHT ↗, lime-green core + green curved arrow) ----
      '<path d="M29,12 L68,2 L75,18 L36,28 Z" fill="url(#s7RollGrad)" stroke="#484F5E" stroke-width="1"/>' +
      rollerGrooves(36, 17, 15, -4, 4) +
      '<ellipse cx="32" cy="20" rx="8.5" ry="9" fill="#F0F2F7" stroke="#3D4350" stroke-width="1.1"/>' +
      '<circle cx="32" cy="20" r="4.8" fill="#8AE828" stroke="#3E8214" stroke-width="0.9"/>' +
      // Curved lime-green arrow sweeping counter-clockwise around bottom-left
      '<path d="M35 33 A15 15 0 0 1 17 17" fill="none" stroke="#62D424" stroke-width="2.2" stroke-linecap="round"/>' +
      '<polygon points="13.5,20 17.5,10 21.5,20" fill="#62D424"/>' +

      // ---- ROLLER 2 (Middle, sloping UP-RIGHT ↗ into dark rubber apron) ----
      '<path d="M51,54 L94,30 L103,46 L60,70 Z" fill="url(#s7RollGrad)" stroke="#484F5E" stroke-width="1"/>' +
      rollerGrooves(58, 57, 16, -9, 5) +
      '<ellipse cx="55" cy="62" rx="9" ry="9.5" fill="#F0F2F7" stroke="#3D4350" stroke-width="1.1"/>' +

      // ---- ROLLER 3 (Bottom-front, sloping UP-RIGHT ↗, RED core + red curved arrow) ----
      '<path d="M68,84 L112,58 L122,74 L78,100 Z" fill="url(#s7RollGrad)" stroke="#484F5E" stroke-width="1"/>' +
      rollerGrooves(75, 86, 17, -10, 5) +
      '<ellipse cx="73" cy="92" rx="9" ry="9.5" fill="#F0F2F7" stroke="#3D4350" stroke-width="1.1"/>' +
      '<circle cx="73" cy="92" r="4.8" fill="#E62A30" stroke="#8C181C" stroke-width="0.9"/>' +
      // Curved red arrow sweeping counter-clockwise around bottom-left
      '<path d="M74 105 A15 15 0 0 1 58 88" fill="none" stroke="#DF282E" stroke-width="2.2" stroke-linecap="round"/>' +
      '<polygon points="54.5,91 58.5,81 62.5,91" fill="#DF282E"/>' +

      // ---- Dark-gray rubber drafting apron belt wrapping vertically over Roller 2 & smooth right top roller ----
      '<path d="M90,26 Q98,16 112,20 L124,25 L118,54 Q108,60 98,54 L88,40 Z" fill="url(#s7BeltGrad)" stroke="#2F3440" stroke-width="1.05"/>' +
      '<ellipse cx="94" cy="34" rx="6.5" ry="9" fill="#E6E9F2" stroke="#3C4250" stroke-width="1"/>' +
      // Lower apron belt wrap behind Roller 3
      '<path d="M108,52 L128,44 L136,64 L114,74 Z" fill="url(#s7BeltGrad)" stroke="#2F3440" stroke-width="1.05"/>' +
      // Smooth gray-lavender upper drafting top roller barrel sticking forward-right
      '<path d="M112,30 Q122,22 134,26 L142,40 Q138,52 126,54 L112,48 Z" fill="#B5BBC9" stroke="#3C4250" stroke-width="1.1"/>' +
      '<ellipse cx="129" cy="40" rx="8.5" ry="12" fill="#E4E7F0" stroke="#3C4250" stroke-width="1.05"/>' +

      // ---- RIGHT: 4 slender perspective spindles ascending cleanly along pale rail ----
      '<polygon points="154,108 248,66 248,88 154,112" fill="#C4CCD9" stroke="#6E788A" stroke-width="0.9"/>' +
      [
        { cx: 168, base: 100, top: 48 },
        { cx: 190, base: 88,  top: 36 },
        { cx: 212, base: 76,  top: 24 },
        { cx: 234, base: 64,  top: 12 }
      ].map(function (sp) {
        return '' +
          '<rect x="' + (sp.cx - 4) + '" y="' + (sp.base - 2) + '" width="8" height="9" fill="#DDE2EC" stroke="#4D5566" stroke-width="0.8"/>' +
          '<ellipse cx="' + sp.cx + '" cy="' + (sp.base - 3) + '" rx="6.8" ry="4.5" fill="#2A303C"/>' +
          '<ellipse cx="' + sp.cx + '" cy="' + (sp.base - 5.5) + '" rx="5.2" ry="2.4" fill="#70788A"/>' +
          '<rect x="' + (sp.cx - 3.2) + '" y="' + sp.top + '" width="6.4" height="' + (sp.base - sp.top - 5) + '" rx="1.2" fill="#F4F6FA" stroke="#4A5264" stroke-width="0.9"/>' +
          '<line x1="' + (sp.cx - 2.6) + '" y1="' + (sp.top + 5) + '" x2="' + (sp.cx + 2.6) + '" y2="' + (sp.top + 5) + '" stroke="#4D5566" stroke-width="0.9"/>' +
          '<line x1="' + (sp.cx + 1.1) + '" y1="' + (sp.top + 14) + '" x2="' + (sp.cx + 1.1) + '" y2="' + (sp.base - 7) + '" stroke="#658FD1" stroke-width="1.3"/>' +
          // Pale-blue 3D helical rotation arrow sweeping RIGHT across front
          '<path d="M' + (sp.cx - 9) + ' ' + (sp.top + 22) + ' A10 4.6 0 1 0 ' + (sp.cx + 9) + ' ' + (sp.top + 22) + '" fill="none" stroke="#5384CC" stroke-width="1.4"/>' +
          '<polygon points="' + (sp.cx + 7.5) + ',' + (sp.top + 19) + ' ' + (sp.cx + 11.5) + ',' + (sp.top + 23.5) + ' ' + (sp.cx + 6.5) + ',' + (sp.top + 25) + '" fill="#4272B8"/>';
      }).join('') +
      '</svg>';
  }

  function renderGearTrainDiagram() {
    // Exact 1:1 to s7_ref_gears_full.png: metallic gradients, Shaft 1 stops cleanly at far-right pulley
    return '' +
      '<svg viewBox="0 0 132 138" width="128" height="134">' +
      '<defs>' +
        '<linearGradient id="s7MetalV" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#C8CEDB"/><stop offset="45%" stop-color="#F2F4F8"/><stop offset="100%" stop-color="#B8C0D0"/>' +
        '</linearGradient>' +
        '<linearGradient id="s7YellowG" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#F5DF18"/><stop offset="45%" stop-color="#FFF96B"/><stop offset="100%" stop-color="#E6CA14"/>' +
        '</linearGradient>' +
        '<linearGradient id="s7GreenG" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#60C820"/><stop offset="45%" stop-color="#A6F558"/><stop offset="100%" stop-color="#4EB416"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Far-right vertical housing plate
      '<rect x="104" y="6" width="22" height="126" fill="url(#s7MetalV)" stroke="#5D6678" stroke-width="1"/>' +
      // Shaft 1 (stops cleanly at far-right pulley, does NOT protrude into gap!)
      '<rect x="6" y="24" width="84" height="4.5" fill="url(#s7MetalV)" stroke="#5D6678" stroke-width="0.95"/>' +
      // Shaft 2 (short intermediate coupler between yellow & green gears)
      '<rect x="46" y="54" width="24" height="4.5" fill="url(#s7MetalV)" stroke="#5D6678" stroke-width="0.95"/>' +
      // Shaft 3 (lower, stops at bottom gray gear)
      '<rect x="6" y="88" width="38" height="4.5" fill="url(#s7MetalV)" stroke="#5D6678" stroke-width="0.95"/>' +
      // Shaft 4 (bottom frame rail, full horizontal hollow bar to housing plate)
      '<rect x="6" y="114" width="98" height="4.5" fill="url(#s7MetalV)" stroke="#5D6678" stroke-width="0.95"/>' +
      // Upper gray gear on Shaft 1
      '<rect x="68" y="10" width="10" height="28" fill="url(#s7MetalV)" stroke="#4D5566" stroke-width="1"/>' +
      // Far-right pulley/gear on Shaft 1
      '<rect x="89" y="8" width="9" height="42" fill="url(#s7MetalV)" stroke="#4D5566" stroke-width="1"/>' +
      // Left intermediate YELLOW gear
      '<rect x="39" y="38" width="11" height="40" fill="url(#s7YellowG)" stroke="#5C5600" stroke-width="1"/>' +
      // Right intermediate LIME-GREEN gear (directly below upper gray gear)
      '<rect x="68" y="38" width="10" height="40" fill="url(#s7GreenG)" stroke="#245C08" stroke-width="1"/>' +
      // Bottom gray gear on Shaft 3 (directly below yellow gear)
      '<rect x="39" y="78" width="11" height="24" fill="url(#s7MetalV)" stroke="#4D5566" stroke-width="1"/>' +
      '</svg>';
  }

  // ===== S8: OptiSuction Isometric Green Duct (Exact 1:1 to s8_ref_duct_z.png) =====
  function renderOptiSuctionGraphic() {
    let topPipes = '';
    let frontNozzles = '';
    // ~20 closely-spaced solid pale-green suction flutes leaning up-left along far top ridge
    for (let i = 0; i < 20; i++) {
      const t = i / 19;
      const bx = 8 + t * 340;
      const by = 240 - t * 188;
      topPipes += '<line x1="' + bx.toFixed(1) + '" y1="' + by.toFixed(1) + '" x2="' + (bx - 16).toFixed(1) + '" y2="' + (by - 26).toFixed(1) + '" stroke="#7FA870" stroke-width="6.4" stroke-linecap="butt"/>';
      topPipes += '<line x1="' + bx.toFixed(1) + '" y1="' + by.toFixed(1) + '" x2="' + (bx - 16).toFixed(1) + '" y2="' + (by - 26).toFixed(1) + '" stroke="#C2EBA8" stroke-width="4.4" stroke-linecap="butt"/>';
    }
    // ~17 straight tapered white suction cone spouts emerging diagonally from dark oval ports along front bevel
    for (let i = 0; i < 17; i++) {
      const t = i / 16;
      const bx = 112 + t * 290;
      const by = 250 - t * 172;
      const tx = bx + 13;
      const ty = by - 9;
      frontNozzles +=
        '<ellipse cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" rx="4.6" ry="6.2" fill="#465246" stroke="#2D362D" stroke-width="0.65"/>' +
        '<polygon points="' + (bx - 1.2).toFixed(1) + ',' + (by - 4.4).toFixed(1) + ' ' + tx.toFixed(1) + ',' + (ty - 2.2).toFixed(1) + ' ' + tx.toFixed(1) + ',' + (ty + 2.4).toFixed(1) + ' ' + (bx + 2.2).toFixed(1) + ',' + (by + 3.6).toFixed(1) + '" fill="#F5F6F9" stroke="#646D64" stroke-width="0.7"/>' +
        '<ellipse cx="' + tx.toFixed(1) + '" cy="' + ty.toFixed(1) + '" rx="1.6" ry="2.4" fill="#B8C0BA" stroke="#5A645A" stroke-width="0.6"/>';
    }

    return '' +
      '<svg viewBox="0 0 520 264" width="100%" height="100%" preserveAspectRatio="xMidYMax slice">' +
      '<rect x="0" y="0" width="520" height="264" fill="#F2F3F7"/>' +
      // Right headstock/end-frame cabinet wall in perspective (sloped top bevel matching s8_ref_duct_z.png)
      '<polygon points="354,12 486,12 486,264 354,264" fill="#F7F7FA" stroke="#C0C6D4" stroke-width="0.9"/>' +
      '<polygon points="486,12 520,28 520,264 486,264" fill="#E8EAF2" stroke="#B6BDCC" stroke-width="0.9"/>' +
      '<line x1="486" y1="12" x2="486" y2="264" stroke="#8C95A8" stroke-width="1.1"/>' +
      '<line x1="382" y1="12" x2="382" y2="264" stroke="#DDE1EC" stroke-width="0.8"/>' +
      '<polygon points="418,12 486,12 486,56 440,68" fill="#EFEFF5" stroke="#B6BDCC" stroke-width="0.85"/>' +
      '<circle cx="436" cy="148" r="1.8" fill="#A6AEBE"/>' +
      '<circle cx="408" cy="212" r="1.6" fill="#A6AEBE"/>' +
      '<circle cx="458" cy="204" r="1.6" fill="#A6AEBE"/>' +
      // Far top ridge solid pale-green flutes/pipes
      topPipes +
      // Huge soft matte lime-green isometric rectangular suction duct flush to bottom-left
      // Top bright face
      '<polygon points="-10,254 374,26 406,44 38,268 -10,268" fill="#C2F0A2" stroke="#5E944B" stroke-width="0.9"/>' +
      // Thin crisp recessed top channel groove right along front-top edge
      '<polygon points="18,260 390,34 394,37 22,263" fill="#EEF3EC" stroke="#5E8C52" stroke-width="0.65"/>' +
      // Front face (soft darker matte green)
      '<polygon points="38,268 406,44 416,104 148,268" fill="#A6E686" stroke="#5B914A" stroke-width="0.9"/>' +
      // Compact beveled right end-cap block slotted flush into headstock wall
      '<polygon points="374,26 398,20 426,38 406,44" fill="#BCEF9A" stroke="#5B914A" stroke-width="0.9"/>' +
      '<polygon points="406,44 426,38 434,88 416,104" fill="#92D672" stroke="#5B914A" stroke-width="0.9"/>' +
      // Subtle section joint seam lines across duct
      '<line x1="304" y1="68" x2="346" y2="146" stroke="#6CA656" stroke-width="0.85"/>' +
      '<line x1="162" y1="152" x2="206" y2="232" stroke="#6CA656" stroke-width="0.85"/>' +
      // Row of straight tapered white suction cone spouts
      frontNozzles +
      '</svg>';
  }

  // ===== S9: Traveling Cleaner — Full Mathematical 3D Isometric CAD Illustration (Exact 1:1 to S9.jpg) =====
  function renderTravelingCleanerGraphic() {
    var ox = 378, oy = 466;
    function iso(u, v, z) {
      return [ox + 3.45 * u - 2.55 * v, oy - 1.96 * u - 1.45 * v - 1.62 * z];
    }
    function pStr(arr) {
      return arr.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
    }
    function poly(arr, fill, stroke, sw, op) {
      return '<polygon points="' + pStr(arr) + '" fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 0.7) + '" stroke-linejoin="round"' : '') +
        (op !== undefined ? ' opacity="' + op + '"' : '') + '/>';
    }
    function line3(a, b, stroke, sw, op) {
      var p1 = iso(a[0], a[1], a[2]), p2 = iso(b[0], b[1], b[2]);
      return '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) +
        '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) +
        '" stroke="' + stroke + '" stroke-width="' + (sw || 0.75) + '"' +
        (op !== undefined ? ' opacity="' + op + '"' : '') + '/>';
    }
    function box3d(u1, u2, v1, v2, z1, z2, cTop, cFront, cSide, stroke, sw) {
      var st = stroke || '#4C5566';
      var w = sw || 0.75;
      // Front face (v = v1), Left/end face (u = u1), Top face (z = z2)
      var front = [iso(u1, v1, z1), iso(u2, v1, z1), iso(u2, v1, z2), iso(u1, v1, z2)];
      var side = [iso(u1, v2, z1), iso(u1, v1, z1), iso(u1, v1, z2), iso(u1, v2, z2)];
      var top = [iso(u1, v1, z2), iso(u2, v1, z2), iso(u2, v2, z2), iso(u1, v2, z2)];
      return poly(front, cFront, st, w) + poly(side, cSide, st, w) + poly(top, cTop, st, w);
    }

    var out = '<svg viewBox="0 0 880 484" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">';

    // 1. Subtle floor drop-shadow polygon underneath entire machine footprint
    out += poly([iso(-1, -3, 0), iso(121, -3, 0), iso(121, 17, 0), iso(-1, 17, 0)], '#B4BCD0', null, 0, 0.42);
    out += poly([iso(1, 0, 0), iso(119, 0, 0), iso(119, 14, 0), iso(1, 14, 0)], '#9EA8BF', null, 0, 0.28);

    // 2. Back hoses behind creel — BOTH arches clearly peek above the far creel roof (1:1 to s9_ref_machine.png)
    // Back-left LIME-GREEN suction hose arch
    out += box3d(41.5, 43.8, 13.5, 16.2, 54, 96, '#9BF546', '#7BE626', '#4CA814', '#2A6608', 0.75);
    out += poly([iso(41.5, 13.5, 96), iso(43.8, 13.5, 96), iso(43.8, 9.0, 93), iso(41.5, 9.0, 93)], '#9CF64A', '#2A6608', 0.75);
    // Back-right BLUE blower hose arch peeking cleanly behind cleaner roof
    out += box3d(49.5, 52.0, 14.0, 16.5, 74, 101, '#6A88F0', '#4A6AE0', '#2B429E', '#1E2F74', 0.75);
    out += poly([iso(49.5, 14.0, 101), iso(52.0, 14.0, 101), iso(52.0, 10.5, 97), iso(49.5, 10.5, 97)], '#6A88F0', '#1E2F74', 0.75);

    // Continuous pale-gray lower floor apron/base track extending from spinning frame past headstock
    out += box3d(16, 120, -2.2, 0.2, 0, 5.5, '#DFE4F0', '#CFD6E6', '#B4BCCF', '#6E778A', 0.65);

    // 3. HEADSTOCK (TOP-RIGHT: 2-TIER 3-MODULE CABINET — BACK-TO-FRONT: 3 -> 2 -> 1, exact 1:1 to user crop Image 1)
    // Module 3 (far right, tallest: z=0..75, 2-tier split at z=29)
    out += box3d(108, 118, 0, 14, 0, 11, '#585F6E', '#6E7585', '#5C6373', '#3D4454', 0.7);
    // Lower tier (z: 11..29): 2 short white doors (right door has recessed vent/access panel)
    out += box3d(108, 118, 0, 14, 11, 29, '#646B7A', '#F2F3F8', '#687080', '#4D5566', 0.8);
    out += line3([113.5, 0, 11], [113.5, 0, 29], '#858EA2', 0.75);
    out += poly([iso(114.6, 0, 14.5), iso(117.1, 0, 14.5), iso(117.1, 0, 24.5), iso(114.6, 0, 24.5)], '#E2E6F0', '#7D8699', 0.65);
    out += line3([115.0, 0, 16.5], [116.7, 0, 16.5], '#9AA3B5', 0.5);
    out += line3([115.0, 0, 19.0], [116.7, 0, 19.0], '#9AA3B5', 0.5);
    out += line3([115.0, 0, 21.5], [116.7, 0, 21.5], '#9AA3B5', 0.5);
    // Upper tier (z: 29..75): 2 tall white doors + EasySpin control panel bezel on left door
    out += box3d(108, 118, 0, 14, 29, 75, '#72798A', '#F4F5F9', '#646B7A', '#464E5F', 0.85);
    out += line3([113.5, 0, 29], [113.5, 0, 75], '#858EA2', 0.75);
    out += line3([108, 0, 29], [118, 0, 29], '#5D6678', 0.85);
    // Black-bordered white EasySpin control panel bezel containing dark screen cutout on left
    out += poly([iso(108.8, 0, 43), iso(113.0, 0, 43), iso(113.0, 0, 57), iso(108.8, 0, 57)], '#F8F9FC', '#2C3240', 1.0);
    out += poly([iso(109.2, 0, 46.5), iso(111.0, 0, 46.5), iso(111.0, 0, 53.5), iso(109.2, 0, 53.5)], '#252A36', '#181B24', 0.6);
    out += line3([111.6, 0, 51.5], [112.5, 0, 51.5], '#7D8699', 0.8);
    out += line3([111.6, 0, 48.5], [112.5, 0, 48.5], '#7D8699', 0.8);
    // Slim far-right vertical dark-gray trim (z: 24..75, front + top only)
    out += poly([iso(118, 0, 24), iso(119.5, 0, 24), iso(119.5, 0, 75), iso(118, 0, 75)], '#687080', '#3A404D', 0.75);
    out += poly([iso(118, 0, 75), iso(119.5, 0, 75), iso(119.5, 14, 75), iso(118, 14, 75)], '#5E6575', '#3A404D', 0.7);
    // Raised 3D rectangular roof AC/exhaust box
    out += box3d(110.2, 115.8, 3.5, 10.5, 75, 81, '#8A92A4', '#727A8C', '#5D6474', '#3D4454', 0.75);
    // Red/white signal beacon tower at far-right corner
    var bcTop = iso(117.6, 2, 75);
    out += '<rect x="' + (bcTop[0] - 1.5).toFixed(1) + '" y="' + (bcTop[1] - 13).toFixed(1) + '" width="3" height="13" fill="#EAEBF2" stroke="#4D5566" stroke-width="0.6"/>';
    out += '<rect x="' + (bcTop[0] - 1.8).toFixed(1) + '" y="' + (bcTop[1] - 17).toFixed(1) + '" width="3.6" height="4.5" fill="#D9282E" stroke="#7A1418" stroke-width="0.5"/>';

    // Module 2 (middle, z=0..68, 2-tier split at z=32)
    out += box3d(98, 108, 0, 14, 0, 11, '#585F6E', '#6E7585', '#5C6373', '#3D4454', 0.7);
    // Lower tier (z: 11..32): crisp white lower door
    out += box3d(98, 108, 0, 14, 11, 32, '#646B7A', '#ECEEF5', '#687080', '#4D5566', 0.8);
    // Upper tier (z: 32..68): white upper door with light-gray square recessed access/vent box
    out += box3d(98, 108, 0, 14, 32, 68, '#788092', '#F0F2F7', '#687080', '#464E5F', 0.8);
    out += line3([98, 0, 32], [108, 0, 32], '#5D6678', 0.85);
    out += poly([iso(99.5, 0, 39), iso(102.8, 0, 39), iso(102.8, 0, 51), iso(99.5, 0, 51)], '#DFE3EE', '#8C95A8', 0.65);
    for (var m2l = 0; m2l < 4; m2l++) {
      out += line3([100.0, 0, 41.2 + m2l * 2.4], [102.3, 0, 41.2 + m2l * 2.4], '#A4ACBE', 0.5);
    }

    // Module 1 (closest left, z=0..66, 2-tier split at z=32 — overhanging upper cabinet + dark lower machine-entry bay)
    out += box3d(86, 98, 0, 14, 0, 11, '#585F6E', '#6E7585', '#5C6373', '#3D4454', 0.7);
    // Recessed dark-gray lower machine-entry bay (u: 86..91, z: 11..32)
    out += box3d(86, 91, 0, 14, 11, 32, '#5E6575', '#687082', '#5A6172', '#3D4454', 0.75);
    // Right white lower door panel (u: 91..98, z: 11..32) with square recessed vent cutout
    out += box3d(91, 98, 0, 14, 11, 32, '#6E7585', '#F0F2F7', '#687080', '#4D5566', 0.8);
    out += poly([iso(93.2, 0, 15), iso(96.2, 0, 15), iso(96.2, 0, 25), iso(93.2, 0, 25)], '#E2E6F0', '#7D8699', 0.65);
    // Overhanging upper white cabinet (u: 86..98, z: 32..66) with WHITE left-end panel & dark roof
    out += box3d(86, 98, 0, 14, 32, 66, '#7C8496', '#F4F5F9', '#F0F2F7', '#464E5F', 0.8);
    out += line3([86, 0, 32], [98, 0, 32], '#5D6678', 0.85);
    out += line3([92, 0, 32], [92, 0, 66], '#858EA2', 0.75);
    // Subtle light red/pink safety decal ticks on front-left upper panel
    out += line3([87.5, 0, 50], [90.2, 0, 50], '#D88286', 0.8);
    out += line3([87.5, 0, 38], [90.5, 0, 38], '#C8787C', 0.75);
    out += line3([88.5, 0, 40], [90.8, 0, 40], '#D89698', 0.65);

    // 4. MULTI-TIER SPINNING FRAME BODY (u = 16..88 — high-density industrial CAD detail!)
    // Back structural shadow panel
    out += poly([iso(16, 12, 8), iso(88, 12, 8), iso(88, 12, 76), iso(16, 12, 76)], '#DFE4EF', '#8C95A8', 0.65);
    // Extended lower machine floor plinth / base rail
    out += box3d(16, 88, 0, 13, 0, 6, '#C8CFE0', '#DCE1EC', '#B0B8CA', '#6E778A', 0.7);

    // 4 intermediate structural A-frame support legs
    [28, 46, 64, 80].forEach(function (lu) {
      out += box3d(lu, lu + 1.8, 0.5, 12, 0, 25, '#D0D6E4', '#C0C8DA', '#9AA3B6', '#5E677A', 0.65);
    });

    // Lower bobbin-tray conveyor rail (z: 6..12) + dense tray pegs
    out += box3d(16, 88, -0.4, 3.2, 6, 11, '#E6EAF4', '#CFD6E6', '#B2BACB', '#687285', 0.65);
    for (var tp = 0; tp < 32; tp++) {
      var tu = 17.5 + tp * 2.22;
      var ptT = iso(tu, 0.5, 11.2);
      out += '<line x1="' + ptT[0].toFixed(1) + '" y1="' + ptT[1].toFixed(1) + '" x2="' + ptT[0].toFixed(1) + '" y2="' + (ptT[1] - 3.6).toFixed(1) + '" stroke="#7E889C" stroke-width="0.9"/>';
    }

    // White lower sheet-metal skirt / fascia (z: 10..23)
    out += poly([iso(16, 1, 11), iso(88, 1, 11), iso(88, 1, 22.5), iso(16, 1, 22.5)], '#F2F4F9', '#7D8699', 0.7);

    // SPINDLE & COP TIER (z: 22..41): 32 closely-spaced white yarn cops/spindles + metallic ring collars
    out += box3d(16, 88, 0.5, 4.5, 21.5, 24.5, '#C4CCE0', '#B0B8CC', '#929BB0', '#5E677A', 0.6);
    for (var si = 0; si < 32; si++) {
      var su = 17.5 + si * 2.22;
      var spB = iso(su, 1.4, 23.5);
      var spT = iso(su, 1.4, 41);
      out += '<rect x="' + (spB[0] - 1.5).toFixed(1) + '" y="' + spT[1].toFixed(1) + '" width="3.0" height="' + (spB[1] - spT[1]).toFixed(1) + '" rx="0.7" fill="#F8F9FC" stroke="#6E778A" stroke-width="0.45"/>';
      out += '<circle cx="' + spB[0].toFixed(1) + '" cy="' + (spB[1] - 0.8).toFixed(1) + '" r="1.2" fill="#323846"/>';
    }

    // Sleek realistic BRIGHT LIME-GREEN ring-rail / OptiSuction duct strip (z: 24.5..27.0)
    out += box3d(16, 88, -0.7, 1.6, 24.5, 27.0, '#ADF468', '#92EA48', '#52A020', '#3D7816', 0.65);

    // DENSE DRAFTING ZONE TIER (z: 42..58): 3 continuous horizontal metallic roller bars + 30 pendulum weighting arms
    out += box3d(16, 88, 1.5, 7.8, 41.5, 48.5, '#E4E8F2', '#CFD6E6', '#AEB7CA', '#5D6678', 0.65);
    out += line3([16, 1.4, 44], [88, 1.4, 44], '#6B7488', 0.9);
    out += line3([16, 1.6, 48], [88, 1.6, 48], '#5D6678', 0.9);
    out += line3([16, 1.8, 52], [88, 1.8, 52], '#7C8598', 0.85);
    for (var di = 0; di < 30; di++) {
      var du = 17.8 + di * 2.38;
      out += line3([du, 1.4, 43.5], [du, 4.6, 56.5], '#495264', 0.85);
      var drP = iso(du, 2.0, 46);
      out += '<circle cx="' + drP[0].toFixed(1) + '" cy="' + drP[1].toFixed(1) + '" r="1.35" fill="#7D8699" stroke="#3B4252" stroke-width="0.4"/>';
      var trP = iso(du, 3.0, 50.5);
      out += '<circle cx="' + trP[0].toFixed(1) + '" cy="' + trP[1].toFixed(1) + '" r="1.2" fill="#464E5F"/>';
    }

    // DENSE CREEL TIER (z: 58..82): 28 staggered back + 28 front hanging roving bobbins + white valance strip
    // Back upper row: 28 staggered roving bobbins
    for (var rb = 0; rb < 28; rb++) {
      var rbu = 17.5 + rb * 2.52;
      var rbTop = iso(rbu, 9.5, 78);
      var rbBot = iso(rbu, 9.5, 64);
      out += '<rect x="' + (rbTop[0] - 2.6).toFixed(1) + '" y="' + rbTop[1].toFixed(1) + '" width="5.2" height="' + (rbBot[1] - rbTop[1]).toFixed(1) + '" rx="1.1" fill="#E6EBF4" stroke="#8C95A8" stroke-width="0.45"/>';
    }
    // Front lower row: 28 hanging roving bobbins
    for (var rf = 0; rf < 28; rf++) {
      var rfu = 18.2 + rf * 2.52;
      var rfTop = iso(rfu, 2.5, 74);
      var rfBot = iso(rfu, 2.5, 59.5);
      out += '<rect x="' + (rfTop[0] - 2.7).toFixed(1) + '" y="' + rfTop[1].toFixed(1) + '" width="5.4" height="' + (rfBot[1] - rfTop[1]).toFixed(1) + '" rx="1.1" fill="#F8F9FC" stroke="#767F94" stroke-width="0.5"/>';
      out += '<line x1="' + (rfTop[0] - 2.2).toFixed(1) + '" y1="' + (rfTop[1] + 2.2).toFixed(1) + '" x2="' + (rfTop[0] + 2.2).toFixed(1) + '" y2="' + (rfTop[1] + 2.2).toFixed(1) + '" stroke="#B4BCCF" stroke-width="0.55"/>';
    }
    // Upper white creel valance strip (z: 75..79)
    out += poly([iso(15.5, 0.2, 75), iso(88.5, 0.2, 75), iso(88.5, 0.2, 79), iso(15.5, 0.2, 79)], '#F4F6FB', '#7D8699', 0.65);
    // Creel vertical stanchion posts
    [18, 36, 54, 72, 86].forEach(function (cu) {
      out += line3([cu, 0.6, 48.5], [cu, 0.6, 84], '#5D6678', 1.1);
      out += line3([cu, 13.2, 48.5], [cu, 13.2, 84], '#7D8699', 0.85);
    });

    // OVERHEAD CREEL ROOF & TRAVELING CLEANER TRACK (z: 78..88)
    out += poly([iso(15, 0, 81), iso(89, 0, 81), iso(89, 14, 81), iso(15, 14, 81)], '#F4F6FB', '#687285', 0.75, 0.82);
    for (var cr = 0; cr < 14; cr++) {
      var cru = 18 + cr * 5.2;
      out += line3([cru, 0.5, 81.2], [cru, 13.5, 81.2], '#9AA3B5', 0.55);
    }
    out += line3([14, 1.5, 85], [90, 1.5, 85], '#4D5566', 1.3);
    out += line3([14, 12.5, 85], [90, 12.5, 85], '#5E677A', 1.2);
    [16, 40, 64, 88].forEach(function (gu) {
      out += line3([gu, 1.5, 81], [gu, 1.5, 86], '#4D5566', 1.05);
      out += line3([gu, 12.5, 81], [gu, 12.5, 86], '#5E677A', 0.95);
    });

    // 5. TAILSTOCK (BOTTOM-LEFT: 2-TIER OVERHANGING SPLIT CABINET, exact 1:1 to user crop Image 0)
    // Bottom split dark-gray plinth (z: 0..13, u: 0..16.5, stepped slightly inward)
    out += box3d(0, 16.5, 0.4, 14, 0, 13, '#687080', '#808798', '#7A8191', '#3D4454', 0.75);
    out += line3([8.5, 0.4, 0], [8.5, 0.4, 13], '#464E5F', 0.85);
    // Lower tier (z: 13..33, u: 0..16.5): 2 horizontal wide white front doors + dark-gray left side wall
    out += box3d(0, 16.5, 0, 14, 13, 33, '#72798A', '#F2F3F8', '#7C8394', '#4C5566', 0.8);
    out += line3([8.5, 0, 13], [8.5, 0, 33], '#5E6678', 0.8);
    // Subtle latch/vent dot details along lower doors
    for (var tld = 0; tld < 4; tld++) {
      out += line3([1.8 + tld * 1.6, 0, 16.5], [2.4 + tld * 1.6, 0, 16.5], '#B4BCCF', 0.65);
      out += line3([10.0 + tld * 1.5, 0, 16.5], [10.6 + tld * 1.5, 0, 16.5], '#B4BCCF', 0.65);
    }
    // Upper tier (z: 33..60, u: 0..18.5 — overhanging slightly right over spinning frame entry!)
    out += box3d(0, 18.5, 0, 14, 33, 60, '#8A91A2', '#F4F5F9', '#848B9C', '#444C5D', 0.85);
    // Crisp dark horizontal seam separating lower/upper left side walls & front doors
    out += line3([0, 14, 33], [0, 0, 33], '#3D4454', 1.0);
    out += line3([0, 0, 33], [18.5, 0, 33], '#4C5566', 0.9);
    // Roof center seam across dark-gray top
    out += line3([8.5, 0, 60], [8.5, 14, 60], '#646B7A', 0.75);
    // 3 vertical white front doors on upper tier: left wide (0..8.5), middle narrow (8.5..13.5), right narrow overhanging (13.5..18.5)
    out += line3([8.5, 0, 33], [8.5, 0, 60], '#5E6678', 0.8);
    out += line3([13.5, 0, 33], [13.5, 0, 60], '#5E6678', 0.8);
    // Subtle light louver/vent dot details on upper doors
    for (var tud = 0; tud < 4; tud++) {
      out += line3([1.8, 0, 39 + tud * 4.5], [3.6, 0, 39 + tud * 4.5], '#C2C8D8', 0.6);
      out += line3([10.0, 0, 37], [11.6, 0, 37], '#C2C8D8', 0.6);
      out += line3([15.0, 0, 37], [16.6, 0, 37], '#C2C8D8', 0.6);
    }
    // Tiny white badge/decal on upper left side wall near bottom-right corner
    out += poly([iso(0, 3.2, 35.5), iso(0, 1.2, 35.5), iso(0, 1.2, 38.2), iso(0, 3.2, 38.2)], '#ECEEF5', '#5D6678', 0.45);
    // Red/white signal beacon tower at top-left corner of tailstock
    var tsB = iso(1.5, 11.5, 60);
    out += '<rect x="' + (tsB[0] - 1.5).toFixed(1) + '" y="' + (tsB[1] - 14).toFixed(1) + '" width="3" height="14" fill="#EAEBF2" stroke="#4D5566" stroke-width="0.6"/>';
    out += '<rect x="' + (tsB[0] - 1.8).toFixed(1) + '" y="' + (tsB[1] - 18).toFixed(1) + '" width="3.6" height="4.5" fill="#D9282E" stroke="#7A1418" stroke-width="0.5"/>';

    // 6. TRAVELING CLEANER UNIT — SLEEK LOWER-PROFILE BEVELED HOOD (u = 42..59, v = -0.5..14.5, z = 81..96)
    out += box3d(42.5, 58.5, 0, 14, 81, 86, '#E4E8F2', '#CFD5E4', '#BCC4D6', '#4C5566', 0.8);
    // Main sculpted beveled trapezoidal white hood
    out += poly([iso(42, -0.5, 85), iso(59, -0.5, 85), iso(57.8, -0.5, 95.5), iso(43.2, -0.5, 95.5)], '#E2E6F2', '#485060', 0.85);
    out += poly([iso(42, 14.5, 85), iso(42, -0.5, 85), iso(43.2, -0.5, 95.5), iso(43.2, 14.5, 95.5)], '#C8CFE0', '#485060', 0.85);
    out += poly([iso(43.2, -0.5, 95.5), iso(57.8, -0.5, 95.5), iso(57.8, 14.5, 95.5), iso(43.2, 14.5, 95.5)], '#F7F8FC', '#485060', 0.85);
    out += line3([50.5, -0.5, 95.5], [50.5, 14.5, 95.5], '#B4BCCF', 0.65);
    // Recessed blue-gray elliptical fan intake louver on roof
    var fanC = iso(50.5, 7, 96);
    out += '<ellipse cx="' + fanC[0].toFixed(1) + '" cy="' + fanC[1].toFixed(1) + '" rx="16" ry="8.8" fill="#B6C0D4" stroke="#4D5768" stroke-width="0.85"/>';
    out += '<ellipse cx="' + fanC[0].toFixed(1) + '" cy="' + (fanC[1] + 0.7).toFixed(1) + '" rx="10.8" ry="5.2" fill="#8D98AE" stroke="#5D6678" stroke-width="0.65"/>';

    // FRONT-LEFT SLEEK 3D BLUE BLOWER HOSE (1.65 u-units wide, smooth angled elbow from cleaner bevel)
    out += poly([iso(47.5, -0.4, 89), iso(49.15, -0.4, 89), iso(49.15, -3.2, 84.5), iso(47.5, -3.2, 84.5)], '#6A88F0', '#1D2D6E', 0.75);
    out += poly([iso(47.5, -0.4, 89), iso(47.5, -3.2, 84.5), iso(47.5, -1.6, 83.2), iso(47.5, -0.4, 86.5)], '#2B449E', '#1D2D6E', 0.7);
    out += box3d(47.5, 49.15, -3.2, -1.6, 7.5, 84.5, '#6A88F0', '#4B6DE2', '#2B449E', '#1D2D6E', 0.75);
    // 8 crisp dark-blue horizontal side blower nozzle tabs
    for (var bn = 0; bn < 8; bn++) {
      var bz = 14 + bn * 8.2;
      var bp = iso(47.4, -2.5, bz);
      out += '<rect x="' + (bp[0] - 4.8).toFixed(1) + '" y="' + (bp[1] - 1.3).toFixed(1) + '" width="5.2" height="2.6" fill="#2A429A" stroke="#18265C" stroke-width="0.45"/>';
    }
    out += poly([iso(47.5, -3.2, 7.5), iso(49.15, -3.2, 7.5), iso(48.7, -1.4, 4.5), iso(47.5, -1.4, 4.5)], '#2B449E', '#18265C', 0.7);

    // FRONT-RIGHT SLEEK 3D LIME-GREEN SUCTION HOSE (1.65 u-units wide) -> SCULPTED FLARED FLOOR SHOE
    out += poly([iso(54.6, -0.4, 89), iso(56.25, -0.4, 89), iso(56.25, -3.2, 84.5), iso(54.6, -3.2, 84.5)], '#A6F656', '#286408', 0.75);
    out += poly([iso(54.6, -0.4, 89), iso(54.6, -3.2, 84.5), iso(54.6, -1.6, 83.2), iso(54.6, -0.4, 86.5)], '#52B214', '#286408', 0.7);
    out += box3d(54.6, 56.25, -3.2, -1.6, 12.5, 84.5, '#A6F656', '#86F030', '#52B214', '#286408', 0.75);
    // Sleek sculpted 3D flared triangular floor suction shoe hovering above floor
    out += poly([iso(54.6, -3.2, 12.5), iso(56.25, -3.2, 12.5), iso(58.2, -4.0, 5.5), iso(53.4, -4.0, 5.5)], '#8DF238', '#286408', 0.75);
    out += poly([iso(54.6, -3.2, 12.5), iso(54.6, -1.6, 12.5), iso(53.4, -1.6, 5.5), iso(53.4, -4.0, 5.5)], '#52B214', '#286408', 0.75);
    out += poly([iso(53.4, -4.0, 5.5), iso(58.2, -4.0, 5.5), iso(58.2, -1.6, 5.5), iso(53.4, -1.6, 5.5)], '#408A10', '#1E4C06', 0.7);

    // 7. THIN GRAY KINKED LEADER LINE FROM GREEN RING RAIL -> DEAD-CENTER ON 89 mm
    var lStart = iso(63, 0, 26);
    out += '<polyline fill="none" stroke="#8A93A8" stroke-width="0.95" points="' +
      lStart[0].toFixed(1) + ',' + lStart[1].toFixed(1) + ' 672,422 738,422"/>';

    out += '</svg>';
    return out;
  }

  // ===== STANDARD BOBBINTRAY LOOP (C1 & C2 — 1:1 to c1_z_loop.png) =====
  function renderBobbinTrayLoop(beltCount, w, h) {
    // Helper: diamond/octagonal chain-link block with circular tray inside
    const trayLink = function (cx, cy, r, fill, core) {
      const s = r + 2.1;
      return '<polygon points="' + (cx - s).toFixed(1) + ',' + (cy - r * 0.44).toFixed(1) +
        ' ' + (cx - r * 0.44).toFixed(1) + ',' + (cy - s).toFixed(1) +
        ' ' + (cx + r * 0.44).toFixed(1) + ',' + (cy - s).toFixed(1) +
        ' ' + (cx + s).toFixed(1) + ',' + (cy - r * 0.44).toFixed(1) +
        ' ' + (cx + s).toFixed(1) + ',' + (cy + r * 0.44).toFixed(1) +
        ' ' + (cx + r * 0.44).toFixed(1) + ',' + (cy + s).toFixed(1) +
        ' ' + (cx - r * 0.44).toFixed(1) + ',' + (cy + s).toFixed(1) +
        ' ' + (cx - s).toFixed(1) + ',' + (cy + r * 0.44).toFixed(1) +
        '" fill="#A5B0C6" stroke="#455066" stroke-width="0.65"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="#455066" stroke-width="0.82"/>' +
        (core ? '<circle cx="' + cx + '" cy="' + cy + '" r="1.75" fill="' + core + '"/>' : '');
    };

    // Upper-left empty gray rectangular track links (6 segments)
    let topEmpty = '';
    for (let i = 0; i < 6; i++) {
      const lx = 50 + i * 16;
      topEmpty += '<rect x="' + lx + '" y="46" width="16" height="14" fill="#BFC9DE" stroke="#4D5870" stroke-width="0.85"/>' +
        '<line x1="' + (lx + 5.5) + '" y1="46" x2="' + (lx + 5.5) + '" y2="60" stroke="#7E8BA6" stroke-width="0.65"/>' +
        '<line x1="' + (lx + 11) + '" y1="46" x2="' + (lx + 11) + '" y2="60" stroke="#7E8BA6" stroke-width="0.65"/>';
    }
    // Upper-right tube links (10 diamond-cut links with white circles)
    let topCops = '';
    for (let i = 0; i < 10; i++) {
      topCops += trayLink(154 + i * 15.8, 53, 5.2, '#FFFFFF', null);
    }
    // Bottom full run (17 diamond-cut links with shaded circles + core dot)
    let botCops = '';
    for (let i = 0; i < 17; i++) {
      botCops += trayLink(50 + i * 15.6, 129, 5.2, '#E8ECF6', '#53617C');
    }
    // Left vertical run: 4 tight stacked diamond links inside straighter left side
    let leftVert = '';
    for (let i = 0; i < 4; i++) {
      leftVert += trayLink(25, 68 + i * 15.2, 5.0, '#E8ECF6', '#53617C');
    }
    // Tight top-left & bottom-left corner curve links
    const corners =
      trayLink(34, 54, 4.9, '#E6EBF5', '#53617C') +
      trayLink(34, 127, 4.9, '#E6EBF5', '#53617C');

    // Right vertical bridge (4 plain flat gray links)
    let rightBridge = '';
    for (let i = 0; i < 4; i++) {
      rightBridge += '<rect x="319" y="' + (76 + i * 9) + '" width="12.5" height="9" fill="#C4CEE2" stroke="#4D5870" stroke-width="0.78"/>';
    }

    // Right top extension lane (1 diagonal entry circle + 5 white circles in white trough)
    let extTop = '<circle cx="328" cy="54" r="5.0" fill="#FFFFFF" stroke="#4D5870" stroke-width="0.85"/>';
    for (let i = 0; i < 5; i++) {
      extTop += '<circle cx="' + (347 + i * 14.5) + '" cy="53" r="5.2" fill="#FFFFFF" stroke="#4D5870" stroke-width="0.88"/>';
    }
    // Right bottom extension lane (6 shaded diamond-cut links starting snugly past navy wedge)
    let extBot = '';
    for (let i = 0; i < 6; i++) {
      extBot += trayLink(332 + i * 13.8, 129, 4.9, '#DDE4F3', '#53617C');
    }

    return '<svg viewBox="0 0 434 150" width="' + (w || 434) + '" height="' + (h || 150) + '">' +
      (beltCount !== null ? '<text x="396" y="18" font-size="14" fill="#2854A0" font-weight="600" text-anchor="middle">' + beltCount + '</text>' : '') +
      // Tighter rounded-rectangle outer loop frame matching C1.jpg
      '<path d="M36,46 L326,46 Q332,46 332,52 L332,130 Q332,136 326,136 L36,136 Q18,136 18,118 L18,64 Q18,46 36,46 Z" fill="#C2CCE0" stroke="#3D485E" stroke-width="1.2"/>' +
      // Crisp dark-navy corner L-bracket accents hugging top-left & bottom-left bends
      '<path d="M40,46 L34,46 Q18,46 18,62 L18,69" fill="none" stroke="#22365E" stroke-width="2.1" stroke-linecap="round"/>' +
      '<path d="M18,113 L18,120 Q18,136 34,136 L42,136" fill="none" stroke="#22365E" stroke-width="2.1" stroke-linecap="round"/>' +
      // Inner cutout with tighter vertical wall
      '<path d="M39,60 L314,60 Q319,60 319,64 L319,118 Q319,122 314,122 L39,122 Q32,122 32,115 L32,67 Q32,60 39,60 Z" fill="#CCD4E5" stroke="#465166" stroke-width="1.1"/>' +
      // Right top & bottom horizontal extension white troughs
      '<rect x="332" y="46" width="90" height="14" fill="#F6F8FC" stroke="#4D5870" stroke-width="0.95"/>' +
      '<rect x="332" y="122" width="92" height="14" fill="#F2F5FB" stroke="#4D5870" stroke-width="0.95"/>' +
      topEmpty + topCops + botCops + corners + leftVert + rightBridge + extTop + extBot +
      // Refined dark navy deflector guide blocks at right junctions + tiny corner dot
      '<polygon points="310,46 326,46 318,52 310,52" fill="#2A4474" stroke="#1E3156" stroke-width="0.7"/>' +
      '<path d="M309,59 H322 Q325,59 325,63 V71 Q319,79 309,75 Z" fill="#32538C" stroke="#1E3156" stroke-width="0.8"/>' +
      '<circle cx="326" cy="64" r="1.7" fill="#1E3156"/>' +
      // Diagonal rounded gray corner wrapping smoothly under return sprocket
      '<path d="M314,122 Q328,122 332,110 L332,122 Z" fill="#C4CEE2" stroke="#4D5870" stroke-width="0.75"/>' +
      // White return sprocket wheel tucked inside bottom-right bend
      '<circle cx="318" cy="112" r="7.4" fill="#F6F8FC" stroke="#4D5870" stroke-width="0.9"/>' +
      // Tight bottom-right navy triangular wedge under sprocket
      '<polygon points="308,122 325,122 325,136 308,136 313,129" fill="#2A4474" stroke="#1E3156" stroke-width="0.7"/>' +
      // Delicate cream sensor bar + dual tiny UP-pointing arrow pins under segment #7
      '<rect x="143" y="136" width="28" height="4.8" fill="#F3EBD2" stroke="#6E6248" stroke-width="0.75"/>' +
      '<path d="M153.2,148 V142.2 M151.4,143.6 L153.2,141.2 L155,143.6" fill="none" stroke="#6E6248" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M160.8,148 V142.2 M159,143.6 L160.8,141.2 L162.6,143.6" fill="none" stroke="#6E6248" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="151.8" y="142.5" width="2.8" height="5.5" fill="#F0E2B8" stroke="#6E6248" stroke-width="0.6"/>' +
      '<rect x="159.4" y="142.5" width="2.8" height="5.5" fill="#F0E2B8" stroke="#6E6248" stroke-width="0.6"/>' +
    '</svg>';
  }

  // ===== ELEVATOR / COP TROLLEY GRAPHIC (C1 & C2 — 1:1 to c1_raw_elev.png) =====
  function renderElevatorGraphic(count, size) {
    const w = size || 224;
    const h = Math.round(w * 0.72);
    // Diamond carrier cleats hugging both outer edges of the inclined belt
    let cleats = '';
    for (let i = 0; i < 6; i++) {
      const t = (i + 0.35) / 6;
      const lx = 43 + t * 28;
      const ly = 130 - t * 107;
      const rx = 53 + t * 28;
      const ry = 132 - t * 107;
      cleats += '<polygon points="' + (lx - 1.6).toFixed(1) + ',' + (ly - 2.0).toFixed(1) + ' ' + (lx + 2.2).toFixed(1) + ',' + (ly - 0.6).toFixed(1) + ' ' + (lx + 0.2).toFixed(1) + ',' + (ly + 2.4).toFixed(1) + '" fill="#323946"/>' +
        '<polygon points="' + (rx - 2.2).toFixed(1) + ',' + (ry - 2.0).toFixed(1) + ' ' + (rx + 1.8).toFixed(1) + ',' + (ry - 0.2).toFixed(1) + ' ' + (rx - 0.2).toFixed(1) + ',' + (ry + 2.5).toFixed(1) + '" fill="#323946"/>';
    }
    return '<svg viewBox="0 0 212 152" width="' + w + '" height="' + h + '">' +
      // Right discharge chute: solid gray triangular gusset + sloped white ramp + compact curved white end-guard
      '<polygon points="114,61 146,37 154,48 145,61" fill="#B2BACE" stroke="#4D576A" stroke-width="0.95" stroke-linejoin="round"/>' +
      '<line x1="113" y1="61" x2="146" y2="35" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>' +
      '<line x1="113" y1="61" x2="146" y2="35" stroke="#4D576A" stroke-width="1.05" stroke-linecap="round"/>' +
      // Compact rounded discharge hood cap + curved white underside arc returning to hopper corner (clean gap before trolley)
      '<path d="M144,37 L149,33 Q155,33 156,40 L153,46 L144,42 Z" fill="#DDE2EF" stroke="#4D576A" stroke-width="0.9" stroke-linejoin="round"/>' +
      '<path d="M155,39 Q158,51 146,60 L143,59 Q153,50 152,41 Z" fill="#F2F4FA" stroke="#4D576A" stroke-width="0.85" stroke-linejoin="round"/>' +
      // Left upper inlet bar & slim inverted-trapezoid feeder hopper (flush with cream belt wall)
      '<polygon points="32,21 54,18 54,28 32,28" fill="#B6BDD0" stroke="#465166" stroke-width="1.0" stroke-linejoin="round"/>' +
      '<path d="M32,28 Q35,21 54,21" fill="none" stroke="#3E485C" stroke-width="1.1"/>' +
      '<polygon points="27,28 40,28 40,48 33,48" fill="#C4CADD" stroke="#465166" stroke-width="1.05" stroke-linejoin="round"/>' +
      // Vertical left housing behind pneumatic cylinder
      '<path d="M20,138 L20,112 Q20,100 32,96 L32,48 L40,48 L40,138 Z" fill="#BFC5D8" stroke="#465166" stroke-width="1.05" stroke-linejoin="round"/>' +
      // Slender vertical pneumatic cylinder + collar rings
      '<rect x="33.5" y="48" width="5.2" height="66" fill="#E6EBF5" stroke="#465166" stroke-width="0.85"/>' +
      '<rect x="31.5" y="84" width="9.2" height="3.6" fill="#9AA4B8" stroke="#3E485C" stroke-width="0.75"/>' +
      '<rect x="31.5" y="109" width="9.2" height="3.6" fill="#9AA4B8" stroke="#3E485C" stroke-width="0.75"/>' +
      // Pale-cream belt column: straight vertical left wall, subtle concave upper-right wall meeting hopper shoulder
      '<path d="M40,138 L40,28 L80,32 Q74,47 76,55 Q79,59 83,61 L72,138 Z" fill="#EDEAF0" stroke="#465166" stroke-width="1.05" stroke-linejoin="round"/>' +
      // Main gray hopper housing (top y=61, right wall x=145 -> clean gap before cop trolley at x=150)
      '<polygon points="72,138 83,61 145,61 145,138" fill="#BCC2D5" stroke="#465166" stroke-width="1.1" stroke-linejoin="round"/>' +
      // Flat-topped trapezoidal upper pulley hood sloping down-left
      '<polygon points="53,30 53,18 65,12 88,12 88,35" fill="#E8E7EE" stroke="#465166" stroke-width="1.05" stroke-linejoin="round"/>' +
      // Inclined elevator belt + diamond cleats + white pulleys
      '<line x1="43" y1="130" x2="71" y2="23" stroke="#3A4456" stroke-width="1.45"/>' +
      '<line x1="53" y1="132" x2="81" y2="25" stroke="#465166" stroke-width="1.15"/>' +
      cleats +
      '<circle cx="76" cy="21" r="6.2" fill="#F8F9FC" stroke="#465166" stroke-width="1.0"/>' +
      '<circle cx="48" cy="130" r="6.4" fill="#F8F9FC" stroke="#465166" stroke-width="1.0"/>' +
      // Delicate upward arrow beside bottom pulley
      '<path d="M61,131 L65,113" fill="none" stroke="#5A6478" stroke-width="0.95"/>' +
      '<polyline points="62,117 65,112 67,118" fill="none" stroke="#5A6478" stroke-width="0.95"/>' +
      // Crisp 5-point white star sprocket wheel tucked snugly inside recessed notch on lower-left housing
      '<path d="M20,108 Q20,122 33,121 Q38,120 39,112" fill="none" stroke="#465166" stroke-width="1.0"/>' +
      '<polygon points="29.5,105.5 31.6,109.6 36.2,109.4 32.8,112.6 34.4,117.0 29.5,114.6 24.6,117.0 26.2,112.6 22.8,109.4 27.4,109.6" fill="#FFFFFF" stroke="#3A4456" stroke-width="0.95" stroke-linejoin="round"/>' +
      '<circle cx="29.5" cy="111.8" r="1.4" fill="#3A4456"/>' +
      // Tiny lower-left rounded foot bump & flat double base rail
      '<path d="M20,130 Q17,132 17,135 Q17,138 20,138" fill="#BFC5D8" stroke="#465166" stroke-width="0.9"/>' +
      '<line x1="17" y1="138" x2="146" y2="138" stroke="#3A4456" stroke-width="1.5"/>' +
      '<line x1="19" y1="140.2" x2="146" y2="140.2" stroke="#6E788C" stroke-width="0.8"/>' +
      // Separate right cop trolley box + count label cleanly centered above
      '<rect x="152" y="68" width="44" height="70" fill="#BCC2D5" stroke="#465166" stroke-width="1.1"/>' +
      '<line x1="152" y1="138" x2="196" y2="138" stroke="#3A4456" stroke-width="1.5"/>' +
      '<line x1="152" y1="140.2" x2="196" y2="140.2" stroke="#6E788C" stroke-width="0.8"/>' +
      (count !== null && count !== undefined ? '<text x="174" y="54" font-size="14" fill="#3E5888" font-weight="400" text-anchor="middle">' + count + '</text>' : '') +
    '</svg>';
  }

  // ===== DOFFER ARM + COP (D1, D4, D7 — 1:1 to d1_ref_armcop.png) =====
  function renderDofferArmCop(opts) {
    const o = opts || {};
    const tilt = o.swivel === 'in' ? -14 : 0;
    const copPoly = 'M115,86 L143,86 L162,150 L162,308 L96,308 L96,150 Z';
    let striations = '';
    for (let y = 88.5; y <= 307; y += 3.25) {
      striations += '<line x1="94" y1="' + y.toFixed(1) + '" x2="164" y2="' + y.toFixed(1) + '" stroke="#7383A1" stroke-width="1.25"/>' +
        '<line x1="94" y1="' + (y + 1.5).toFixed(1) + '" x2="164" y2="' + (y + 1.5).toFixed(1) + '" stroke="#F6F8FD" stroke-width="1.05"/>';
    }
    return '' +
      '<svg viewBox="0 0 185 320" width="' + (o.w || 184) + '" height="' + (o.h || 316) + '">' +
      '<defs><clipPath id="d1CopClip"><path d="' + copPoly + '"/></clipPath></defs>' +
      // Vertical guide post (open bottom edge, extending slightly lower like d1_ref_armcop.png)
      '<rect x="34" y="54" width="16" height="264" fill="#E1E6F1" stroke="none"/>' +
      '<line x1="34" y1="54" x2="34" y2="318" stroke="#181C24" stroke-width="1.25"/>' +
      '<line x1="50" y1="54" x2="50" y2="318" stroke="#181C24" stroke-width="1.25"/>' +
      // Upper narrow cylindrical tube tip peeking into gripper cradle
      '<rect x="115" y="55" width="28" height="31" fill="#A6B1C4" stroke="#4D5A70" stroke-width="1"/>' +
      '<line x1="129" y1="78" x2="129" y2="86" stroke="#2D384D" stroke-width="0.9"/>' +
      // Large horizontally striated pale lavender-gray cop (flat bottom, no whorl)
      '<path d="' + copPoly + '" fill="#E3E9F5"/>' +
      '<g clip-path="url(#d1CopClip)">' + striations + '</g>' +
      '<path d="' + copPoly + '" fill="none" stroke="#6E7E9C" stroke-width="0.9"/>' +
      // Vertical dashed center axis line down the cop
      '<line x1="129" y1="86" x2="129" y2="308" stroke="#36445C" stroke-width="0.95" stroke-dasharray="4.5,3" opacity="0.72"/>' +
      // Detailed black-and-gray technical CAD gripper head assembly
      '<g transform="rotate(' + tilt + ', 42, 52)">' +
        // Left hanging side lug behind/left of guide post
        '<path d="M24,54 H34 V86 H26 V78 H24 Z" fill="#C6CEE0" stroke="#15181F" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<line x1="29" y1="54" x2="29" y2="84" stroke="#15181F" stroke-width="1.3"/>' +
        // Left sloped cap over guide post with pivot boss
        '<path d="M12,38 Q12,31 19,29 L48,14 H56 V54 H22 L12,42 Z" fill="#C8D0E0" stroke="#15181F" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<path d="M19,31 L48,17 L50,23 L22,35 Z" fill="#15181F"/>' +
        '<circle cx="17.5" cy="38" r="3.4" fill="#15181F"/>' +
        '<circle cx="17.5" cy="38" r="1.2" fill="#AEB8CB"/>' +
        // Stepped dark frame collar on top of vertical post
        '<rect x="33" y="48" width="19" height="8" fill="#B5BFCF" stroke="#15181F" stroke-width="1.4"/>' +
        '<rect x="52" y="13" width="49" height="77" fill="#15181F"/>' +
        // Central mechanical cutaway cavities (pale gray inside crisp black frame)
        '<rect x="55" y="17" width="10" height="19" fill="#C8D0E0"/>' +
        '<rect x="55" y="40" width="10" height="17" fill="#C8D0E0"/>' +
        '<rect x="55" y="61" width="10" height="24" fill="#C8D0E0"/>' +
        '<rect x="69" y="17" width="27" height="22" fill="#C8D0E0"/>' +
        '<rect x="69" y="43" width="27" height="22" fill="#C8D0E0"/>' +
        '<rect x="69" y="69" width="27" height="17" fill="#C8D0E0"/>' +
        // Bolt heads & internal horizontal slide rod
        '<rect x="56" y="21" width="7" height="7" fill="#15181F"/>' +
        '<rect x="56" y="66" width="7" height="8" fill="#15181F"/>' +
        '<rect x="74" y="24" width="16" height="8" fill="#9AA5BA" stroke="#15181F" stroke-width="1.2"/>' +
        '<rect x="74" y="49" width="16" height="8" fill="#9AA5BA" stroke="#15181F" stroke-width="1.2"/>' +
        '<line x1="12" y1="38" x2="108" y2="38" stroke="#15181F" stroke-width="2.1"/>' +
        // Right intermediate flange block stepping down
        '<path d="M101,16 H109 V72 H101 Z" fill="#C4CCD9" stroke="#15181F" stroke-width="1.4"/>' +
        '<path d="M109,24 H116 V64 H109 Z" fill="#15181F"/>' +
        // Right horizontal pneumatic gripper head with concave arch cradling cop tip
        '<path d="M114,24 H146 Q153,24 154,32 V49 H158 V58 H151 L147,54 Q130,42 114,56 Z" fill="#BFC7D8" stroke="#15181F" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<path d="M111,58 Q130,43 149,58 L149,51 Q130,36 111,51 Z" fill="#15181F"/>' +
        '<rect x="114" y="28" width="32" height="15" rx="2" fill="#B0BACB" stroke="#4D586E" stroke-width="0.9"/>' +
        '<line x1="115" y1="24" x2="115" y2="56" stroke="#15181F" stroke-width="1.3"/>' +
        (o.press ? '<circle cx="130" cy="36" r="5" fill="#29C429" stroke="#145814" stroke-width="0.9"/>' : '') +
      '</g>' +
      '</svg>';
  }

  // ===== DUAL DOFFER ARMS (D4 & D7 — 1:1 to d4_ref_left.png & d4_ref_right.png) =====
  function renderDualDofferArms(swivel, armPos) {
    const dy = armPos === 'down' ? 24 : armPos === 'mid' ? 12 : 0;
    const ang = swivel === 'out' ? 11 : 0;
    const cadArm = function (ox, oy) {
      return '<g transform="translate(' + ox + ',' + oy + ')">' +
        '<rect x="10" y="18" width="8" height="94" fill="#E3E8F3" stroke="none"/>' +
        '<line x1="10" y1="18" x2="10" y2="112" stroke="#1B1F27" stroke-width="1.15"/>' +
        '<line x1="18" y1="18" x2="18" y2="112" stroke="#1B1F27" stroke-width="1.15"/>' +
        '<path d="M6,19 H10 V31 H7 V27 H6 Z" fill="#C6CEE0" stroke="#181C24" stroke-width="0.95"/>' +
        '<path d="M1,11 Q1,8 5,7 L19,1 H22 V18 H6 L1,13 Z" fill="#C8D0E0" stroke="#181C24" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<circle cx="4" cy="11" r="1.6" fill="#181C24"/>' +
        '<rect x="20" y="1" width="20" height="32" fill="#181C24"/>' +
        '<rect x="22" y="3" width="4.5" height="7.5" fill="#C8D0E0"/>' +
        '<rect x="22" y="12.5" width="4.5" height="7" fill="#C8D0E0"/>' +
        '<rect x="22" y="21.5" width="4.5" height="9" fill="#C8D0E0"/>' +
        '<rect x="28.5" y="3" width="9.5" height="8.5" fill="#C8D0E0"/>' +
        '<rect x="28.5" y="13.5" width="9.5" height="8.5" fill="#C8D0E0"/>' +
        '<rect x="28.5" y="24" width="9.5" height="7" fill="#C8D0E0"/>' +
        '<line x1="1" y1="11" x2="43" y2="11" stroke="#181C24" stroke-width="1.2"/>' +
        '<path d="M40,5 H56 Q59,5 59,9 V15 H61 V19 H58 L56,17 Q48,12 40,18 Z" fill="#C2CADB" stroke="#181C24" stroke-width="1.05" stroke-linejoin="round"/>' +
        '<path d="M40,18 Q48,12 57,18 L57,15 Q48,9 40,15 Z" fill="#181C24"/>' +
      '</g>';
    };
    return '<svg viewBox="0 0 220 184" width="220" height="184">' +
      // 6 exact 3D HMI LEDs matching D4.jpg
      led3dSvg(24, 20, 'off', 5.0) +
      led3dSvg(196, 20, 'off', 5.0) +
      led3dSvg(101, 18, swivel === 'out' ? 'green' : 'off', 5.2) +
      led3dSvg(119, 18, swivel === 'out' ? 'green' : 'green', 5.2) +
      led3dSvg(110, 52, 'red', 5.0) +
      led3dSvg(110, 148, 'red', 5.0) +
      // Left tilted CAD arm
      '<g transform="translate(0,' + dy + ') rotate(-' + ang + ', 36, 48)">' + cadArm(18, 42) + '</g>' +
      // Right mirrored tilted CAD arm
      '<g transform="translate(220,' + dy + ') scale(-1,1) rotate(-' + ang + ', 36, 48)">' + cadArm(18, 42) + '</g>' +
    '</svg>';
  }

  // ===== D4 Mini Arm + Striated Cop + 2 LEDs (1:1 to d4_ref_right.png) =====
  function renderD4MiniArmCop(opts) {
    const o = opts || {};
    let stripes = '';
    for (let y = 92; y <= 146; y += 2.6) {
      stripes += '<line x1="56" y1="' + y.toFixed(1) + '" x2="96" y2="' + y.toFixed(1) + '" stroke="#6E7C98" stroke-width="1"/>';
    }
    const copPoly = 'M68,90 L84,90 L96,112 L96,147 L56,147 L56,112 Z';
    return '<svg viewBox="0 0 118 156" width="' + (o.w || 114) + '" height="' + (o.h || 150) + '">' +
      '<defs><clipPath id="d4CopClip"><path d="' + copPoly + '"/></clipPath></defs>' +
      // Off LED centered above gripper head
      led3dSvg(42, 12, 'off', 5.0) +
      // Green LED between guide post and cop shoulder
      led3dSvg(46, 86, 'green', 5.2) +
      // Mini CAD arm
      '<g transform="translate(8,26)">' +
        '<rect x="12" y="18" width="9" height="96" fill="#E3E8F3" stroke="none"/>' +
        '<line x1="12" y1="18" x2="12" y2="114" stroke="#181C24" stroke-width="1.15"/>' +
        '<line x1="21" y1="18" x2="21" y2="114" stroke="#181C24" stroke-width="1.15"/>' +
        '<path d="M7,19 H12 V32 H8 V28 H7 Z" fill="#C6CEE0" stroke="#181C24" stroke-width="1"/>' +
        '<path d="M2,12 Q2,8 6,7 L21,1 H25 V19 H7 L2,14 Z" fill="#C8D0E0" stroke="#181C24" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<circle cx="5" cy="12" r="1.8" fill="#181C24"/>' +
        '<rect x="22" y="1" width="22" height="34" fill="#181C24"/>' +
        '<rect x="24" y="3" width="5" height="8" fill="#C8D0E0"/>' +
        '<rect x="24" y="13" width="5" height="8" fill="#C8D0E0"/>' +
        '<rect x="24" y="23" width="5" height="10" fill="#C8D0E0"/>' +
        '<rect x="31" y="3" width="11" height="9" fill="#C8D0E0"/>' +
        '<rect x="31" y="14" width="11" height="9" fill="#C8D0E0"/>' +
        '<rect x="31" y="25" width="11" height="8" fill="#C8D0E0"/>' +
        '<line x1="2" y1="12" x2="46" y2="12" stroke="#181C24" stroke-width="1.2"/>' +
        '<path d="M44,6 H62 Q66,6 66,11 V17 H69 V21 H65 L63,19 Q54,14 44,20 Z" fill="#C2CADB" stroke="#181C24" stroke-width="1.05" stroke-linejoin="round"/>' +
        '<path d="M44,20 Q54,13 64,20 L64,17 Q54,10 44,17 Z" fill="#181C24"/>' +
        (o.press ? '<circle cx="54" cy="12" r="4" fill="#29C429" stroke="#145814" stroke-width="0.8"/>' : '') +
      '</g>' +
      // Smaller striated cop lower-right
      '<rect x="68" y="75" width="16" height="15" fill="#A6B1C4" stroke="#535F76" stroke-width="0.9"/>' +
      '<path d="' + copPoly + '" fill="#E3E8F4"/>' +
      '<g clip-path="url(#d4CopClip)">' + stripes + '</g>' +
      '<path d="' + copPoly + '" fill="none" stroke="#5A667E" stroke-width="0.9"/>' +
      '<line x1="76" y1="76" x2="76" y2="147" stroke="#2D3648" stroke-width="0.8" stroke-dasharray="3,2"/>' +
    '</svg>';
  }

  // ===== D7: Teaching 8-Color Heights Chart (1:1 to d7_ref_bars.png) =====
  function renderTeachingBars(checked, selIdx) {
    const segTube = function (x, y, w, h, fill, stroke, segStep, active) {
      let lines = '';
      for (let sy = y + segStep; sy < y + h - 2; sy += segStep) {
        lines += '<line x1="' + x + '" y1="' + sy + '" x2="' + (x + w) + '" y2="' + sy + '" stroke="' + stroke + '" stroke-width="0.9"/>';
      }
      let zigzag = '';
      if (active) {
        let lp = 'M' + (x - 4) + ',' + y;
        let rp = 'M' + (x + w + 4) + ',' + y;
        for (let zy = y + 6; zy <= y + h; zy += 12) {
          lp += ' L' + (x - 1) + ',' + zy + ' L' + (x - 4) + ',' + Math.min(y + h, zy + 6);
          rp += ' L' + (x + w + 1) + ',' + zy + ' L' + (x + w + 4) + ',' + Math.min(y + h, zy + 6);
        }
        zigzag = '<path d="' + lp + '" fill="none" stroke="#538CE6" stroke-width="3.4" stroke-linejoin="round"/>' +
          '<path d="' + rp + '" fill="none" stroke="#538CE6" stroke-width="3.4" stroke-linejoin="round"/>';
      }
      return zigzag +
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="1" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>' +
        lines;
    };

    const miniGripper = function (x, y, fill, stroke, flipped) {
      const f = fill || '#B4BCCE';
      const s = stroke || '#4C566A';
      if (flipped) {
        return '<path d="M' + x + ',' + y + ' H' + (x + 18) + ' V' + (y + 13) + ' H' + (x + 12) + ' Q' + (x + 7) + ',' + (y + 8) + ' ' + x + ',' + (y + 11) + ' Z" fill="' + f + '" stroke="' + s + '" stroke-width="0.9" stroke-linejoin="round"/>';
      }
      return '<path d="M' + x + ',' + y + ' H' + (x + 18) + ' V' + (y - 3) + ' H' + (x + 21) + ' V' + (y + 11) + ' H' + (x + 14) + ' Q' + (x + 8) + ',' + (y + 6) + ' ' + x + ',' + (y + 8) + ' Z" fill="' + f + '" stroke="' + s + '" stroke-width="0.9" stroke-linejoin="round"/>';
    };

    const miniStriatedCop = function (cx, yTop, h) {
      const w = 22;
      const xL = cx - w / 2;
      const xR = cx + w / 2;
      const ySh = yTop + 34;
      const yBot = yTop + h;
      const poly = 'M' + (cx - 4) + ',' + (yTop + 8) + ' L' + (cx + 4) + ',' + (yTop + 8) +
        ' L' + xR + ',' + ySh + ' L' + xR + ',' + yBot + ' L' + xL + ',' + yBot + ' L' + xL + ',' + ySh + ' Z';
      let st = '';
      for (let sy = yTop + 12; sy < yBot; sy += 3.2) {
        st += '<line x1="' + (xL - 1) + '" y1="' + sy.toFixed(1) + '" x2="' + (xR + 1) + '" y2="' + sy.toFixed(1) + '" stroke="#738099" stroke-width="1"/>';
      }
      const cid = 'd7Cop_' + Math.round(cx);
      return '<defs><clipPath id="' + cid + '"><path d="' + poly + '"/></clipPath></defs>' +
        // Yellow top cap tip
        '<rect x="' + (cx - 4.2) + '" y="' + yTop + '" width="8.4" height="8" fill="#FBE234" stroke="#8C7B20" stroke-width="0.6"/>' +
        // Striated cop body
        '<path d="' + poly + '" fill="#DDE3F0"/>' +
        '<g clip-path="url(#d7Cop_' + Math.round(cx) + ')">' + st + '</g>' +
        '<path d="' + poly + '" fill="none" stroke="#6E7A92" stroke-width="0.8"/>' +
        // Yellow base collar
        '<rect x="' + (xL - 1) + '" y="' + yBot + '" width="' + (w + 2) + '" height="4.5" fill="#FBE234" stroke="#8C7B20" stroke-width="0.5"/>';
    };

    const barCol = function (idx, onCol) { return checked[idx] ? onCol : '#C9D0DF'; };
    const barStr = function (idx, onStr) { return checked[idx] ? onStr : '#6E778A'; };

    return '<svg viewBox="0 0 218 416" width="218" height="416">' +
      // ===== UPPER SECTION: BobbinTray with 4 pockets + 5 guide posts + 5 color stations =====
      // 5 double-line thin vertical guide posts framing the 4 peg stations
      [10, 48, 86, 124, 162].map(function (gx) {
        return '<rect x="' + gx + '" y="94" width="3" height="66" fill="#DCE2EE" stroke="#7A8396" stroke-width="0.8"/>';
      }).join('') +
      // Bottom conveyor tray rail & 4 rounded U-shaped cups/pockets
      '<rect x="6" y="160" width="166" height="46" fill="#ECEFF6" stroke="#5A6376" stroke-width="1"/>' +
      '<line x1="6" y1="168" x2="172" y2="168" stroke="#4D5566" stroke-width="1.2"/>' +
      [29, 67, 105, 143].map(function (px) {
        return '<path d="M' + (px - 14) + ',168 H' + (px + 14) + ' V184 Q' + px + ',202 ' + (px - 14) + ',184 Z" fill="#C4CCE0" stroke="#5D677B" stroke-width="0.9"/>' +
          '<rect x="' + (px - 8) + '" y="157" width="16" height="3" fill="#2A303C"/>';
      }).join('') +
      '<line x1="48" y1="168" x2="48" y2="206" stroke="#7D8699" stroke-width="0.8"/>' +
      '<line x1="86" y1="168" x2="86" y2="206" stroke="#7D8699" stroke-width="0.8"/>' +
      '<line x1="124" y1="168" x2="124" y2="206" stroke="#7D8699" stroke-width="0.8"/>' +
      // Station 1: White empty tube below + sky-blue segmented tube hovering above
      '<rect x="23" y="96" width="12" height="61" rx="1" fill="#F8F9FC" stroke="#7C8599" stroke-width="0.9"/>' +
      segTube(23, 18, 12, 70, barCol(0, '#9EC0EB'), barStr(0, '#46689E'), 10, selIdx === 0) +
      miniGripper(21, 9, '#B8C0D0', '#4D5566') +
      // Station 2: White empty tube below + lime-green segmented tube overlapping top
      '<rect x="61" y="96" width="12" height="61" rx="1" fill="#F8F9FC" stroke="#7C8599" stroke-width="0.9"/>' +
      segTube(61, 28, 12, 74, barCol(1, '#7CE032'), barStr(1, '#367A18'), 10, selIdx === 1) +
      miniGripper(59, 19, '#B8C0D0', '#4D5566') +
      // Station 3: Full dark maroon-brown segmented tube + maroon gripper hovering above
      segTube(99, 80, 12, 77, barCol(2, '#723026'), barStr(2, '#421A14'), 10, selIdx === 2) +
      miniGripper(96, 56, '#7E3228', '#421A14', true) +
      // Station 4: Full bright yellow segmented tube + gray gripper directly on top
      segTube(137, 92, 12, 65, barCol(3, '#FCE832'), barStr(3, '#9E881A'), 10, selIdx === 3) +
      miniGripper(135, 83, '#B8C0D0', '#4D5566') +
      // Station 5 (far right outside tray): Floating gold/ochre segmented tube extending below tray rail
      segTube(182, 134, 12, 78, barCol(4, '#DFB848'), barStr(4, '#8A6F20'), 10, selIdx === 4) +
      miniGripper(180, 125, '#B8C0D0', '#4D5566') +

      // ===== LOWER SECTION: 5 Striated Gray Cops + 3 Segmented Teaching Bars + 2 Off LEDs =====
      miniStriatedCop(22, 260, 106) +
      miniStriatedCop(59, 260, 106) +
      miniStriatedCop(96, 260, 106) +
      miniStriatedCop(133, 260, 106) +
      miniStriatedCop(170, 260, 106) +
      // Black jagged spindle rail with triangular separators beneath the 5 cops
      '<rect x="10" y="370.5" width="172" height="5" fill="#1F2430"/>' +
      [40.5, 77.5, 114.5, 151.5].map(function (tx) {
        return '<polygon points="' + (tx - 5) + ',370.5 ' + (tx + 5) + ',370.5 ' + tx + ',361" fill="#1F2430"/>';
      }).join('') +
      // Teaching Bar 6 (between cop 1 & cop 2): lavender-white segmented tube with blue zigzag ribbon when selected
      segTube(34, 248, 13, 104, barCol(5, '#E8ECF6'), barStr(5, '#5C6982'), 10, selIdx === 5) +
      miniGripper(32, 239, '#C4CCD9', '#4D5566') +
      // Teaching Bar 7 (between cop 2 & cop 3): deep leaf-green segmented tube
      segTube(71, 262, 12, 92, barCol(6, '#4CA832'), barStr(6, '#266016'), 10, selIdx === 6) +
      miniGripper(69, 253, '#B8C0D0', '#4D5566') +
      // Teaching Bar 8 (between cop 3 & cop 4): crimson-red segmented tube
      segTube(108, 272, 12, 90, barCol(7, '#E04242'), barStr(7, '#8C1E1E'), 10, selIdx === 7) +
      miniGripper(106, 263, '#B8C0D0', '#4D5566') +
      // 2 exact 3D dark-olive OFF LEDs centered beneath cops 2 & 4
      led3dSvg(77.5, 392, 'off', 5.0) +
      led3dSvg(133, 392, 'off', 5.0) +
    '</svg>';
  }

  // ===== D1/D6 Miniature Doffing Status Icon (1:1 to d1_ref_btns.png & d6_zoom_bottom.png) =====
  function renderDoffStepMini(noBorder) {
    const vb = noBorder ? '16 12.5 166 56' : '0 0 198 88';
    const w = noBorder ? 196 : 198;
    const h = noBorder ? 66 : 88;
    return '<svg viewBox="' + vb + '" width="' + w + '" height="' + h + '">' +
      (noBorder ? '' : '<rect x="1.5" y="1.5" width="195" height="85" rx="3" fill="none" stroke="#5B6880" stroke-width="1.25"/>') +
      // Left half: Peg tray + left arrow
      '<line x1="20" y1="68" x2="104" y2="68" stroke="#222938" stroke-width="2.6"/>' +
      '<rect x="27" y="65" width="12" height="4" fill="#222938"/>' +
      '<rect x="55" y="65" width="12" height="4" fill="#222938"/>' +
      '<rect x="83" y="65" width="12" height="4" fill="#222938"/>' +
      '<rect x="44" y="66" width="3" height="3" fill="#222938"/>' +
      '<rect x="72" y="66" width="3" height="3" fill="#222938"/>' +
      '<rect x="31.5" y="34" width="3" height="32" fill="#4D70A1" stroke="#22304A" stroke-width="0.6"/>' +
      '<rect x="59.5" y="34" width="3" height="32" fill="#4D70A1" stroke="#22304A" stroke-width="0.6"/>' +
      '<rect x="87.5" y="34" width="3" height="32" fill="#4D70A1" stroke="#22304A" stroke-width="0.6"/>' +
      // Thin left arrow above pegs 1-2
      '<line x1="56" y1="22" x2="31" y2="22" stroke="#3F4A5F" stroke-width="1.2"/>' +
      '<polyline points="36,18.5 30,22 36,25.5" fill="none" stroke="#3F4A5F" stroke-width="1.2" stroke-linejoin="round"/>' +
      // Right half: Miniature double-sided spinning frame cross-section
      '<rect x="148" y="13" width="8" height="55" fill="#E3E8F4" stroke="#242E40" stroke-width="1.1"/>' +
      // Vertical drafting/guide rods flanking the central tower
      '<line x1="143" y1="16" x2="143" y2="41" stroke="#2E384B" stroke-width="1.2"/>' +
      '<line x1="139" y1="20" x2="139" y2="42" stroke="#2E384B" stroke-width="1.1"/>' +
      '<line x1="161" y1="16" x2="161" y2="41" stroke="#2E384B" stroke-width="1.2"/>' +
      '<line x1="165" y1="20" x2="165" y2="42" stroke="#2E384B" stroke-width="1.1"/>' +
      '<line x1="146" y1="13" x2="158" y2="13" stroke="#242E40" stroke-width="1.3"/>' +
      // Symmetric angled doffer gripper brackets jutting left & right
      '<polygon points="148,37 137,43 134,39 138,48 143,48 148,43" fill="#DCE3F2" stroke="#242E40" stroke-width="0.95" stroke-linejoin="round"/>' +
      '<polygon points="156,37 167,43 170,39 166,48 161,48 156,43" fill="#DCE3F2" stroke="#242E40" stroke-width="0.95" stroke-linejoin="round"/>' +
      // Two slim vivid-blue conical cops standing on left & right lower rails
      '<polygon points="139.5,49 142.5,56 142.5,67 136.5,67 136.5,56" fill="#3282C8" stroke="#1E4168" stroke-width="0.8"/>' +
      '<polygon points="164.5,49 167.5,56 167.5,67 161.5,67 161.5,56" fill="#3282C8" stroke="#1E4168" stroke-width="0.8"/>' +
      // Base feet
      '<line x1="133" y1="68" x2="171" y2="68" stroke="#242E40" stroke-width="1.8"/>' +
      '<rect x="137" y="65" width="5" height="3" fill="#242E40"/>' +
      '<rect x="162" y="65" width="5" height="3" fill="#242E40"/>' +
      '<line x1="145" y1="53" x2="145" y2="68" stroke="#242E40" stroke-width="1.1"/>' +
      '<line x1="159" y1="53" x2="159" y2="68" stroke="#242E40" stroke-width="1.1"/>' +
    '</svg>';
  }

  // ===== D3 Timer Column Icons (1:1 to d3_ref_icons.png) =====
  function renderTimerIcon(idx) {
    const miniDofferCad = function (ox, oy, postH) {
      return '<g transform="translate(' + ox + ',' + oy + ')">' +
        // Open-bottom slim vertical guide post
        '<rect x="13" y="20" width="9" height="' + (postH - 20) + '" fill="#E3E8F3" stroke="none"/>' +
        '<line x1="13" y1="20" x2="13" y2="' + postH + '" stroke="#1A1E26" stroke-width="1.15"/>' +
        '<line x1="22" y1="20" x2="22" y2="' + postH + '" stroke="#1A1E26" stroke-width="1.15"/>' +
        // Left side lug
        '<path d="M8,21 H13 V34 H9 V30 H8 Z" fill="#C6CEE0" stroke="#181C24" stroke-width="1"/>' +
        // Left sloped cap + pivot boss
        '<path d="M2,13 Q2,9 6,8 L22,1 H26 V20 H7 L2,15 Z" fill="#C8D0E0" stroke="#181C24" stroke-width="1.15" stroke-linejoin="round"/>' +
        '<circle cx="5" cy="13" r="2" fill="#181C24"/>' +
        // Central black CAD cutaway block
        '<rect x="23" y="1" width="24" height="36" fill="#181C24"/>' +
        '<rect x="25" y="3" width="5" height="9" fill="#C8D0E0"/>' +
        '<rect x="25" y="14" width="5" height="8" fill="#C8D0E0"/>' +
        '<rect x="25" y="24" width="5" height="10" fill="#C8D0E0"/>' +
        '<rect x="32" y="3" width="13" height="10" fill="#C8D0E0"/>' +
        '<rect x="32" y="15" width="13" height="10" fill="#C8D0E0"/>' +
        '<rect x="32" y="27" width="13" height="8" fill="#C8D0E0"/>' +
        '<rect x="34" y="6.5" width="8" height="3.5" fill="#909BB2" stroke="#181C24" stroke-width="0.7"/>' +
        '<rect x="34" y="18.5" width="8" height="3.5" fill="#909BB2" stroke="#181C24" stroke-width="0.7"/>' +
        '<line x1="2" y1="13" x2="50" y2="13" stroke="#181C24" stroke-width="1.3"/>' +
        // Right intermediate flange
        '<rect x="47" y="3" width="5" height="25" fill="#C4CCD9" stroke="#181C24" stroke-width="1"/>' +
        // Right pneumatic gripper head with concave arch
        '<path d="M52,7 H69 Q73,7 73,12 V19 H76 V23 H72 L70,21 Q61,15 52,22 Z" fill="#C2CADB" stroke="#181C24" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<path d="M51,22 Q61,15 71,22 L71,19 Q61,12 51,19 Z" fill="#181C24"/>' +
        '<rect x="53" y="9" width="15" height="6" rx="1" fill="#B2BCCF" stroke="#535E74" stroke-width="0.7"/>' +
      '</g>';
    };

    const miniClock = function (cx, cy, r) {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 1.8) + '" fill="#F5F7FC"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFFFFF" stroke="#768DBA" stroke-width="1.35"/>' +
        '<line x1="' + cx + '" y1="' + (cy - r + 1.2) + '" x2="' + cx + '" y2="' + (cy - r + 3.2) + '" stroke="#768DBA" stroke-width="0.9"/>' +
        '<line x1="' + cx + '" y1="' + (cy + r - 3.2) + '" x2="' + cx + '" y2="' + (cy + r - 1.2) + '" stroke="#768DBA" stroke-width="0.9"/>' +
        '<line x1="' + (cx - r + 1.2) + '" y1="' + cy + '" x2="' + (cx - r + 3.2) + '" y2="' + cy + '" stroke="#768DBA" stroke-width="0.9"/>' +
        '<line x1="' + (cx + r - 3.2) + '" y1="' + cy + '" x2="' + (cx + r - 1.2) + '" y2="' + cy + '" stroke="#768DBA" stroke-width="0.9"/>' +
        '<polyline points="' + cx + ',' + (cy - r * 0.62) + ' ' + cx + ',' + cy + ' ' + (cx + r * 0.56) + ',' + cy + '" fill="none" stroke="#5A72A0" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>';
    };

    if (idx === 0) {
      // Manometer (bar) + Clock + Doffer CAD + Down blue arrow + striated mini cop
      let stripes = '';
      for (let y = 114; y <= 136; y += 2.6) {
        stripes += '<line x1="65" y1="' + y.toFixed(1) + '" x2="99" y2="' + y.toFixed(1) + '" stroke="#6E7B96" stroke-width="1"/>';
      }
      return '<svg viewBox="0 0 144 148" width="144" height="148">' +
        '<defs><clipPath id="d3CopClip"><path d="M74,113 L90,113 L99,137 L65,137 Z"/></clipPath></defs>' +
        // Manometer gauge + bar label
        '<circle cx="48" cy="21" r="15.5" fill="#F5F7FC"/>' +
        '<circle cx="48" cy="21" r="13.8" fill="#FFFFFF" stroke="#5C74A4" stroke-width="1.3"/>' +
        '<path d="M38,27 A12,12 0 1 1 58,27" fill="none" stroke="#859AC2" stroke-width="1.2" stroke-dasharray="1.5,2.5"/>' +
        '<line x1="42" y1="26" x2="55" y2="14" stroke="#2D4A82" stroke-width="2" stroke-linecap="round"/>' +
        '<circle cx="48" cy="21" r="1.8" fill="#2D4A82"/>' +
        '<text x="64" y="13" font-size="9.5" fill="#506284">bar</text>' +
        // Clock top-right
        miniClock(92, 31, 13.5) +
        // Doffer CAD
        miniDofferCad(26, 46, 86) +
        // Fat sky-blue DOWN arrow with white halo
        '<path d="M78,76 H86 V90 H91 L82,100 L73,90 H78 Z" fill="#6E9CE8" stroke="#F4F6FC" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M78,76 H86 V90 H91 L82,100 L73,90 H78 Z" fill="#6E9CE8" stroke="#3B6BB8" stroke-width="0.9" stroke-linejoin="round"/>' +
        // Mini striated conical cop
        '<rect x="74" y="102" width="16" height="11" fill="#A6B1C4" stroke="#546078" stroke-width="0.9"/>' +
        '<path d="M74,113 L90,113 L99,137 L65,137 Z" fill="#E3E8F4"/>' +
        '<g clip-path="url(#d3CopClip)">' + stripes + '</g>' +
        '<path d="M74,113 L90,113 L99,137 L65,137 Z" fill="none" stroke="#5A667E" stroke-width="0.9"/>' +
        '<line x1="82" y1="103" x2="82" y2="137" stroke="#2D3648" stroke-width="0.8" stroke-dasharray="3,2"/>' +
      '</svg>';
    }
    if (idx === 1) {
      // Clockwise curved arrow + Clock + Doffer CAD + horizontal double blue arrows split across post
      return '<svg viewBox="0 0 144 148" width="144" height="148">' +
        // Dark curved clockwise arrow above gripper head
        '<path d="M47,33 Q56,18 68,21" fill="none" stroke="#424959" stroke-width="3.2" stroke-linecap="round"/>' +
        '<polygon points="65,15 74,22 64,26" fill="#424959"/>' +
        miniClock(96, 29, 13.5) +
        miniDofferCad(30, 46, 86) +
        // Horizontal double-headed sky-blue arrow across vertical post
        '<path d="M16,101 L25,93 V97.5 H42 V104.5 H25 V109 Z" fill="#6E9CE8" stroke="#F4F6FC" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M16,101 L25,93 V97.5 H42 V104.5 H25 V109 Z" fill="#6E9CE8" stroke="#3B6BB8" stroke-width="0.9" stroke-linejoin="round"/>' +
        '<path d="M76,101 L67,93 V97.5 H53 V104.5 H67 V109 Z" fill="#6E9CE8" stroke="#F4F6FC" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M76,101 L67,93 V97.5 H53 V104.5 H67 V109 Z" fill="#6E9CE8" stroke="#3B6BB8" stroke-width="0.9" stroke-linejoin="round"/>' +
      '</svg>';
    }
    if (idx === 2) {
      // Doffer CAD + UP blue arrow + small circular indicator + detailed 3-phase motor with BLUE terminal box
      return '<svg viewBox="0 0 144 148" width="144" height="148">' +
        miniDofferCad(14, 46, 86) +
        // Fat sky-blue UP arrow
        '<path d="M62,102 V88 H57 L66,78 L75,88 H70 V102 Z" fill="#6E9CE8" stroke="#F4F6FC" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M62,102 V88 H57 L66,78 L75,88 H70 V102 Z" fill="#6E9CE8" stroke="#3B6BB8" stroke-width="0.9" stroke-linejoin="round"/>' +
        // Subtle small circular indicator/plug left of motor
        '<circle cx="65" cy="121" r="7" fill="#E8ECF4" stroke="#B6C0D4" stroke-width="1"/>' +
        '<circle cx="65" cy="121" r="2.2" fill="#9AA5BC"/>' +
        // Detailed miniature 3-phase motor with bright BLUE center terminal box
        '<path d="M78,113 H84 V105 H88 V101 H116 V103 H122 Q127,103 127,109 V120 Q127,126 122,126 H116 V129 H118 V132 H86 V129 H88 V126 H84 V118 H78 Z" fill="#F2F5FC" stroke="#F2F5FC" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="79" y="114" width="6" height="3.2" fill="#8C96AA" stroke="#4D5566" stroke-width="0.9"/>' +
        '<rect x="85" y="106" width="4" height="19" fill="#9CA6BA" stroke="#4D5566" stroke-width="0.9"/>' +
        '<rect x="89" y="102" width="27" height="24" rx="1.5" fill="#7D889C" stroke="#434B5C" stroke-width="1.1"/>' +
        '<line x1="89" y1="106" x2="116" y2="106" stroke="#4F586A" stroke-width="0.9"/>' +
        '<line x1="89" y1="109.5" x2="116" y2="109.5" stroke="#4F586A" stroke-width="0.9"/>' +
        '<line x1="89" y1="113" x2="116" y2="113" stroke="#4F586A" stroke-width="0.9"/>' +
        '<line x1="89" y1="116.5" x2="116" y2="116.5" stroke="#4F586A" stroke-width="0.9"/>' +
        '<line x1="89" y1="120" x2="116" y2="120" stroke="#4F586A" stroke-width="0.9"/>' +
        '<line x1="89" y1="123.5" x2="116" y2="123.5" stroke="#4F586A" stroke-width="0.9"/>' +
        '<rect x="90" y="126.5" width="24" height="2.2" fill="#8C96AA" stroke="#434B5C" stroke-width="0.8"/>' +
        '<rect x="88" y="128.5" width="28" height="2.2" fill="#7D889C" stroke="#434B5C" stroke-width="0.8"/>' +
        '<path d="M116,104 H121 Q125,104 125,109 V119 Q125,124 121,124 H116 Z" fill="#9CA6BA" stroke="#434B5C" stroke-width="1"/>' +
        '<rect x="96.5" y="109" width="12" height="11" fill="#4AA0F2" stroke="#1F5EA8" stroke-width="1.1"/>' +
      '</svg>';
    }
    // 3: Clock top-left + miniature Traveling Cleaner above + counter-clockwise arrow + Doffer CAD lower
    return '<svg viewBox="0 0 144 148" width="144" height="148">' +
      miniClock(38, 22, 13.5) +
      // Miniature traveling cleaner directly above gripper head
      '<g transform="translate(52,2)">' +
        '<line x1="4" y1="16" x2="48" y2="2" stroke="#7A8396" stroke-width="0.9"/>' +
        '<line x1="4" y1="20" x2="48" y2="6" stroke="#7A8396" stroke-width="0.9"/>' +
        '<polygon points="18,6 30,2 34,9 22,13" fill="#464E5E" stroke="#1E222B" stroke-width="0.85"/>' +
        // 4 hanging hoses: lime-green, short purple, long purple, lime-green
        '<path d="M18,12 L13,18 L13,48" fill="none" stroke="#6EB828" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M18,12 L13,18 L13,48" fill="none" stroke="#B6F26A" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<line x1="22" y1="12" x2="22" y2="30" stroke="#6A5A86" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M27,10 L29,16 L29,51" fill="none" stroke="#5A4B75" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M32,8 L39,16 L39,49" fill="none" stroke="#6EB828" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M32,8 L39,16 L39,49" fill="none" stroke="#B6F26A" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</g>' +
      // Dark curved counter-clockwise arrow curving UP-LEFT
      '<path d="M48,59 Q38,47 26,50" fill="none" stroke="#424959" stroke-width="3.2" stroke-linecap="round"/>' +
      '<polygon points="30,44 21,51 31,54" fill="#424959"/>' +
      miniDofferCad(38, 62, 70) +
    '</svg>';
  }

  // ===== D5: Manual 2 Column Diagrams (1:1 to d5_ref_top.png & d5_ref_cols.png) =====
  function renderManual2Diagram(idx, active) {
    const tFill = active ? '#44D838' : '#7CB0F2';
    const tStroke = active ? '#1D7C16' : '#4C78BF';
    const cadArm = function (ox, oy, postH) {
      return '<g transform="translate(' + ox + ',' + oy + ')">' +
        '<rect x="11" y="18" width="9" height="' + (postH - 18) + '" fill="#E3E8F3" stroke="none"/>' +
        '<line x1="11" y1="18" x2="11" y2="' + postH + '" stroke="#1A1E26" stroke-width="1.15"/>' +
        '<line x1="20" y1="18" x2="20" y2="' + postH + '" stroke="#1A1E26" stroke-width="1.15"/>' +
        '<path d="M6,19 H11 V32 H7 V28 H6 Z" fill="#C6CEE0" stroke="#181C24" stroke-width="0.95"/>' +
        '<path d="M1,12 Q1,8 5,7 L20,1 H24 V19 H6 L1,14 Z" fill="#C8D0E0" stroke="#181C24" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<circle cx="4" cy="12" r="1.7" fill="#181C24"/>' +
        '<rect x="21" y="1" width="21" height="33" fill="#181C24"/>' +
        '<rect x="23" y="3" width="4.8" height="7.8" fill="#C8D0E0"/>' +
        '<rect x="23" y="13" width="4.8" height="7.5" fill="#C8D0E0"/>' +
        '<rect x="23" y="22.5" width="4.8" height="9.2" fill="#C8D0E0"/>' +
        '<rect x="30" y="3" width="10" height="8.5" fill="#C8D0E0"/>' +
        '<rect x="30" y="13.5" width="10" height="8.5" fill="#C8D0E0"/>' +
        '<rect x="30" y="24" width="10" height="7.5" fill="#C8D0E0"/>' +
        '<line x1="1" y1="12" x2="45" y2="12" stroke="#181C24" stroke-width="1.2"/>' +
        '<path d="M42,6 H59 Q62,6 62,10 V16 H64 V20 H61 L59,18 Q50,13 42,19 Z" fill="#C2CADB" stroke="#181C24" stroke-width="1.05" stroke-linejoin="round"/>' +
        '<path d="M42,19 Q50,12 60,19 L60,16 Q50,9 42,16 Z" fill="#181C24"/>' +
      '</g>';
    };

    const pegPedestal = function (cx, y) {
      return '<rect x="' + (cx - 12) + '" y="' + (y - 3) + '" width="24" height="3" fill="#DCE2EE" stroke="#364052" stroke-width="0.9"/>' +
        '<rect x="' + (cx - 2) + '" y="' + (y - 12) + '" width="4" height="9" rx="1" fill="#C4CCE0" stroke="#364052" stroke-width="0.85"/>' +
        '<circle cx="' + cx + '" cy="' + (y - 13) + '" r="1.4" fill="#364052"/>';
    };

    const railCap = function (cx) {
      return '<path d="M' + (cx - 6) + ',60 H' + (cx + 6) + ' L' + (cx + 4) + ',67 H' + (cx - 4) + ' Z" fill="#9AA4B8" stroke="#384254" stroke-width="0.9"/>';
    };

    if (idx === 0) {
      // Two CAD arms: left tube lower, right tube raised + off LED above right gripper
      return '<svg viewBox="0 0 184 186" width="180" height="182">' +
        led3dSvg(156, 22, 'off', 5.0) +
        cadArm(10, 36, 134) +
        '<rect x="64" y="78" width="9" height="92" rx="1" fill="' + tFill + '" stroke="' + tStroke + '" stroke-width="0.9"/>' +
        cadArm(96, 36, 134) +
        '<rect x="150" y="54" width="9" height="104" rx="1" fill="' + tFill + '" stroke="' + tStroke + '" stroke-width="0.9"/>' +
      '</svg>';
    }
    if (idx === 1) {
      // Top clamping bar + 3 hanging blue tubes + bottom rail with 5 peg pedestals + off LED under peg #2
      return '<svg viewBox="0 0 198 186" width="194" height="182">' +
        '<rect x="6" y="50" width="186" height="10" fill="#CBD3E4" stroke="#5A657A" stroke-width="1"/>' +
        railCap(36) + railCap(99) + railCap(162) +
        '<rect x="32" y="67" width="8" height="69" rx="1" fill="' + tFill + '" stroke="' + tStroke + '" stroke-width="0.9"/>' +
        '<rect x="95" y="67" width="8" height="69" rx="1" fill="' + tFill + '" stroke="' + tStroke + '" stroke-width="0.9"/>' +
        '<rect x="158" y="67" width="8" height="69" rx="1" fill="' + tFill + '" stroke="' + tStroke + '" stroke-width="0.9"/>' +
        // Bottom rail with 5 pedestals
        '<line x1="6" y1="156" x2="192" y2="156" stroke="#2D3544" stroke-width="2.2"/>' +
        pegPedestal(36, 155) + pegPedestal(68, 155) + pegPedestal(99, 155) + pegPedestal(130, 155) + pegPedestal(162, 155) +
        led3dSvg(68, 171, 'off', 5.0) +
      '</svg>';
    }
    if (idx === 2) {
      // Two CAD arms: left tube raised, right tube dropped lower + GREEN LED between right post & tube
      return '<svg viewBox="0 0 184 186" width="180" height="182">' +
        cadArm(10, 26, 138) +
        '<rect x="64" y="44" width="9" height="104" rx="1" fill="' + tFill + '" stroke="' + tStroke + '" stroke-width="0.9"/>' +
        cadArm(96, 26, 138) +
        led3dSvg(134, 88, 'green', 5.2) +
        '<rect x="150" y="78" width="9" height="92" rx="1" fill="' + tFill + '" stroke="' + tStroke + '" stroke-width="0.9"/>' +
      '</svg>';
    }
    // 3: Top clamping bar empty + 2 blue tubes on intermediate rail slots + 3 peg pedestals + off LED under peg #1
    return '<svg viewBox="0 0 198 186" width="194" height="182">' +
      '<rect x="6" y="50" width="186" height="10" fill="#CBD3E4" stroke="#5A657A" stroke-width="1"/>' +
      railCap(36) + railCap(99) + railCap(162) +
      '<rect x="64" y="76" width="8" height="79" rx="1" fill="' + tFill + '" stroke="' + tStroke + '" stroke-width="0.9"/>' +
      '<rect x="126" y="76" width="8" height="79" rx="1" fill="' + tFill + '" stroke="' + tStroke + '" stroke-width="0.9"/>' +
      '<line x1="6" y1="156" x2="192" y2="156" stroke="#2D3544" stroke-width="2.2"/>' +
      pegPedestal(36, 155) + pegPedestal(99, 155) + pegPedestal(162, 155) +
      led3dSvg(36, 171, 'off', 5.0) +
    '</svg>';
  }

  function renderManual2BtnIcon(idx) {
    // Crisp periwinkle-blue EasySpin vector icons with white outer halo (1:1 to d5_ref_cols.png)
    if (idx === 0) {
      return '<svg viewBox="0 0 74 30" width="70" height="28">' +
        '<path d="M26,5 V25 M44,24 V12 H39 L44,5 L49,12 H44" fill="#F4F6FC" stroke="#F4F6FC" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<rect x="24.6" y="5" width="2.8" height="20" rx="1" fill="#6D93DC" stroke="#4D70B8" stroke-width="0.8"/>' +
        '<path d="M41.8,24 V13.5 H37 L44,5.5 L51,13.5 H46.2 V24 Z" fill="#7096DC" stroke="#4D70B8" stroke-width="0.9" stroke-linejoin="round"/>' +
      '</svg>';
    }
    if (idx === 1) {
      return '<svg viewBox="0 0 74 30" width="70" height="28">' +
        '<g fill="none" stroke="#F4F6FC" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M26,7 H19 Q14,7 14,15 Q14,23 19,23 H26"/>' +
          '<path d="M48,7 H55 Q60,7 60,15 Q60,23 55,23 H48"/>' +
          '<path d="M29,23.5 H45"/>' +
        '</g>' +
        '<g fill="none" stroke="#6D93DC" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M26,7 H19 Q14,7 14,15 Q14,23 19,23 H26"/>' +
          '<path d="M48,7 H55 Q60,7 60,15 Q60,23 55,23 H48"/>' +
          '<path d="M29,23.5 H45"/>' +
        '</g>' +
        '<path d="M34.8,6 V15.5 H30 L37,22.5 L44,15.5 H39.2 V6 Z" fill="#7096DC" stroke="#4D70B8" stroke-width="0.9" stroke-linejoin="round"/>' +
      '</svg>';
    }
    if (idx === 2) {
      return '<svg viewBox="0 0 74 30" width="70" height="28">' +
        '<path d="M26,13 V25 M44,6 V18 H39 L44,25 L49,18 H44" fill="#F4F6FC" stroke="#F4F6FC" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<rect x="24.6" y="13" width="2.8" height="12" rx="1" fill="#6D93DC" stroke="#4D70B8" stroke-width="0.8"/>' +
        '<path d="M41.8,6 V16.5 H37 L44,24.5 L51,16.5 H46.2 V6 Z" fill="#7096DC" stroke="#4D70B8" stroke-width="0.9" stroke-linejoin="round"/>' +
      '</svg>';
    }
    return '<svg viewBox="0 0 74 30" width="70" height="28">' +
      '<g fill="none" stroke="#F4F6FC" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M26,7 H19 Q14,7 14,15 Q14,23 19,23 H26"/>' +
        '<path d="M48,7 H55 Q60,7 60,15 Q60,23 55,23 H48"/>' +
        '<path d="M29,6.5 H45"/>' +
      '</g>' +
      '<g fill="none" stroke="#6D93DC" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M26,7 H19 Q14,7 14,15 Q14,23 19,23 H26"/>' +
        '<path d="M48,7 H55 Q60,7 60,15 Q60,23 55,23 H48"/>' +
        '<path d="M29,6.5 H45"/>' +
      '</g>' +
      '<path d="M34.8,24 V14.5 H30 L37,7.5 L44,14.5 H39.2 V24 Z" fill="#7096DC" stroke="#4D70B8" stroke-width="0.9" stroke-linejoin="round"/>' +
    '</svg>';
  }

  // ===== Drive Status Small Icons (D1, D4, D5, D7 — 1:1 to d1_ref_drives.png & d4_ref_rb.png) =====
  function renderDriveMotorPair(motorRed, showLeds) {
    const mStroke = motorRed ? '#C2525C' : '#58647A';
    const mBody = motorRed ? '#D4727A' : '#B4BED0';
    const mInner = motorRed ? '#9399A8' : '#DCE2EE';
    const vfdSvg = '<svg viewBox="0 0 42 46" width="38" height="42">' +
      '<polygon points="7,12 18,5 35,10 35,38 24,43 7,37" fill="#EDF1FA" stroke="#EDF1FA" stroke-width="3.6" stroke-linejoin="round"/>' +
      '<polygon points="8,13 21,16 21,41 8,36" fill="#E3E6F0" stroke="#4D5466" stroke-width="1" stroke-linejoin="round"/>' +
      '<polygon points="10,16 14,17 14,35 10,33.5" fill="#C4C9D6"/>' +
      '<polygon points="8,13 18,6 34,10 21,16" fill="#C6CCD9" stroke="#4D5466" stroke-width="0.95" stroke-linejoin="round"/>' +
      '<line x1="13" y1="11.5" x2="22" y2="8.5" stroke="#5A6173" stroke-width="0.9"/>' +
      '<line x1="17" y1="13" x2="26" y2="9.8" stroke="#5A6173" stroke-width="0.9"/>' +
      '<polygon points="21,16 34,10 34,37 21,41" fill="#464B58" stroke="#2D313B" stroke-width="1" stroke-linejoin="round"/>' +
      '<polygon points="20,16 34,10 36,15 22,21" fill="#9AA2B2" stroke="#363B48" stroke-width="0.9" stroke-linejoin="round"/>' +
      '<polygon points="23,16 32,12 33,14.5 24,18.5" fill="#D9DFEC"/>' +
      '<line x1="23" y1="23" x2="32" y2="19.5" stroke="#767D8E" stroke-width="1"/>' +
      '<line x1="23" y1="26" x2="32" y2="22.5" stroke="#767D8E" stroke-width="1"/>' +
      '<line x1="23" y1="29" x2="32" y2="25.5" stroke="#767D8E" stroke-width="1"/>' +
      '<circle cx="29" cy="34.5" r="2.1" fill="#E9EDF5"/>' +
    '</svg>';

    const motorSvg = '<svg viewBox="0 0 68 44" width="62" height="40">' +
      '<path d="M5,20 H13 V11 H17 V7 H47 V9 H55 Q61,9 61,15 V27 Q61,33 55,33 H47 V36 H49 V39 H16 V36 H18 V33 H13 V25 H5 Z" fill="#EDF1FA" stroke="#EDF1FA" stroke-width="3.6" stroke-linejoin="round"/>' +
      '<rect x="6" y="20.5" width="7" height="3.6" rx="1" fill="' + mInner + '" stroke="' + mStroke + '" stroke-width="1.1"/>' +
      '<rect x="13" y="12" width="4.5" height="20" rx="1" fill="' + mInner + '" stroke="' + mStroke + '" stroke-width="1.1"/>' +
      '<rect x="20" y="34" width="24" height="2.4" fill="' + mBody + '" stroke="' + mStroke + '" stroke-width="0.9"/>' +
      '<rect x="18" y="36.2" width="28" height="2.5" fill="' + mBody + '" stroke="' + mStroke + '" stroke-width="0.9"/>' +
      '<rect x="17.5" y="8" width="29.5" height="26" rx="2" fill="' + mBody + '" stroke="' + mStroke + '" stroke-width="1.25"/>' +
      '<line x1="17.5" y1="12" x2="47" y2="12" stroke="' + mStroke + '" stroke-width="1.1"/>' +
      '<line x1="17.5" y1="15.8" x2="47" y2="15.8" stroke="' + mStroke + '" stroke-width="1.1"/>' +
      '<line x1="17.5" y1="19.6" x2="47" y2="19.6" stroke="' + mStroke + '" stroke-width="1.1"/>' +
      '<line x1="17.5" y1="23.4" x2="47" y2="23.4" stroke="' + mStroke + '" stroke-width="1.1"/>' +
      '<line x1="17.5" y1="27.2" x2="47" y2="27.2" stroke="' + mStroke + '" stroke-width="1.1"/>' +
      '<line x1="17.5" y1="31" x2="47" y2="31" stroke="' + mStroke + '" stroke-width="1.1"/>' +
      '<path d="M47,9.5 H54 Q59,9.5 59,15 V27 Q59,32.5 54,32.5 H47 Z" fill="' + mInner + '" stroke="' + mStroke + '" stroke-width="1.25"/>' +
      '<rect x="20" y="18.2" width="5.2" height="5.6" fill="' + mInner + '" stroke="' + mStroke + '" stroke-width="1"/>' +
      '<rect x="39.5" y="18.2" width="5.2" height="5.6" fill="' + mInner + '" stroke="' + mStroke + '" stroke-width="1"/>' +
      '<rect x="27.2" y="15.2" width="10.2" height="11.6" fill="' + mInner + '" stroke="' + mStroke + '" stroke-width="1.3"/>' +
    '</svg>';

    const offLed = '<svg viewBox="0 0 16 16" width="14" height="14" style="margin-left:-10px;">' + led3dSvg(8, 8, 'off', 5.0) + '</svg>';
    return '<div class="d1-drive-status">' + vfdSvg + (showLeds ? offLed : '') + motorSvg + (showLeds ? offLed : '') + '</div>';
  }

  // ===== Header Round Icons =====
  const ROUND_ICONS = {
    power: '<svg viewBox="0 0 24 24"><path d="M12 4v7" stroke="#223557" stroke-width="2.2" stroke-linecap="round"/><path d="M7.5 7.2A7 7 0 1 0 16.5 7.2" fill="none" stroke="#223557" stroke-width="2.1" stroke-linecap="round"/></svg>',
    key: '<svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="3.4" fill="none" stroke="#223557" stroke-width="2"/><path d="M11.4 12H20M16.5 12v3M19 12v2.4" fill="none" stroke="#223557" stroke-width="2" stroke-linecap="round"/></svg>',
    help: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="10" height="11" rx="1" fill="none" stroke="#223557" stroke-width="1.6"/><text x="16.5" y="17" font-size="14" font-weight="800" fill="#223557" text-anchor="middle">?</text></svg>'
  };

  // ===== Status Bar Mini Icons =====
  function renderStatusPairs() {
    const pair = function (sym) {
      return '<div class="st-icon-pair">' +
        sym +
        '<svg viewBox="0 0 20 20" width="18" height="18"><circle cx="10" cy="10" r="8" fill="#E8EDF7" stroke="#4D6082" stroke-width="1.4"/><path d="M6 10a4 4 0 0 1 7-2.6M14 10a4 4 0 0 1-7 2.6" fill="none" stroke="#264A88" stroke-width="1.6"/></svg>' +
      '</div>';
    };
    return pair('<svg viewBox="0 0 18 22" width="15" height="18"><line x1="9" y1="2" x2="9" y2="20" stroke="#4A5B78" stroke-width="1.8"/><path d="M5 10 L9 6 L13 10 M5 14 L9 18 L13 14" fill="none" stroke="#4A5B78" stroke-width="1.5"/></svg>') +
      pair('<svg viewBox="0 0 18 22" width="15" height="18"><path d="M6 4 L12 4 L10 18 L6 18 Z" fill="none" stroke="#4A5B78" stroke-width="1.5"/></svg>') +
      pair('<svg viewBox="0 0 20 20" width="18" height="18"><rect x="3" y="4" width="6" height="12" fill="none" stroke="#4A5B78" stroke-width="1.5"/><path d="M10 10 L17 10 M14 7 L17 10 L14 13" fill="none" stroke="#4A5B78" stroke-width="1.5"/></svg>');
  }

  // ===== S10: Photorealistic 3D-shaded 2D SVG for Clamping Spindle - ZUW =====
  function renderZuwSpindleGraphic() {
    const yH = 119;
    const spindles = [
      { cx: 5, s: 0.25 },
      { cx: 19, s: 0.31 },
      { cx: 37, s: 0.38 },
      { cx: 61, s: 0.46 },
      { cx: 94, s: 0.56 },
      { cx: 140, s: 0.68 },
      { cx: 205, s: 0.82 },
      { cx: 304, s: 1.00 }
    ];

    let s = '<svg viewBox="0 0 360 264" width="356" height="262" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
        '<clipPath id="zuwClip"><rect x="0" y="0" width="360" height="264"/></clipPath>' +
        '<linearGradient id="zuwBg" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#221F26"/>' +
          '<stop offset="45%" stop-color="#0D0C10"/>' +
          '<stop offset="80%" stop-color="#1E1C22"/>' +
          '<stop offset="100%" stop-color="#35323E"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwWallBlue" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#536082"/>' +
          '<stop offset="65%" stop-color="#323B52"/>' +
          '<stop offset="100%" stop-color="#1D202B"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwBeamFront" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#3E3A30"/>' +
          '<stop offset="55%" stop-color="#25221C"/>' +
          '<stop offset="100%" stop-color="#14120F"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwBeamEdge" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#3A352C"/>' +
          '<stop offset="48%" stop-color="#7B7468"/>' +
          '<stop offset="100%" stop-color="#332F28"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwCop" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#84776E"/>' +
          '<stop offset="14%" stop-color="#C8BBB1"/>' +
          '<stop offset="32%" stop-color="#F2EAE3"/>' +
          '<stop offset="55%" stop-color="#FFFDFB"/>' +
          '<stop offset="78%" stop-color="#E7DCD4"/>' +
          '<stop offset="92%" stop-color="#B4A69D"/>' +
          '<stop offset="100%" stop-color="#786A62"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwCopAO" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#6E5D53" stop-opacity="0"/>' +
          '<stop offset="65%" stop-color="#6E5D53" stop-opacity="0.06"/>' +
          '<stop offset="100%" stop-color="#4A3D35" stop-opacity="0.28"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwCyan" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#0D5582"/>' +
          '<stop offset="16%" stop-color="#1F94CF"/>' +
          '<stop offset="38%" stop-color="#51C8F8"/>' +
          '<stop offset="54%" stop-color="#AAF2FF"/>' +
          '<stop offset="72%" stop-color="#2EB1EA"/>' +
          '<stop offset="89%" stop-color="#1876AE"/>' +
          '<stop offset="100%" stop-color="#0B4062"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwBlueLip" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#104173"/>' +
          '<stop offset="32%" stop-color="#2B84DA"/>' +
          '<stop offset="54%" stop-color="#62BCFF"/>' +
          '<stop offset="78%" stop-color="#1D6AC0"/>' +
          '<stop offset="100%" stop-color="#0D345E"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwSleeve" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#6F727C"/>' +
          '<stop offset="14%" stop-color="#9EA2AC"/>' +
          '<stop offset="34%" stop-color="#C8CBD4"/>' +
          '<stop offset="54%" stop-color="#E1E3EB"/>' +
          '<stop offset="74%" stop-color="#BFC2CC"/>' +
          '<stop offset="90%" stop-color="#8E929D"/>' +
          '<stop offset="100%" stop-color="#686B75"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwSleeveShade" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.16"/>' +
          '<stop offset="20%" stop-color="#FFFFFF" stop-opacity="0.0"/>' +
          '<stop offset="74%" stop-color="#1E2028" stop-opacity="0.08"/>' +
          '<stop offset="100%" stop-color="#14161D" stop-opacity="0.30"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwChrome" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#181A20"/>' +
          '<stop offset="12%" stop-color="#535A68"/>' +
          '<stop offset="28%" stop-color="#20232C"/>' +
          '<stop offset="44%" stop-color="#C1C8D5"/>' +
          '<stop offset="50%" stop-color="#F8FAFF"/>' +
          '<stop offset="58%" stop-color="#8E96A7"/>' +
          '<stop offset="74%" stop-color="#23262F"/>' +
          '<stop offset="88%" stop-color="#4D5361"/>' +
          '<stop offset="100%" stop-color="#14161C"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwWhorl" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#121318"/>' +
          '<stop offset="18%" stop-color="#393C46"/>' +
          '<stop offset="34%" stop-color="#1B1D24"/>' +
          '<stop offset="47%" stop-color="#CDD4E1"/>' +
          '<stop offset="55%" stop-color="#767C89"/>' +
          '<stop offset="72%" stop-color="#262930"/>' +
          '<stop offset="88%" stop-color="#3B3E48"/>' +
          '<stop offset="100%" stop-color="#101115"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwRailTop" x1="0" y1="0" x2="1" y2="0.25">' +
          '<stop offset="0%" stop-color="#9CA4B4"/>' +
          '<stop offset="28%" stop-color="#C9D0DD"/>' +
          '<stop offset="62%" stop-color="#ECEFF6"/>' +
          '<stop offset="100%" stop-color="#DFE4EF"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwRailFront" x1="0" y1="0" x2="0.2" y2="1">' +
          '<stop offset="0%" stop-color="#C8CEDC"/>' +
          '<stop offset="42%" stop-color="#AFB6C6"/>' +
          '<stop offset="100%" stop-color="#8C93A4"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwGuard" x1="0" y1="0" x2="0.25" y2="1">' +
          '<stop offset="0%" stop-color="#2C3039"/>' +
          '<stop offset="14%" stop-color="#13151B"/>' +
          '<stop offset="58%" stop-color="#08090C"/>' +
          '<stop offset="100%" stop-color="#030304"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwGuardRim" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#4B5160"/>' +
          '<stop offset="45%" stop-color="#8B93A6"/>' +
          '<stop offset="100%" stop-color="#242730"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwAO" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#000000" stop-opacity="0.54"/>' +
          '<stop offset="100%" stop-color="#000000" stop-opacity="0.0"/>' +
        '</linearGradient>' +
        '<radialGradient id="zuwRailGlow" cx="50%" cy="30%" r="70%">' +
          '<stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.88"/>' +
          '<stop offset="60%" stop-color="#E6ECF5" stop-opacity="0.22"/>' +
          '<stop offset="100%" stop-color="#D4DAE6" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<radialGradient id="zuwBaseShadow" cx="50%" cy="50%" r="50%">' +
          '<stop offset="0%" stop-color="#0E1016" stop-opacity="0.62"/>' +
          '<stop offset="65%" stop-color="#1A1E28" stop-opacity="0.28"/>' +
          '<stop offset="100%" stop-color="#1A1E28" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<linearGradient id="zuwCrownCore" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#0E1014"/>' +
          '<stop offset="30%" stop-color="#262932"/>' +
          '<stop offset="52%" stop-color="#525766"/>' +
          '<stop offset="76%" stop-color="#22252C"/>' +
          '<stop offset="100%" stop-color="#0A0B0E"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwLeftFalloff" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#1A161E" stop-opacity="0.58"/>' +
          '<stop offset="18%" stop-color="#1A161E" stop-opacity="0.28"/>' +
          '<stop offset="38%" stop-color="#1A161E" stop-opacity="0.0"/>' +
        '</linearGradient>' +
        '<linearGradient id="zuwRightGlow" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#35313E" stop-opacity="0"/>' +
          '<stop offset="60%" stop-color="#6B6778" stop-opacity="0.22"/>' +
          '<stop offset="100%" stop-color="#8C899E" stop-opacity="0.42"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<g clip-path="url(#zuwClip)">' +
        // 1. Dark interior backdrop & recessed horizontal machine guides
        '<rect x="0" y="0" width="360" height="264" fill="url(#zuwBg)"/>' +
        // Soft flash bounce glow behind far-right hero spindle
        '<rect x="278" y="0" width="82" height="210" fill="url(#zuwRightGlow)"/>' +
        // Upper-left bluish-slate wall peek behind slanted beam
        '<polygon points="0,0 132,0 0,38" fill="url(#zuwWallBlue)"/>' +
        '<line x1="18" y1="0" x2="18" y2="33" stroke="#1E2331" stroke-width="1" opacity="0.45"/>' +
        '<line x1="52" y1="0" x2="52" y2="23" stroke="#1E2331" stroke-width="1" opacity="0.38"/>' +
        // Faint interior guide rails converging toward horizon vanishing point (-60, 119)
        '<polygon points="0,122 360,152 360,174 0,136" fill="#23222A" opacity="0.55"/>' +
        '<line x1="0" y1="126" x2="360" y2="162" stroke="#4D5160" stroke-width="1.2" opacity="0.45"/>' +
        '<line x1="0" y1="138" x2="360" y2="188" stroke="#363946" stroke-width="1.0" opacity="0.5"/>' +
        '<rect x="234" y="0" width="10" height="190" fill="#262830" opacity="0.32"/>' +
        '<rect x="164" y="0" width="8" height="175" fill="#20222A" opacity="0.32"/>' +
        // 2. White/silver perspective spindle bench deck (rail)
        '<polygon points="0,141 360,206 360,261 0,162" fill="url(#zuwRailTop)"/>' +
        '<polygon points="0,162 360,261 360,264 0,174" fill="url(#zuwRailFront)"/>' +
        '<line x1="0" y1="162.2" x2="360" y2="261.2" stroke="#FFFFFF" stroke-width="1.6" opacity="0.90"/>' +
        '<line x1="0" y1="141.5" x2="360" y2="206.5" stroke="#858C9C" stroke-width="1.1" opacity="0.55"/>' +
        // Recessed mounting holes along the rail top
        '<ellipse cx="348" cy="227" rx="5.5" ry="2.2" fill="#FFFFFF" stroke="#9AA2B2" stroke-width="0.6" opacity="0.88"/>' +
        '<ellipse cx="256" cy="210" rx="4.2" ry="1.8" fill="#FFFFFF" stroke="#9AA2B2" stroke-width="0.5" opacity="0.78"/>' +
        '<ellipse cx="176" cy="195" rx="3.4" ry="1.4" fill="#FFFFFF" stroke="#9AA2B2" stroke-width="0.5" opacity="0.68"/>';

    // 3. Draw 8 perspective ZUW clamping spindles back-to-front
    for (let k = 0; k < spindles.length; k++) {
      const sp = spindles[k];
      const cx = sp.cx;
      const sc = sp.s;
      const Y = function (h) { return (yH + h * sc).toFixed(1); };
      const X = function (dx) { return (cx + dx * sc).toFixed(1); };
      const R = function (r) { return (r * sc).toFixed(1); };

      s += '<g>';
      // Soft reflection glow on bench deck directly in front of whorl
      s += '<ellipse cx="' + X(2) + '" cy="' + Y(120) + '" rx="' + R(20) + '" ry="' + R(11) + '" fill="url(#zuwRailGlow)"/>';
      // Bench bore contact shadow
      s += '<ellipse cx="' + X(0) + '" cy="' + Y(116.5) + '" rx="' + R(37) + '" ry="' + R(6.0) + '" fill="url(#zuwBaseShadow)"/>';

      // Dark gunmetal steel whorl / base (h = +82..+116)
      // Subtle rounded locking lug silhouette on right side
      s += '<path d="M' + X(27) + ',' + Y(87) + ' Q' + X(33.2) + ',' + Y(88) + ' ' + X(32.8) + ',' + Y(96) + ' L' + X(31.2) + ',' + Y(112) + ' L' + X(26) + ',' + Y(112) + ' Z" fill="#181A20"/>';
      s += '<path d="M' + X(-30) + ',' + Y(84) +
        ' A' + R(30) + ',' + R(4.2) + ' 0 0 1 ' + X(30) + ',' + Y(84) +
        ' L' + X(31.5) + ',' + Y(113) +
        ' A' + R(31.5) + ',' + R(5.4) + ' 0 0 1 ' + X(-31.5) + ',' + Y(113) +
        ' Z" fill="url(#zuwWhorl)"/>';
      s += '<path d="M' + X(-31.5) + ',' + Y(112.5) + ' A' + R(31.5) + ',' + R(5.4) + ' 0 0 0 ' + X(31.5) + ',' + Y(112.5) + '" fill="none" stroke="#9AA2B2" stroke-width="' + Math.max(0.4, 0.9 * sc).toFixed(2) + '" opacity="0.48"/>';
      s += '<ellipse cx="' + X(0) + '" cy="' + Y(84) + '" rx="' + R(30.5) + '" ry="' + R(4.3) + '" fill="#2C3039" stroke="#858D9C" stroke-width="' + Math.max(0.4, 0.6 * sc).toFixed(2) + '"/>';
      s += '<path d="M' + X(-24) + ',' + Y(85) + ' Q' + X(0) + ',' + Y(89) + ' ' + X(24) + ',' + Y(85) + '" fill="none" stroke="#D8E0EE" stroke-width="' + Math.max(0.4, 0.9 * sc).toFixed(2) + '" opacity="0.42"/>';
      s += '<ellipse cx="' + X(0) + '" cy="' + Y(83.5) + '" rx="' + R(22) + '" ry="' + R(3.2) + '" fill="#0A0B0E" opacity="0.5"/>';

      // Polished chrome steel shaft / neck (h = +67..+84)
      s += '<path d="M' + X(-21) + ',' + Y(66) +
        ' L' + X(21) + ',' + Y(66) +
        ' L' + X(21) + ',' + Y(83.5) +
        ' A' + R(21) + ',' + R(3.2) + ' 0 0 1 ' + X(-21) + ',' + Y(83.5) +
        ' Z" fill="url(#zuwChrome)"/>';
      s += '<rect x="' + X(-1.5) + '" y="' + Y(67) + '" width="' + R(3.4) + '" height="' + R(16) + '" fill="#FFFFFF" opacity="0.72"/>';
      s += '<rect x="' + X(-21) + '" y="' + Y(66) + '" width="' + R(42) + '" height="' + R(5.5) + '" fill="url(#zuwAO)"/>';

      // Blue underside lip ring peeking beneath gray sleeve (h = +61..+68)
      s += '<path d="M' + X(-26) + ',' + Y(61.5) +
        ' L' + X(26) + ',' + Y(61.5) +
        ' L' + X(25) + ',' + Y(66.5) +
        ' A' + R(25) + ',' + R(3.5) + ' 0 0 1 ' + X(-25) + ',' + Y(66.5) +
        ' Z" fill="url(#zuwBlueLip)"/>';

      // Two-tier velvety matte gray ZUW clamping sleeve:
      // Lower flared skirt (h = +36..+63)
      s += '<path d="M' + X(-34.8) + ',' + Y(37) +
        ' Q' + X(-38.0) + ',' + Y(46) + ' ' + X(-37.8) + ',' + Y(59.5) +
        ' A' + R(37.8) + ',' + R(4.8) + ' 0 0 0 ' + X(37.8) + ',' + Y(59.5) +
        ' Q' + X(38.0) + ',' + Y(46) + ' ' + X(34.8) + ',' + Y(37) +
        ' Z" fill="url(#zuwSleeve)"/>';
      s += '<path d="M' + X(-34.8) + ',' + Y(37) +
        ' Q' + X(-38.0) + ',' + Y(46) + ' ' + X(-37.8) + ',' + Y(59.5) +
        ' A' + R(37.8) + ',' + R(4.8) + ' 0 0 0 ' + X(37.8) + ',' + Y(59.5) +
        ' Q' + X(38.0) + ',' + Y(46) + ' ' + X(34.8) + ',' + Y(37) +
        ' Z" fill="url(#zuwSleeveShade)"/>';
      s += '<path d="M' + X(-37.2) + ',' + Y(58.5) + ' A' + R(37.2) + ',' + R(4.5) + ' 0 0 0 ' + X(37.2) + ',' + Y(58.5) + '" fill="none" stroke="#E8ECF4" stroke-width="' + Math.max(0.4, 0.8 * sc).toFixed(2) + '" opacity="0.34"/>';
      // Soft recessed step shadow seam between upper dome & lower skirt
      s += '<path d="M' + X(-35.2) + ',' + Y(37.5) + ' A' + R(35.2) + ',' + R(3.2) + ' 0 0 0 ' + X(35.2) + ',' + Y(37.5) + '" fill="none" stroke="#646873" stroke-width="' + Math.max(0.5, 1.5 * sc).toFixed(2) + '" opacity="0.45"/>';
      s += '<path d="M' + X(-35.0) + ',' + Y(38.9) + ' A' + R(35.0) + ',' + R(3.2) + ' 0 0 0 ' + X(35.0) + ',' + Y(38.9) + '" fill="none" stroke="#EAECEF" stroke-width="' + Math.max(0.4, 0.8 * sc).toFixed(2) + '" opacity="0.35"/>';

      // Upper rounded-shoulder dome (h = +11..+38)
      s += '<path d="M' + X(-29.2) + ',' + Y(14.5) +
        ' C' + X(-32.2) + ',' + Y(15.5) + ' ' + X(-34.2) + ',' + Y(22) + ' ' + X(-34.8) + ',' + Y(37.2) +
        ' A' + R(34.8) + ',' + R(3.1) + ' 0 0 0 ' + X(34.8) + ',' + Y(37.2) +
        ' C' + X(34.2) + ',' + Y(22) + ' ' + X(32.2) + ',' + Y(15.5) + ' ' + X(29.2) + ',' + Y(14.5) +
        ' Z" fill="url(#zuwSleeve)"/>';
      s += '<path d="M' + X(-29.2) + ',' + Y(14.5) +
        ' C' + X(-32.2) + ',' + Y(15.5) + ' ' + X(-34.2) + ',' + Y(22) + ' ' + X(-34.8) + ',' + Y(37.2) +
        ' A' + R(34.8) + ',' + R(3.1) + ' 0 0 0 ' + X(34.8) + ',' + Y(37.2) +
        ' C' + X(34.2) + ',' + Y(22) + ' ' + X(32.2) + ',' + Y(15.5) + ' ' + X(29.2) + ',' + Y(14.5) +
        ' Z" fill="url(#zuwSleeveShade)"/>';
      s += '<ellipse cx="' + X(0) + '" cy="' + Y(14.2) + '" rx="' + R(29.5) + '" ry="' + R(3.0) + '" fill="#262A34"/>';

      // Inner vivid blue collar peeking below toothed crown (h = +4..+13)
      s += '<path d="M' + X(-25.5) + ',' + Y(4.5) +
        ' L' + X(25.5) + ',' + Y(4.5) +
        ' L' + X(25.5) + ',' + Y(12.2) +
        ' A' + R(25.5) + ',' + R(2.6) + ' 0 0 1 ' + X(-25.5) + ',' + Y(12.2) +
        ' Z" fill="url(#zuwBlueLip)"/>';

      // Toothed metallic ZUW clamping crown (h = -4..+5)
      s += '<path d="M' + X(-34.0) + ',' + Y(-2.2) +
        ' L' + X(34.0) + ',' + Y(-2.2) +
        ' L' + X(34.0) + ',' + Y(4.8) +
        ' A' + R(34.0) + ',' + R(2.4) + ' 0 0 1 ' + X(-34.0) + ',' + Y(4.8) +
        ' Z" fill="url(#zuwCrownCore)"/>';
      const nTeeth = 11;
      for (let t = 0; t < nTeeth; t++) {
        const angDeg = -80 + (160 / (nTeeth - 1)) * t;
        const rad = angDeg * Math.PI / 180;
        const tx = cx + 33.0 * sc * Math.sin(rad);
        const tw = Math.max(0.8, 5.2 * sc * Math.cos(rad));
        const ty = yH - 2.6 * sc + 1.2 * sc * Math.cos(rad);
        const th = 7.4 * sc;
        const absA = Math.abs(angDeg);
        const fill = absA < 22 ? '#EAEFF6' : (absA < 42 ? '#BDC3CE' : (absA < 64 ? '#787F8D' : '#404551'));
        s += '<rect x="' + (tx - tw / 2).toFixed(1) + '" y="' + ty.toFixed(1) + '" width="' + tw.toFixed(1) + '" height="' + th.toFixed(1) + '" rx="' + (0.9 * sc).toFixed(1) + '" fill="' + fill + '" stroke="#1E2028" stroke-width="' + Math.max(0.2, 0.35 * sc).toFixed(2) + '" stroke-opacity="0.65"/>';
        if (absA < 52) {
          s += '<rect x="' + (tx - tw * 0.36).toFixed(1) + '" y="' + (ty + 0.5 * sc).toFixed(1) + '" width="' + (tw * 0.72).toFixed(1) + '" height="' + Math.max(0.5, 1.4 * sc).toFixed(1) + '" rx="' + (0.4 * sc).toFixed(1) + '" fill="#FFFFFF" opacity="' + (absA < 24 ? '0.82' : '0.40') + '"/>';
        }
      }
      s += '<ellipse cx="' + X(0) + '" cy="' + Y(-2.4) + '" rx="' + R(27.0) + '" ry="' + R(1.8) + '" fill="#091D2D" opacity="0.72"/>';

      // Glossy turquoise-cyan collar (h = -21..-3)
      s += '<path d="M' + X(-26.8) + ',' + Y(-20.5) +
        ' A' + R(26.8) + ',' + R(2.2) + ' 0 0 1 ' + X(26.8) + ',' + Y(-20.5) +
        ' L' + X(26.8) + ',' + Y(-3.8) +
        ' A' + R(26.8) + ',' + R(2.4) + ' 0 0 1 ' + X(-26.8) + ',' + Y(-3.8) +
        ' Z" fill="url(#zuwCyan)"/>';
      s += '<rect x="' + X(1.2) + '" y="' + Y(-19.5) + '" width="' + R(4.4) + '" height="' + R(15.2) + '" fill="#E4FAFF" opacity="0.50"/>';
      s += '<path d="M' + X(-26.5) + ',' + Y(-20.0) + ' A' + R(26.5) + ',' + R(2.2) + ' 0 0 0 ' + X(26.5) + ',' + Y(-20.0) + '" fill="none" stroke="#185C82" stroke-width="' + Math.max(0.4, 1.0 * sc).toFixed(2) + '" opacity="0.62"/>';

      // Cream-white tapered yarn cop extending high enough (h = -235) so #0-#5 tuck cleanly under overhead beam
      const copPath = 'M' + X(-26.2) + ',' + Y(-20.2) +
        ' C' + X(-30.8) + ',' + Y(-44) + ' ' + X(-36.5) + ',' + Y(-74) + ' ' + X(-39.6) + ',' + Y(-108) +
        ' C' + X(-40.8) + ',' + Y(-138) + ' ' + X(-39.5) + ',' + Y(-172) + ' ' + X(-34.0) + ',' + Y(-218) +
        ' L' + X(34.0) + ',' + Y(-218) +
        ' C' + X(39.5) + ',' + Y(-172) + ' ' + X(40.8) + ',' + Y(-138) + ' ' + X(39.6) + ',' + Y(-108) +
        ' C' + X(36.5) + ',' + Y(-74) + ' ' + X(30.8) + ',' + Y(-44) + ' ' + X(26.2) + ',' + Y(-20.2) +
        ' A' + R(26.2) + ',' + R(2.2) + ' 0 0 1 ' + X(-26.2) + ',' + Y(-20.2) + ' Z';
      s += '<path d="' + copPath + '" fill="url(#zuwCop)"/>';
      // Smooth continuous ambient-occlusion fade directly above cyan collar (no hard horizontal line!)
      s += '<path d="M' + X(-26.2) + ',' + Y(-20.2) +
        ' C' + X(-27.8) + ',' + Y(-29) + ' ' + X(-30.2) + ',' + Y(-39) + ' ' + X(-32.2) + ',' + Y(-48) +
        ' L' + X(32.2) + ',' + Y(-48) +
        ' C' + X(30.2) + ',' + Y(-39) + ' ' + X(27.8) + ',' + Y(-29) + ' ' + X(26.2) + ',' + Y(-20.2) +
        ' A' + R(26.2) + ',' + R(2.2) + ' 0 0 1 ' + X(-26.2) + ',' + Y(-20.2) + ' Z" fill="url(#zuwCopAO)"/>';
      if (sc >= 0.45) {
        s += '<path d="M' + X(-35) + ',' + Y(-68) + ' Q' + X(0) + ',' + Y(-64) + ' ' + X(35) + ',' + Y(-68) + '" fill="none" stroke="#FFFFFF" stroke-width="' + (1.0 * sc).toFixed(1) + '" opacity="0.14"/>';
        s += '<path d="M' + X(-39) + ',' + Y(-98) + ' Q' + X(0) + ',' + Y(-94) + ' ' + X(39) + ',' + Y(-98) + '" fill="none" stroke="#C8B9AE" stroke-width="' + (0.8 * sc).toFixed(1) + '" opacity="0.12"/>';
      }
      s += '</g>';
    }

    // 4. Overhead slanted dark metallic beam across top-left (cleanly hides tops of distant cops #0-#5)
    s += '<polygon points="0,0 202,0 0,68" fill="url(#zuwBeamFront)"/>' +
      '<polygon points="0,0 132,0 0,34" fill="url(#zuwWallBlue)"/>' +
      '<line x1="0" y1="34" x2="132" y2="0" stroke="#757C92" stroke-width="0.9" opacity="0.52"/>' +
      '<polygon points="0,68 202,0 216,0 0,74" fill="url(#zuwBeamEdge)"/>' +
      '<line x1="0" y1="74" x2="216" y2="0" stroke="#181612" stroke-width="1.3" opacity="0.92"/>';

    // 5. Smooth camera depth falloff along far-left edge (no boxy rects!)
    s += '<rect x="0" y="0" width="360" height="264" fill="url(#zuwLeftFalloff)"/>';

    // 6. Foreground glossy black molded knee-brake / guard covers (bottom-left edge)
    const guards = [
      'M-6,178 L22,184 Q34,187 38,200 L44,264 L-6,264 Z',
      'M22,193 L68,204 Q84,208 90,224 L98,264 L18,264 Z',
      'M74,218 L142,235 Q160,240 166,257 L169,264 L72,264 Z',
      'M168,252 L208,260 Q222,262 232,264 L164,264 Z'
    ];
    const guardRims = [
      'M-2,180 L22,185.5 Q32,188 36,198',
      'M26,195 L68,205.5 Q81,209 87,222',
      'M78,220 L141,236.5 Q157,241 163,254',
      'M171,253.5 L208,261 Q218,262.5 225,263.8'
    ];
    for (let g = 0; g < guards.length; g++) {
      s += '<path d="' + guards[g] + '" fill="url(#zuwGuard)"/>';
      s += '<path d="' + guardRims[g] + '" fill="none" stroke="url(#zuwGuardRim)" stroke-width="2.2" stroke-linecap="round" opacity="0.78"/>';
    }

    s += '</g></svg>';
    return s;
  }

  window.EasySpin.Icons = {
    NAV: NAV_ICONS,
    SPIN_RIGHT: SPIN_RIGHT_ICONS,
    WIND_BOTTOM: WIND_BOTTOM_ICONS,
    AUX_BOTTOM: AUX_BOTTOM_ICONS,
    DOFFER_PARAM: DOFFER_PARAM_ICONS,
    DOFFER_SERVICE: DOFFER_SERVICE_ICONS,
    ROUND: ROUND_ICONS,
    userIcon: userIcon,
    clockIcon: clockIcon,
    wrenchIcon: wrenchIcon,
    floppyIcon: floppyIcon,
    floppyCopyIcon: floppyCopyIcon,
    verifyCheckIcon: verifyCheckIcon,
    ukFlagIcon: ukFlagIcon,
    vnFlagIcon: vnFlagIcon,
    calendarClockIcon: calendarClockIcon,
    manometerIcon: manometerIcon,
    sunLampIcon: sunLampIcon,
    gearBtnIcon: gearBtnIcon,
    yarnCalipersIcon: yarnCalipersIcon,
    deltaDotsIcon: deltaDotsIcon,
    arrowUpIcon: arrowUpIcon,
    arrowDownIcon: arrowDownIcon,
    swivelOutIcon: swivelOutIcon,
    swivelInIcon: swivelInIcon,
    topStopIcon: topStopIcon,
    parkPosIcon: parkPosIcon,
    spindleCheckIcon: spindleCheckIcon,
    dofferUpRightIcon: dofferUpRightIcon,
    spiralRunIcon: spiralRunIcon,
    oversizedCheckSvg: oversizedCheckSvg,
    conveyorArrowIcon: conveyorArrowIcon,
    checkCircleIcon: checkCircleIcon,
    crossCircleIcon: crossCircleIcon,
    bareCrossIcon: bareCrossIcon,
    bareCheckIcon: bareCheckIcon,
    wrenchLedBtnIcon: wrenchLedBtnIcon,
    s9BadgeIcon: s9BadgeIcon,
    s9ModeBtnIcon: s9ModeBtnIcon,
    renderD2StopTileSvg: renderD2StopTileSvg,
    renderC2Icon: renderC2Icon,
    renderStatusPairs: renderStatusPairs,
    renderDraftTwistGraphic: renderDraftTwistGraphic,
    renderGearTrainDiagram: renderGearTrainDiagram,
    renderOptiSuctionGraphic: renderOptiSuctionGraphic,
    renderTravelingCleanerGraphic: renderTravelingCleanerGraphic,
    renderZuwSpindleGraphic: renderZuwSpindleGraphic,
    renderBobbinTrayLoop: renderBobbinTrayLoop,
    renderElevatorGraphic: renderElevatorGraphic,
    renderDofferArmCop: renderDofferArmCop,
    renderD4MiniArmCop: renderD4MiniArmCop,
    renderDualDofferArms: renderDualDofferArms,
    dofferVerifyIcon: dofferVerifyIcon,
    led3dSvg: led3dSvg,
    renderTeachingBars: renderTeachingBars,
    renderDoffStepMini: renderDoffStepMini,
    renderTimerIcon: renderTimerIcon,
    renderManual2Diagram: renderManual2Diagram,
    renderManual2BtnIcon: renderManual2BtnIcon,
    renderDriveMotorPair: renderDriveMotorPair
  };
})();
