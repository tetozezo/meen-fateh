/* مين فاتح؟ — حساب الفاتح والقافل من مواعيد الأسبوع (ساعة القاهرة) */
(function (root) {
  'use strict';

  var DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  var DAY_NAMES = {
    sun: 'الأحد',
    mon: 'الاتنين',
    tue: 'التلات',
    wed: 'الأربع',
    thu: 'الخميس',
    fri: 'الجمعة',
    sat: 'السبت'
  };
  var SHORT = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  function parseHM(s) {
    if (!s || typeof s !== 'string') return null;
    var p = s.split(':');
    var h = parseInt(p[0], 10);
    var m = parseInt(p[1] || '0', 10);
    if (isNaN(h) || isNaN(m)) return null;
    return h * 60 + m;
  }

  /* الوقت الحالي في القاهرة: {day: 0..6 (الأحد=0), minutes: 0..1439} */
  function cairoNow(date) {
    var d = date || new Date();
    var fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Cairo',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    });
    var parts = fmt.formatToParts(d);
    var wd = 'Sun';
    var hh = 0;
    var mm = 0;
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].type === 'weekday') wd = parts[i].value;
      if (parts[i].type === 'hour') hh = parseInt(parts[i].value, 10);
      if (parts[i].type === 'minute') mm = parseInt(parts[i].value, 10);
    }
    if (hh === 24) hh = 0;
    return { day: SHORT[wd] != null ? SHORT[wd] : 0, minutes: hh * 60 + mm };
  }

  /* كل فترات العمل في الأسبوع بالدقايق من بداية الأسبوع (الأحد 00:00) */
  function weekIntervals(hours) {
    var out = [];
    if (!hours) return out;
    for (var d = 0; d < 7; d++) {
      var sessions = hours[DAY_KEYS[d]] || [];
      for (var s = 0; s < sessions.length; s++) {
        var start = parseHM(sessions[s][0]);
        var end = parseHM(sessions[s][1]);
        if (start == null || end == null) continue;
        if (end <= start) end += 1440; /* فترات بتعدي نص الليل */
        out.push({ start: d * 1440 + start, end: d * 1440 + end, day: d });
      }
    }
    return out;
  }

  function isOpen24(hours) {
    var all = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'];
    for (var i = 0; i < all.length; i++) {
      var s = hours && hours[all[i]];
      if (!s || s.length !== 1) return false;
      var a = parseHM(s[0][0]);
      var b = parseHM(s[0][1]);
      if (!(a === 0 && (b === 1440 || b === 0))) return false;
    }
    return true;
  }

  /* الحالة دلوقتي: {open, end, nextStart, today, fullDay} */
  function getStatus(place, now) {
    var t = now || cairoNow();
    if (place && place.daysDeclared && place.daysDeclared.length && place.daysDeclared.indexOf(DAY_KEYS[t.day]) < 0) {
      return { open: false, unknown: true, partial: true, nextStart: null, today: t.day, fullDay: false };
    }
    var nowAbs = t.day * 1440 + t.minutes;
    var iv = weekIntervals(place && place.hours);
    var i, s, e;

    for (i = 0; i < iv.length; i++) {
      s = iv[i].start;
      e = iv[i].end;
      /* نطابق نفس الأسبوع والاسبوع اللي قبله (لفترات اللي بتعدي الأحد) */
      if ((nowAbs >= s && nowAbs < e) || (nowAbs + 10080 >= s && nowAbs + 10080 < e)) {
        var endAbs = (nowAbs >= s && nowAbs < e) ? e : e;
        return {
          open: true,
          end: endAbs,
          nextStart: null,
          today: t.day,
          fullDay: endAbs - s >= 1440 || isOpen24(place.hours)
        };
      }
    }

    var best = null;
    for (i = 0; i < iv.length; i++) {
      s = iv[i].start;
      if (s > nowAbs && (best == null || s < best)) best = s;
      if (s + 10080 > nowAbs && (best == null || s + 10080 < best)) best = s + 10080;
    }
    return { open: false, end: null, nextStart: best, today: t.day, fullDay: false };
  }

  /* نص المواعيد اليومية: «٤ م — ٩ م» أو «قافل» */
  function sessionsText(place, dayKey) {
    if (place && place.daysDeclared && place.daysDeclared.length && place.daysDeclared.indexOf(dayKey) < 0) return 'مش معلن';
    var sessions = (place && place.hours && place.hours[dayKey]) || [];
    if (!sessions.length) return 'قافل';
    return sessions
      .map(function (x) {
        var a = parseHM(x[0]);
        var b = parseHM(x[1]);
        if (a === 0 && (b === 1440 || b === 0)) return '٢٤ ساعة';
        return a + '-' + b;
      })
      .join('، ');
  }

  /* مسافة بالكيلومتر بين نقطتين */
  function distanceKm(a, b) {
    if (!a || !b) return null;
    var R = 6371;
    var dLat = ((b.lat - a.lat) * Math.PI) / 180;
    var dLng = ((b.lng - a.lng) * Math.PI) / 180;
    var la1 = (a.lat * Math.PI) / 180;
    var la2 = (b.lat * Math.PI) / 180;
    var h =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  var api = {
    DAY_KEYS: DAY_KEYS,
    DAY_NAMES: DAY_NAMES,
    parseHM: parseHM,
    cairoNow: cairoNow,
    weekIntervals: weekIntervals,
    getStatus: getStatus,
    sessionsText: sessionsText,
    isOpen24: isOpen24,
    distanceKm: distanceKm
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Hours = api;
})(typeof window !== 'undefined' ? window : this);
