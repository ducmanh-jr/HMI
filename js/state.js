(function () {
  window.EasySpin = window.EasySpin || {};
  const STORAGE_KEY = 'saurer_easyspin_state_v1';

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadInitialState() {
    const base = deepClone(window.EasySpin.DEFAULTS);
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.S1 && parsed.S2 && parsed.doffer) {
          const merged = Object.assign(base, parsed);
          if (!merged.meta) merged.meta = deepClone(window.EasySpin.DEFAULTS.meta);
          if (merged.meta.lang !== 'en' && merged.meta.lang !== 'vi') merged.meta.lang = 'vi';
          return merged;
        }
      }
    } catch (e) {
      // Ignore storage errors (private mode / file:// restriction)
    }
    return base;
  }

  const State = {
    data: loadInitialState(),
    route: {
      screenId: 'S2', // Default screen on open
      mainTab: 'spinning',
      subTab: 'parameters',
      placeholderInfo: null
    },
    ui: {
      helpMode: false,
      drawerOpen: false,
      compareMode: 'off', // 'off' | 'overlay' | 'side'
      overlayOpacity: 0.45
    },

    save() {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (e) {
        // Ignore storage errors
      }
    },

    resetAll() {
      this.data = deepClone(window.EasySpin.DEFAULTS);
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        // Ignore
      }
    },

    getByPath(path) {
      return path.split('.').reduce(function (acc, k) {
        return acc !== undefined && acc !== null ? acc[k] : undefined;
      }, this.data);
    },

    setByPath(path, val) {
      const keys = path.split('.');
      let cur = this.data;
      for (let i = 0; i < keys.length - 1; i++) {
        cur = cur[keys[i]];
      }
      cur[keys[keys.length - 1]] = val;
      this.save();
    },

    getActiveContext() {
      const meta = window.EasySpin.SCREENS_META[this.route.screenId];
      const profile = this.data.meta.profileMode;
      const pinned = !!this.data.meta.userRolePinned;
      const isMay01 = profile === 'may01' || (profile === 'unified' && meta && meta.machineContext === 'may01');

      if (isMay01) {
        const snap = this.data.meta.snapshotClockMay01;
        return {
          machine: 'May 01',
          meters: (meta && meta.meters) ? meta.meters : snap.meters,
          runTime: (meta && meta.runTime) ? meta.runTime : snap.runTime,
          shift: snap.shift,
          user: (profile === 'unified' && pinned) ? this.data.meta.userRole : 'TN',
          time: (meta && meta.logTime) ? meta.logTime : snap.time,
          date: (meta && meta.logDate) ? meta.logDate : snap.date,
          log1: '',
          log2: snap.logLine2
        };
      }

      const snap = this.data.meta.snapshotClockMay15;
      const machineLabel = this.data.M1.machineName || '15';
      return {
        machine: machineLabel,
        meters: (meta && meta.meters) ? meta.meters : snap.meters,
        runTime: (meta && meta.runTime) ? meta.runTime : snap.runTime,
        shift: snap.shift,
        user: (profile === 'unified' && pinned) ? this.data.meta.userRole : 'Inbetriebnahme',
        time: (meta && meta.logTime) ? meta.logTime : snap.time,
        date: (meta && meta.logDate) ? meta.logDate : snap.date,
        log1: (meta && meta.log1 !== undefined) ? meta.log1 : (this.route.screenId === 'M1' ? 'Current article is selected without settings' : snap.logLine1),
        log2: snap.logLine2
      };
    },

    computeS2AverageSpeed() {
      const steps = this.data.S2.steps;
      const maxSpd = Math.max.apply(null, steps.map(function (s) { return s.speed; })) || 18500;
      if (steps.length < 2) return { avgRpm: maxSpd, avgPct: 100 };
      let weightedSum = 0;
      let totalLen = 0;
      for (let i = 0; i < steps.length - 1; i++) {
        const a = steps[i];
        const b = steps[i + 1];
        const dh = Math.max(0, b.ringRail - a.ringRail);
        weightedSum += ((a.speed + b.speed) / 2) * dh;
        totalLen += dh;
      }
      const avgRpm = totalLen > 0 ? Math.round(weightedSum / totalLen) : maxSpd;
      const avgPct = ((avgRpm / maxSpd) * 100).toFixed(2);
      return { avgRpm: avgRpm, avgPct: avgPct, maxSpd: maxSpd };
    }
  };

  window.EasySpin.State = State;
})();
