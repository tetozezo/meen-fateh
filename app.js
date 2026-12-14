/* مين فاتح؟ — دمياط */
(function () {
  'use strict';

  var H = window.Hours;
  var BUILD = 'v43 · 2026-12-14 21:58';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var TYPES = {
    clinic: { label: 'عيادات', one: 'دكتور', icon: 'stetho', route: '#/clinics' },
    pharmacy: { label: 'صيدليات', one: 'صيدلية', icon: 'pill', route: '#/pharmacies' },
    lab: { label: 'معامل', one: 'معمل', icon: 'flask', route: '#/labs' },
    radiology: { label: 'مراكز أشعة', one: 'مركز أشعة', icon: 'scan', route: '#/radiology' }
  };

  var ICONS = {
    home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/>',
    ambulance:
      '<rect x="2.5" y="7.5" width="19" height="12.5" rx="3"/><path d="M8.5 11v5M6 13.5h5"/><path d="M14.5 11.5h4M14.5 15h4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c0-3.6 3.4-5.5 7.5-5.5s7.5 1.9 7.5 5.5"/>',
    bell: '<path d="M18 16.5v-5a6 6 0 1 0-12 0v5l-2 3h16z"/><path d="M9.5 21.5h5"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3"/>',
    phone:
      '<path d="M6.5 3.5h3l1.8 4.4-2.3 1.5a12.5 12.5 0 0 0 6.1 6.1l1.5-2.3 4.4 1.8v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>',
    whatsapp:
      '<path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.4z"/><path d="M8.8 8.7c.2-.5.5-.5.8-.5h.6c.2 0 .4 0 .6.5l.7 1.6c.1.3 0 .5-.1.7l-.5.6c-.1.2-.2.3 0 .6a7 7 0 0 0 3.2 2.8c.3.1.4 0 .6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.4.4a2 2 0 0 1-1.4 1.9c-.7.2-1.6.3-3.4-.5a11 11 0 0 1-4.6-4.5c-.6-1.1-.7-2-.5-2.7z"/>',
    pin: '<path d="M12 21.5s7-6.6 7-11.5a7 7 0 1 0-14 0c0 4.9 7 11.5 7 11.5z"/><circle cx="12" cy="10" r="2.6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.5 2"/>',
    calendar: '<rect x="3.5" y="5.5" width="17" height="15" rx="3"/><path d="M8 3.5v4M16 3.5v4M3.5 10.5h17"/>',
    star: '<path d="M12 4l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.8-5.1 2.8 1-5.7-4.1-4 5.7-.8z"/>',
    flag: '<path d="M6 21V4.5c4-2 7 2 11 0V14c-4 2-7-2-11 0"/>',
    plus: '<path d="M12 5.5v13M5.5 12h13"/>',
    folder:
      '<path d="M3.5 8a2 2 0 0 1 2-2h3.8l2 2.2h7.2a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2z"/>',
    money: '<rect x="2.5" y="6.5" width="19" height="11" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01M18 12h.01"/>',
    repeat:
      '<path d="M17 3.5 20.5 7 17 10.5"/><path d="M20.5 7H7a3.5 3.5 0 0 0-3.5 3.5"/><path d="M7 20.5 3.5 17 7 13.5"/><path d="M3.5 17H17a3.5 3.5 0 0 0 3.5-3.5"/>',
    house: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
    alert: '<path d="M12 3.5 21 20H3z"/><path d="M12 9.5v5M12 17h.01"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    box: '<path d="M12 3 21 7.5v9L12 21 3 16.5v-9z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
    offline: '<path d="M5.5 17h10.5a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.4 7.7"/><path d="M3.5 3.5l17 17"/>',
    note: '<path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14.5 3.5V8H19M9 12.5h7M9 16.5h5"/>',
    download: '<path d="M12 4v11M7.5 11l4.5 4.5L16.5 11"/><path d="M4.5 20h15"/>',
    truck:
      '<path d="M2.5 7h10.5v10H2.5z"/><path d="M13 11h4l3.5 3.5V17H13z"/><circle cx="6.5" cy="18.5" r="1.7"/><circle cx="17" cy="18.5" r="1.7"/>',
    stetho:
      '<path d="M7 3v6a3.5 3.5 0 0 0 7 0V3"/><path d="M10.5 12.5v2.5a3.5 3.5 0 0 0 3.5 3.5h.5"/><circle cx="17.5" cy="18.5" r="2.5"/>',
    baby: '<circle cx="12" cy="8.5" r="4.2"/><path d="M5.5 21c0-3.7 2.9-6 6.5-6s6.5 2.3 6.5 6"/>',
    bone:
      '<g transform="rotate(-45 12 12)"><rect x="6" y="9.5" width="12" height="5" rx="2.5"/><circle cx="6" cy="9.5" r="2.2"/><circle cx="6" cy="14.5" r="2.2"/><circle cx="18" cy="9.5" r="2.2"/><circle cx="18" cy="14.5" r="2.2"/></g>',
    tooth:
      '<path d="M12 5c-2.3-1.6-6-1-6 2.4 0 2 .7 3.4 1.2 6.1.4 2.2.6 5.1 1.9 5.1 1.2 0 1.2-2.4 1.7-4.3.3-1.3.6-2 1.2-2s.9.7 1.2 2c.5 1.9.5 4.3 1.7 4.3 1.3 0 1.5-2.9 1.9-5.1.5-2.7 1.2-4.1 1.2-6.1C18 4 14.3 3.4 12 5z"/>',
    female: '<circle cx="12" cy="6.5" r="3.5"/><path d="M12 10v10M8.5 15h7"/>',
    drop: '<path d="M12 3.5s6 6.7 6 10.5a6 6 0 0 1-12 0c0-3.8 6-10.5 6-10.5z"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-9.6A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 3C19.5 15.4 12 20 12 20z"/>',
    eye: '<path d="M2.5 12S6 6.2 12 6.2 21.5 12 21.5 12 18 17.8 12 17.8 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    pill: '<g transform="rotate(-45 12 12)"><rect x="4.5" y="8.5" width="15" height="7" rx="3.5"/><path d="M12 8.5v7"/></g>',
    flask:
      '<path d="M9.5 3.5h5M10.5 3.5v5.2L5.8 18a2.4 2.4 0 0 0 2.1 3.5h8.2a2.4 2.4 0 0 0 2.1-3.5l-4.7-9.3V3.5"/><path d="M7.6 14.5h8.8"/>',
    scan: '<circle cx="12" cy="10" r="6.8"/><path d="M12 3.2v2.2M12 14.6v2.2M8.6 10h6.8"/><path d="M5 20.5h14"/><path d="M9 20.5v-2M15 20.5v-2"/>'
  };
  function ic(name) {
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      (ICONS[name] || '') +
      '</svg>'
    );
  }

  var state = {
    places: [],
    specs: [],
    center: null,
    query: '',
    spec: null,
    onlyOpen: false,
    loc: null,
    locNote: '',
    loaded: false,
    updated: '',
    version: ''
  };
  var installEvent = null;

  function ar(v) {
    return String(v).replace(/[\u0660-\u0669]/g, function (d) {
      return String(d.charCodeAt(0) - 0x0660);
    });
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key) || 'null');
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      return null;
    }
  }
  function findPlace(id) {
    return state.places.filter(function (p) {
      return p.id === id;
    })[0];
  }

  /* ---------- الوقت ---------- */

  function fmtTime(absMin) {
    var m = ((absMin % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60);
    var mm = m % 60;
    var suffix = h < 12 ? 'ص' : 'م';
    var h12 = h % 12 || 12;
    return ar(h12) + (mm ? ':' + ar(('0' + mm).slice(-2)) : '') + ' ' + suffix;
  }
  function fmtTimeLong(absMin) {
    var m = ((absMin % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60);
    var mm = m % 60;
    var suffix = h < 12 ? 'صباحًا' : 'مساءً';
    var h12 = h % 12 || 12;
    return ar(h12) + (mm ? ':' + ar(('0' + mm).slice(-2)) : '') + ' ' + suffix;
  }
  function durText(mins) {
    if (mins == null) return '';
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    var parts = [];
    if (h) parts.push(h === 1 ? 'ساعة' : h === 2 ? 'ساعتين' : h <= 10 ? ar(h) + ' ساعات' : ar(h) + ' ساعة');
    if (m) parts.push(m === 1 ? 'دقيقة' : m === 2 ? 'دقيقتين' : m <= 10 ? ar(m) + ' دقايق' : ar(m) + ' دقيقة');
    return parts.join(' و ');
  }
  function greeting() {
    var h = Math.floor(H.cairoNow().minutes / 60);
    if (h < 12) return 'صباح الخير';
    if (h < 17) return 'نهارك سعيد';
    return 'مساء الخير';
  }

  function statusOf(p) {
    if (p.hoursUnknown) {
      return { open: false, unknown: true, nextStart: null, today: H.cairoNow().day, fullDay: false };
    }
    if (p.manualClosed) {
      return { open: false, nextStart: null, today: H.cairoNow().day, fullDay: false, manual: true };
    }
    return H.getStatus(p);
  }
  function statusText(p, st) {
    if (st.unknown) return 'مواعيده مش معلنة — اتصل قبل ما تروح';
    if (st.manual) return 'قافل — إيقاف مؤقت';
    if (st.open) {
      if (st.fullDay) return 'فاتح ٢٤ ساعة';
      return 'فاتح الآن — بيقفل ' + fmtTime(st.end);
    }
    if (st.nextStart == null) return 'قافل';
    var diff = Math.floor(st.nextStart / 1440) - st.today;
    var when = '';
    if (diff === 1) when = 'بكرة ';
    else if (diff > 1 && diff < 7) when = H.DAY_NAMES[H.DAY_KEYS[(st.today + diff) % 7]] + ' ';
    else if (diff >= 7) when = 'الأسبوع الجاي ';
    return 'قافل — بيفتح ' + when + fmtTime(st.nextStart);
  }
  function badge(p) {
    var st = statusOf(p);
    return (
      '<span class="badge ' +
      (st.open ? 'is-open' : st.unknown ? 'is-unknown' : 'is-closed') +
      '"><span class="dot"></span>' +
      statusText(p, st) +
      '</span>'
    );
  }
  function subtitle(p) {
    var tail = p.area ? ' · ' + p.area : '';
    if (p.type === 'clinic') return (p.specialty || 'عيادة') + tail;
    if (p.type === 'pharmacy') return 'صيدلية' + tail;
    return (p.kinds || []).join(' و') + tail;
  }
  function avatarTag(p) {
    return (
      '<span class="avatar">' + ic(p.icon) +
      (p.photo ? '<img class="avatar-img" src="' + esc(p.photo) + '" alt="" loading="lazy" onerror="this.remove()">' : '') +
      '</span>'
    );
  }
  function ratingLine(p) {
    if (!p.rating) return '';
    return (
      '<span class="place-rate">★ ' + ar(p.rating.toFixed(1)) +
      (p.reviews ? ' <span class="muted">· ' + ar(p.reviews) + ' تقييم</span>' : '') +
      '</span>'
    );
  }

  function discTag(p) {
    return p.discountUnit === 'egp'
      ? 'خصم ' + ar(p.discount) + ' ج'
      : 'خصم ' + ar(p.discount) + '٪';
  }

  function priceBlock(p) {
    if (!p.price) return '';
    var label = p.priceLabel || 'السعر';
    if (!p.discount || !p.priceAfter) {
      return '<div class="price-one"><b>' + ar(p.price) + ' جنيه</b> <span class="muted small">' + label + '</span></div>';
    }
    return (
      '<div class="price-box">' +
      '<span class="pb-tag">' + discTag(p) + '</span>' +
      '<b class="pb-new">' + ar(p.priceAfter) + ' جنيه</b>' +
      '<s class="pb-old">' + ar(p.price) + ' جنيه</s>' +
      '<span class="pb-lbl">الخصم بعد ' + label + '</span>' +
      '</div>'
    );
  }

  function facts(p) {
    var out = [];
    if (p.type === 'clinic') {
      if (p.price && !p.discount) out.push('الكشف ' + ar(p.price) + ' جنيه');
      if (p.revisitFree) out.push('الإعادة مجانًا');
      if (p.homeVisit) out.push('بيزور البيت');
      if (p.emergency) out.push('طوارئ');
    } else if (p.type === 'pharmacy') {
      if (p.delivery24) out.push('__GREEN__فيها توصيل');
    } else {
      if (p.price && !p.discount) out.push('التحليل ' + ar(p.price) + ' جنيه');
      if (p.resultTime) out.push(p.resultTime);
      if (p.homeVisit) out.push('سحب عينات من البيت');
    }
    return out
      .filter(Boolean)
      .map(function (f) {
        if (f.indexOf('__GREEN__') === 0) {
          return '<span class="fact fact-green">' + esc(f.replace('__GREEN__', '')) + '</span>';
        }
        return '<span class="fact">' + esc(f) + '</span>';
      })
      .join('');
  }
  function arDate(ms) {
    try {
      var f = new Intl.DateTimeFormat('ar-EG', {
        timeZone: 'Africa/Cairo',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
      return ar(f.format(new Date(ms)));
    } catch (e) {
      return '';
    }
  }
  function staleNote() {
    if (state.source !== 'cache') return '';
    return (
      '<p class="stale">مفيش اتصال ببيانات الأماكن دلوقتي — دي آخر نسخة محفوظة' +
      (state.updated ? ' (آخر تحديث: ' + esc(state.updated) + ')' : '') +
      '، والمواعيد اللي تحتها مش لحظية.</p>'
    );
  }
  function callLink(p) {
    var n = p.whatsapp || p.phone || '';
    n = String(n).replace(/[^0-9+]/g, '');
    if (/^\d{4,6}$/.test(n)) return 'tel:' + n;
    if (n.indexOf('0') === 0) n = '20' + n.slice(1);
    return 'tel:+' + n.replace(/^\+/, '');
  }
  function waLink(p, text) {
    var w = String(p.whatsapp || '').replace(/[^0-9]/g, '');
    if (!/^201\d{9}$/.test(w)) return '';
    return 'https://wa.me/' + w + '?text=' + encodeURIComponent(text);
  }
  function waBtn(p, text, cls, label) {
    var l = waLink(p, text);
    if (!l) return '';
    return '<a class="btn ' + cls + '" href="' + l + '">' + ic('whatsapp') + ' ' + label + '</a>';
  }
  function mapLink(p) {
    if (p.mapLink) return p.mapLink;
    if (p.lat && p.lng) return 'https://www.google.com/maps/search/?api=1&query=' + p.lat + ',' + p.lng;
    var q = [p.name, p.address, p.area, 'دمياط'].filter(Boolean).join(' ');
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  }
  function bookMsg(p) {
    if (p.type === 'lab') return 'السلام عليكم، عايز أحجز تحليل عند ' + p.name + ' وأعرف سعر التحليل — من تطبيق مين فاتح؟';
    if (p.type === 'pharmacy') return 'السلام عليكم، عايز أطلب دوا من ' + p.name + ' — من تطبيق مين فاتح؟';
    return 'السلام عليكم، عايز أحجز دور عند ' + p.name + ' — من تطبيق مين فاتح؟';
  }
  function askMsg(p) {
    return 'السلام عليكم، عايز أعرف أسعار التحاليل عند ' + p.name + ' — من تطبيق مين فاتح؟';
  }

  /* ---------- كروت ---------- */

  function placeCard(p) {
    if (p.type === 'pharmacy') return pharmCard(p);
    if (p.type === 'lab' || p.type === 'radiology') return labCard(p);
    return clinicCard(p);
  }

  function docAvatar(cls) {
    return (
      '<svg class="' + cls + '" viewBox="0 0 64 64" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="32" fill="#e7f6ee"/>' +
      '<circle cx="32" cy="24.5" r="10.5" fill="#a7d8bb"/>' +
      '<path d="M11 58c1.8-11.4 10-17.6 21-17.6S51.2 46.6 53 58z" fill="#cbe9d8"/>' +
      '<path d="M25.5 40.5v5.6a6.5 6.5 0 0 0 13 0v-5.6" fill="none" stroke="#12813f" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="38.5" cy="50" r="3.1" fill="#12813f"/>' +
      '</svg>'
    );
  }

  function initialsOf(name) {
    var n = String(name || '')
      .replace(/^(د\.?|دكتور|دكتورة|أ\.?|د\/)\s*/u, '')
      .trim();
    var w = n.split(/\s+/).filter(Boolean);
    return (w[0] || '؟').slice(0, 1);
  }

  function clinicCard(p) {
    var st = statusOf(p);
    var open = st.open;
    var badge = st.unknown
      ? '<span class="dbadge unknown"><span class="dot"></span>مواعيد غير معلنة</span>'
      : open
        ? '<span class="dbadge"><span class="dot"></span>فاتح الآن</span>'
        : '<span class="dbadge closed"><span class="dot"></span>قافل</span>';

    var line = (p.specialty || 'عيادة') + (p.address ? ' • ' + p.address : p.area ? ' • ' + p.area : '');
    var stTxt = st.unknown
      ? 'اتصل قبل ما تروح'
      : open
        ? 'فاتح الآن' + (st.fullDay ? ' • 24 ساعة' : st.end != null ? ' • يقفل ' + fmtTime(st.end) : '')
        : st.nextStart != null
          ? 'قافل • يفتح ' + fmtTime(st.nextStart)
          : 'قافل';

    var disc = '';
    if (p.price && p.discount && p.priceAfter) {
      disc =
        '<div class="disc">' +
        '<div class="disc-row"><span>الكشف</span><s>' + ar(p.price) + ' جنيه</s></div>' +
        '<div class="disc-row big"><span>هتدفع</span><b>' + ar(p.priceAfter) + ' جنيه بس</b></div>' +
        '</div>';
    } else if (p.price) {
      disc = '<div class="disc"><div class="disc-row big"><span>الكشف</span><b>' + ar(p.price) + ' جنيه</b></div></div>';
    }

    var acts =
      '<button class="btn btn-primary" data-act="book" data-id="' + p.id + '">' + ic('calendar') + ' احجز دورك</button>' +
      '<a class="btn btn-outline" href="' + callLink(p) + '">' + ic('phone') + ' اتصل</a>';

    return (
      '<article class="dcard' + (open ? ' open' : ' closed') + '">' +
      badge +
      '<a class="dcard-top" href="#/place/' + p.id + '">' +
      '<span class="dav">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="" loading="lazy" onerror="this.remove()">' : docAvatar('dav-svg')) + '</span>' +
      '<span class="dmain">' +
      '<span class="dname">' + esc(p.name) + '</span>' +
      '<span class="dline">' + esc(line) + '</span>' +
      '<span class="dstatus ' + (st.unknown ? 'unknown' : open ? '' : 'closed') + '">' + ic('clock') + esc(stTxt) + '</span>' +
      '</span></a>' +
      disc +
      '<div class="dacts">' + acts + '</div>' +
      '</article>'
    );
  }

  function pharmCard(p) {
    var st = statusOf(p);
    var open = st.open;
    var stat = st.unknown
      ? '<span class="pstat closed">' + ic('clock') + 'مواعيد غير معلنة</span>'
      : open
        ? '<span class="pstat open">' + ic('clock') + (st.fullDay ? 'فاتحة 24 ساعة' : 'فاتحة' + (st.end != null ? ' - بتقفل ' + fmtTime(st.end) : '')) + '</span>'
        : '<span class="pstat soon">' + ic('clock') + 'قافلة' + (st.nextStart != null ? ' - بتفتح ' + fmtTime(st.nextStart) : '') + '</span>';
    var deliv = p.delivery24 || p.delivery
      ? '<span class="deliv">' + ic('truck') + (p.delivery24 ? 'توصيل 24 ساعة' : 'فيها توصيل') + '</span>'
      : '<span class="deliv off">' + ic('truck') + 'لا يوجد توصيل</span>';
    var disc = p.discount ? '<span class="pdisc">' + esc(discTag(p)) + '</span>' : '';
    var wa = waBtn(p, 'السلام عليكم، عايز أستفسر عن دوا — من تطبيق مين فاتح؟', 'btn-primary', 'اطلب واتساب');
    return (
      '<article class="pcard' + (open ? '' : ' closed') + '">' +
      '<a class="pcard-top" href="#/place/' + p.id + '">' +
      '<span class="pico' + (open ? '' : ' closed') + '">' + ic('plus') + '</span>' +
      '<span style="flex:1;min-width:0">' +
      '<span class="pcard-name">' + esc(p.name) + '</span>' +
      stat +
      '</span></a>' +
      '<div class="prow">' + deliv + disc + '</div>' +
      '<div class="pacts' + (wa ? '' : ' one') + '">' +
      (wa || '') +
      '<a class="btn ' + (wa ? 'btn-outline' : 'btn-primary') + '" href="' + callLink(p) + '">' + ic('phone') + ' اتصل</a>' +
      '</div></article>'
    );
  }

  function labCard(p) {
    var st = statusOf(p);
    var open = st.open;
    var tileCls = st.unknown ? 'grey' : open ? '' : 'grey';
    var line = st.unknown
      ? 'مواعيد غير معلنة'
      : open
        ? st.fullDay ? 'فاتح 24 ساعة' : st.end != null ? 'بيقفل ' + fmtTime(st.end) : 'فاتح الآن'
        : st.nextStart != null
          ? 'يفتح ' + fmtTime(st.nextStart)
          : 'قافل';
    var disc = p.discount ? '<span class="lpill">' + esc(discTag(p)) + '</span>' : '';
    return (
      '<article class="lcard">' +
      '<span class="lbadge' + (open ? '' : ' closed') + '"><span class="dot"></span>' + (st.unknown ? 'غير معلن' : open ? 'فاتح' : 'قافل') + '</span>' +
      '<a class="lcard-top" href="#/place/' + p.id + '">' +
      '<span class="ltile ' + tileCls + '">' + ic(p.type === 'radiology' ? 'scan' : 'flask') + '</span>' +
      '<span style="flex:1;min-width:0">' +
      '<span class="lname">' + esc(p.name) + '</span>' +
      '<span class="lline">' + ic('clock') + esc(line) + '</span>' +
      '<br>' + disc +
      '</span></a>' +
      '<div class="laddr">' + ic('pin') + esc(p.area ? 'دمياط - ' + p.area : p.address || 'دمياط') + '</div>' +
      '</article>'
    );
  }

  /* ---------- الرئيسية ---------- */

  function viewHome() {
    if (state.loaded && !state.places.length) {
      return (
        '<div class="card" style="text-align:center;padding:26px 18px">' +
        '<div class="ico-lg">' + ic('folder') + '</div>' +
        '<b style="font-size:20px">مفيش بيانات دلوقتي</b>' +
        '<p class="muted small" style="margin:6px 0 14px">مقدرناش نجيب بيانات الأماكن. اتأكد من النت وجرّب تاني.</p>' +
        '<button class="btn btn-primary" data-act="retry">إعادة المحاولة</button>' +
        '</div>'
      );
    }
    var counts = { clinic: 0, pharmacy: 0, lab: 0, radiology: 0 };
    var opens = { clinic: 0, pharmacy: 0, lab: 0, radiology: 0 };
    state.places.forEach(function (p) {
      if (counts[p.type] == null) return;
      counts[p.type]++;
      if (statusOf(p).open) opens[p.type]++;
    });

    function sub(n, one, many, openN, openOne, openMany) {
      if (!n) return { txt: 'لسه مفيش مسجلين', muted: true };
      if (!openN) return { txt: ar(n) + ' ' + one, muted: false };
      return { txt: ar(n) + ' ' + one + ' • ' + ar(openN) + ' ' + (openN === 1 ? openOne : openMany), muted: false };
    }

    var tiles = [
      { href: '#/clinics', icon: 'stetho', cls: 'teal', label: 'عيادات', s: sub(counts.clinic, 'دكتور', 'دكاترة', opens.clinic, 'فاتح', 'فاتحين') },
      { href: '#/pharmacies', icon: 'pill', cls: '', label: 'صيدليات', s: sub(counts.pharmacy, 'صيدلية', 'صيدليات', opens.pharmacy, 'فاتحة', 'فاتحة') },
      { href: '#/labs', icon: 'flask', cls: '', label: 'معامل تحاليل', s: sub(counts.lab, 'معمل', 'معامل', opens.lab, 'فاتح', 'فاتحة') },
      {
        href: '#/radiology',
        icon: 'scan',
        cls: 'blue',
        label: 'مراكز أشعة',
        s: counts.radiology
          ? sub(counts.radiology, 'مركز', 'مراكز', opens.radiology, 'فاتح', 'فاتحة')
          : { txt: 'قريب — بنجمّع البيانات', muted: true }
      },
      { href: '#/add', icon: 'house', cls: '', label: 'سجل عيادتك بلاش', s: { txt: 'انضم الآن مجانًا', muted: false }, plus: true },
      { href: '#/emergency', icon: 'ambulance', cls: 'red', label: 'طوارئ 123', s: { txt: 'خدمة 24 ساعة', muted: false, red: true } }
    ];

    var grid = tiles
      .map(function (t) {
        return (
          '<a class="tile" href="' + t.href + '">' +
          '<span class="tile-ico ' + t.cls + '">' + ic(t.icon) + (t.plus ? '<span class="plus-badge">+</span>' : '') + '</span>' +
          '<b>' + esc(t.label) + '</b>' +
          '<small class="' + (t.s.red ? 'red-s' : t.s.muted ? 'muted-s' : '') + '">' + esc(t.s.txt) + '</small>' +
          '</a>'
        );
      })
      .join('');

    return (
      '<div class="hero"><div class="hero-card">' +
      '<div class="hero-logo"><img src="logo-full.png" alt="مين فاتح؟ في دمياط" /></div>' +
      '<p>اعرف مين فاتح دلوقتي واحجز وخد خصمك</p>' +
      '</div></div>' +
      staleNote() +
      '<div class="searchbox">' +
      '<span class="mag" aria-hidden="true">' + ic('search') + '</span>' +
      '<input id="q" type="search" inputmode="search" autocomplete="off" placeholder="ابحث عن عيادة، صيدلية، معمل..." value="' + esc(state.query) + '">' +
      (micSupported() ? '<button class="mic" id="mic" aria-label="بحث بالصوت">' + ic('mic') + '</button>' : '') +
      '</div>' +
      '<div id="searchOut"></div>' +
      '<div id="homeBody">' +
      '<div class="grid6">' + grid + '</div>' +
      '<a class="cta" href="#/open">مين فاتح دلوقتي؟</a>' +
      '</div>'
    );
  }

  /* ---------- القوائم ---------- */

  function viewList(type) {
    var info = TYPES[type] || TYPES.clinic;
    var all = state.places.filter(function (p) {
      return p.type === type;
    });
    if (type === 'radiology' && !all.length) {
      return (
        '<div class="soon-wrap">' +
        '<div class="soon-ico">' + ic('scan') + '</div>' +
        '<b>مراكز الأشعة قريب</b>' +
        '<p>لسه بنجمع بيانات مراكز الأشعة في دمياط ونتأكد منها. أول ما تكون جاهزة هتلاقيها هنا بمواعيدها وخصوماتها.</p>' +
        '<a class="btn btn-primary" href="#/">رجوع للرئيسية</a>' +
        '</div>'
      );
    }
    var openN = all.filter(function (p) {
      return statusOf(p).open;
    }).length;

    var filters = '';
    if (type === 'clinic') {
      var specs = state.specs
        .map(function (s) {
          var n = all.filter(function (p) {
            return p.spec === s.key;
          }).length;
          return n ? { key: s.key, label: s.label, n: n } : null;
        })
        .filter(Boolean)
        .sort(function (a, b) {
          return b.n - a.n;
        })
        .slice(0, 8);
      var specOn = state.specFilter || '';
      filters =
        '<div class="filters">' +
        '<button class="f' + (!specOn && !state.onlyOpen ? ' on' : '') + '" data-act="filter-all">الكل</button>' +
        specs
          .map(function (s) {
            return '<button class="f' + (specOn === s.key ? ' on' : '') + '" data-act="filter-spec" data-spec="' + s.key + '">' + esc(s.label) + '</button>';
          })
          .join('') +
        '<button class="f' + (state.onlyOpen ? ' on' : '') + '" data-act="toggle-open"><span class="dotg"></span>فاتح دلوقتي بس</button>' +
        '</div>';
    } else if (type === 'pharmacy') {
      filters =
        '<div class="filters">' +
        '<button class="f' + (state.onlyOpen ? ' on' : '') + '" data-act="toggle-open">✓ فاتحة دلوقتي بس</button>' +
        '<button class="f' + (state.delivery ? ' on' : '') + '" data-act="toggle-delivery">' + ic('truck') + ' فيها توصيل</button>' +
        '</div>';
    }

    var list = all.filter(function (p) {
      if (state.onlyOpen && !statusOf(p).open) return false;
      if (type === 'clinic' && state.specFilter && p.spec !== state.specFilter) return false;
      if (type === 'pharmacy' && state.delivery && !(p.delivery24 || p.delivery)) return false;
      return true;
    });
    list = list.slice().sort(function (a, b) {
      return orderRank(a) - orderRank(b);
    });

    var chip = '';
    if (type === 'pharmacy' || type === 'lab') {
      chip = '<span class="count-chip">' + ar(list.length) + '/' + ar(all.length) + '</span>';
    }

    return (
      filters +
      chip +
      '<div class="list">' + list.map(placeCard).join('') + '</div>' +
      (list.length
        ? ''
        : '<p class="empty">' + (state.onlyOpen || state.delivery ? 'مفيش حاجة مطابقة للفلتر ده دلوقتي.' : 'لسه مفيش أماكن مسجلة في القسم ده.') + '</p>')
    );
  }

  function orderRank(p) {
    var st = statusOf(p);
    if (st.open) return 0;
    if (st.unknown) return 1;
    return 2;
  }

  function viewSpec(key) {
    var s = state.specs.filter(function (x) {
      return x.key === key;
    })[0];
    var list = state.places
      .filter(function (p) {
        return p.spec === key;
      })
      .sort(function (a, b) {
        return orderRank(a) - orderRank(b);
      });
    var openN = list.filter(function (p) {
      return statusOf(p).open;
    }).length;
    return (
      '<p class="page-sub">' + ar(list.length) + ' دكتور · ' + ar(openN) + ' ' + (openN === 1 ? 'فاتح' : 'فاتحين') + ' دلوقتي</p>' +
      '<div class="list">' + list.map(placeCard).join('') + '</div>' +
      (list.length ? '' : '<p class="empty">مفيش دكاترة مسجلين في التخصص ده لسه.</p>')
    );
  }

  function viewOpen() {
    var list = state.places.filter(function (p) {
      return statusOf(p).open;
    });
    return (
      '<p class="page-sub">' + ar(list.length) + ' مكان فاتح حالًا</p>' +
      '<div class="list">' + list.map(placeCard).join('') + '</div>' +
      (list.length ? '' : '<p class="empty">مفيش حاجة فاتحة دلوقتي.</p>')
    );
  }

  /* ---------- صفحة المكان ---------- */

  function hoursRows(p) {
    var groups = [];
    var index = {};
    H.DAY_KEYS.forEach(function (k) {
      var sessions = (p.hours && p.hours[k]) || [];
      var key = JSON.stringify(sessions);
      if (!index[key]) {
        index[key] = { sessions: sessions, days: [] };
        groups.push(index[key]);
      }
      index[key].days.push(k);
    });
    var todayKey = H.DAY_KEYS[H.cairoNow().day];
    var openGroups = groups.filter(function (g) {
      return g.sessions.length;
    });
    var closedGroup = groups.filter(function (g) {
      return !g.sessions.length;
    })[0];

    function fmt(sess) {
      var a = H.parseHM(sess[0]);
      var b = H.parseHM(sess[1]);
      if (a === 0 && (b === 1440 || b === 0)) return '٢٤ ساعة';
      return fmtTimeLong(a) + ' — ' + fmtTimeLong(b);
    }
    function names(days) {
      return days.length === 7
        ? 'كل يوم'
        : days
            .map(function (k) {
              return H.DAY_NAMES[k];
            })
            .join(' و');
    }

    var rows = [];
    openGroups.forEach(function (g) {
      var isToday = g.days.indexOf(todayKey) > -1;
      rows.push(
        '<tr class="' + (isToday ? 'today' : '') + '"><th>' + names(g.days) + '</th><td>' +
        g.sessions
          .map(function (x) {
            return '<span class="nw">' + fmt(x).replace(/ — /g, '</span> — <span class="nw">') + '</span>';
          })
          .join('، ') + '</td></tr>'
      );
    });
    if (closedGroup) {
      var label =
        openGroups.length === 1 && closedGroup.days.length > 2 ? 'باقي الأيام' : names(closedGroup.days);
      rows.push('<tr class="offrow"><th class="off">' + label + ': قافل</th></tr>');
    }
    return rows.join('');
  }

  function updText(v) {
    var t = v || '—';
    return esc(t).replace(/([0-9\u0660-\u0669])\s+([\u0645\u0635])/g, '$1&nbsp;$2');
  }

  function viewPlace(id) {
    var p = findPlace(id);
    if (!p) return '<p class="empty">المكان ده مش موجود.</p>';
    var st = statusOf(p);
    var ratings = store('mf-ratings') || {};
    var myRating = ratings[p.id] || 0;
    var back = p.type === 'pharmacy' ? '#/pharmacies' : p.type === 'lab' ? '#/labs' : p.type === 'radiology' ? '#/radiology' : '#/clinics';

    var pill = st.unknown
      ? '<span class="unknown"><span class="dot"></span>مواعيد غير معلنة</span>'
      : st.open
        ? '<span><span class="dot"></span>فاتح الآن' + (st.fullDay ? ' • 24 ساعة' : st.end != null ? ' • بيقفل ' + fmtTime(st.end) : '') + '</span>'
        : '<span class="closed"><span class="dot"></span>قافل' + (st.nextStart != null ? ' • يفتح ' + fmtTime(st.nextStart) : '') + '</span>';

    var specIcon = p.type === 'clinic' ? (p.spec === 'asnan' ? 'tooth' : p.spec === 'atfal' ? 'baby' : 'stetho') : p.type === 'pharmacy' ? 'pill' : p.type === 'radiology' ? 'scan' : 'flask';
    var specLine = p.type === 'clinic' ? p.specialty || 'عيادة' : p.type === 'pharmacy' ? 'صيدلية' : (p.kinds || []).join(' و ') || (p.type === 'radiology' ? 'مركز أشعة' : 'معمل تحاليل');

    var addrTxt = p.address || (p.area ? 'دمياط - ' + p.area : '');
    var meta =
      '<div class="pd-meta">' +
      (addrTxt
        ? '<span>' + ic('pin') + esc(addrTxt) + '</span>'
        : '<a href="' + callLink(p) + '" style="color:inherit;text-decoration:none"><span>' + ic('pin') + 'العنوان مش معلن — اتصل</span></a>') +
      '</div>';

    var priceLabel = p.priceLabel || (p.type === 'pharmacy' ? 'السعر' : p.type === 'clinic' ? 'سعر الكشف' : 'سعر التحليل');
    var dbox = '';
    if (p.price) {
      if (p.discount && p.priceAfter) {
        var saving = Number(p.price) - Number(p.priceAfter);
        dbox =
          '<div class="dbox">' +
          '<div class="dbox-h">' + ic('money') + ' خصم خاص من ' + (p.type === 'clinic' ? 'العيادة' : 'المكان') + '</div>' +
          '<div class="dbox-row"><span>' + esc(priceLabel) + '</span><span class="dbox-val"><s>' + ar(p.price) + ' ج</s></span></div>' +
          '<div class="dbox-row"><span>الخصم</span><span class="dbox-val green">- ' + ar(saving) + ' ج</span></div>' +
          '<div class="dbox-total"><span>هتدفع</span><span>' + ar(p.priceAfter) + ' ج</span></div>' +
          '<p class="muted small" style="margin:8px 0 0;font-weight:700">' + esc(discTag(p)) + ' — الخصم بيتحسب بعد الكشف.</p>' +
          '</div>';
      } else {
        dbox =
          '<div class="dbox">' +
          '<div class="dbox-h">' + ic('money') + ' السعر</div>' +
          '<div class="dbox-total" style="border:0;margin:0;padding:0"><span>' + esc(priceLabel) + '</span><span>' + ar(p.price) + ' ج</span></div>' +
          '</div>';
      }
    }

    var acts =
      '<div class="pd-actions">' +
      (function () {
        var lbl = p.type === 'clinic' ? 'احجز دورك وخد خصمك' : p.type === 'pharmacy' ? 'اطلب دواء' : 'احجز تحليل';
        return waBtn(p, bookMsg(p), 'btn-primary', lbl) ||
          '<a class="btn btn-primary" href="' + callLink(p) + '">' + ic('phone') + ' ' + lbl + '</a>';
      })() +
      '<a class="btn btn-outline" href="' + callLink(p) + '">' + ic('phone') + ' اتصل بالمكان</a>' +
      '</div>';

    var hours = p.hoursUnknown
      ? '<h3 class="sec">المواعيد</h3><div class="card"><p class="hours-unknown">مواعيد المكان مش معلنة عندنا لسه — اتصل قبل ما تروح.</p></div>'
      : '<h3 class="sec">مواعيد العمل</h3><div class="card"><table class="hours"><tbody>' + hoursRows(p) + '</tbody></table>' +
        '</div>';

    var about = p.notes ? '<h3 class="sec">عن المكان</h3><div class="card"><p style="margin:0;font-weight:600;line-height:1.8">' + esc(p.notes) + '</p></div>' : '';

    var tests = '';
    if (p.type === 'lab') {
      tests =
        '<h3 class="sec">أسعار التحاليل</h3><div class="card">' +
        '<p style="margin:0;font-weight:800">الأسعار مش معلنة — اسأل المعمل</p>' +
        '</div>';
    }


    return (
      '<div class="place-photo' + (p.photo ? '' : ' noimg') + '">' +
      (p.photo ? '<img src="' + esc(p.photo) + '" alt="" onerror="this.remove()">'
        : '<span class="pavatar" style="color:#12813f">' +
          (p.type === 'clinic'
            ? docAvatar('pav-svg')
            : ic(p.type === 'pharmacy' ? 'pill' : p.type === 'radiology' ? 'scan' : 'flask').replace('<svg', '<svg width="54" height="54"')) +
          '</span>') +
      '</div>' +
      '<h2 class="pd-name">' + esc(p.name) + '</h2>' +
      '<div class="pd-spec">' + ic(specIcon) + esc(specLine) + '</div>' +
      '<div class="pd-pill">' + pill + '</div>' +
      meta +
      dbox +
      acts +
      hours +
      about +
      tests +
      '<div class="actions acts-stack" style="margin:14px 12px">' +
      '<a class="btn btn-outline" href="' + mapLink(p) + '" target="_blank" rel="noopener">' + ic('pin') + ' افتح الخريطة</a>' +
      '<button class="btn btn-outline gray" data-act="report" data-id="' + p.id + '">' + ic('flag') + ' بلغ عن خطأ</button>' +
      '</div>' +
      '<p class="muted small" style="text-align:center;margin:8px 0 6px">آخر تحديث للبيانات: ' + updText(state.updated) + '</p>' +
      '<input type="hidden" id="placeBack" value="' + back + '">'
    );
  }

  /* ---------- الطوارئ ---------- */

  function viewEmergency() {
    var center = state.loc || state.center || { lat: 31.4185, lng: 31.8135 };
    function nearest(filter) {
      return state.places
        .filter(filter)
        .map(function (p) {
          return { p: p, d: H.distanceKm(center, { lat: p.lat, lng: p.lng }) || 9999 };
        })
        .sort(function (a, b) {
          return a.d - b.d;
        });
    }
    var emg = nearest(function (p) {
      return p.type === 'clinic' && p.emergency && statusOf(p).open;
    }).slice(0, 3);
    var pharm = nearest(function (p) {
      return p.type === 'pharmacy' && p.delivery24 && statusOf(p).open;
    }).slice(0, 1);

    function row(item) {
      var p = item.p;
      return (
        '<article class="card place">' +
        '<a class="place-top" href="#/place/' + p.id + '">' +
        avatarTag(p) +
        '<span class="place-id"><span class="place-name">' + esc(p.name) + '</span>' +
        '<span class="place-sub">' + esc(subtitle(p)) + (item.d < 900 ? ' · ' + ar(item.d.toFixed(1)) + ' كم' : '') + '</span></span>' +
        '<span class="chev">‹</span></a>' +
        '<div class="place-status">' + badge(p) + '</div>' +
        '<div class="actions"><a class="btn btn-danger" href="' + callLink(p) + '">' + ic('phone') + ' اتصل</a>' +
        '<a class="btn btn-outline" href="#/place/' + p.id + '">التفاصيل</a></div>' +
        '</article>'
      );
    }

    return (
      '<a class="btn btn-danger btn-xl" href="tel:123">' + ic('ambulance') + ' الإسعاف — اتصل 123</a>' +
      '<p class="muted small center">رقم هيئة الإسعاف المصرية — مجاني وشغال 24 ساعة</p>' +
      '<div class="emg-head"><p>أقرب دكاترة طوارئ فاتحين دلوقتي</p></div>' +
      '<p class="muted small center">الترتيب ' + esc(state.locNote || 'من وسط دمياط') + '</p>' +
      '<div class="list">' +
      (emg.length ? emg.map(row).join('') : '<p class="empty">مفيش دكتور طوارئ فاتح دلوقتي — اتصل بالإسعاف ١٢٣.</p>') +
      '</div>' +
      '<h2 class="sec">أقرب صيدلية ٢٤ ساعة</h2>' +
      '<div class="list">' + (pharm.length ? pharm.map(row).join('') : '<p class="empty">مفيش صيدلية ٢٤ ساعة فاتحة دلوقتي.</p>') + '</div>' +
      '<p class="demo">المسافات تقديرية.</p>'
    );
  }

  /* ---------- مراجعة الطلبات ---------- */

  var REVIEW_EXEC = 'https://script.google.com/macros/s/AKfycbwoSgbppIZly4SnwQXQpNul5F6RGrafklyW4QUR6Ny07Bh2ZpwdHfyonF8esY9_hyVSOA/exec';
  var REVIEW_SEQ = 0;

  function reviewKey() {
    try {
      return atob('bWY5eDJrN3E0dA==');
    } catch (e) {
      return '';
    }
  }

  function reviewFetch(params) {
    var url = REVIEW_EXEC + '?k=' + encodeURIComponent(reviewKey()) + '&' + params + '&_=' + Date.now();
    return fetch(url, { cache: 'no-store', redirect: 'follow' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text().then(function (t) {
        var d;
        try {
          d = JSON.parse(t);
        } catch (e) {
          throw new Error('رد غير متوقع');
        }
        return d;
      });
    });
  }

  function reviewApi(params) {
    return reviewFetch(params).catch(function (e1) {
      return reviewJsonp(params).catch(function (e2) {
        throw new Error((e1 && e1.message ? e1.message : 'fetch') + ' / ' + (e2 && e2.message ? e2.message : 'jsonp'));
      });
    });
  }

  function reviewJsonp(params) {
    return new Promise(function (resolve, reject) {
      var name = 'mf_cb_' + ++REVIEW_SEQ;
      var sc = document.createElement('script');
      var done = false;
      function clean() {
        try {
          delete window[name];
        } catch (e) {
          window[name] = undefined;
        }
        if (sc.parentNode) sc.parentNode.removeChild(sc);
      }
      window[name] = function (data) {
        done = true;
        clean();
        resolve(data);
      };
      sc.onerror = function () {
        if (!done) {
          clean();
          reject(new Error('net'));
        }
      };
      sc.src = REVIEW_EXEC + '?k=' + encodeURIComponent(reviewKey()) + '&' + params + '&callback=' + name + '&_=' + Date.now();
      document.body.appendChild(sc);
      setTimeout(function () {
        if (!done) {
          clean();
          reject(new Error('timeout'));
        }
      }, 20000);
    });
  }

  function reviewPhoto(v) {
    var m = String(v || '').match(/[-\w]{25,}/);
    return m ? 'https://lh3.googleusercontent.com/d/' + m[0] + '=w1200' : '';
  }

  function reviewCard(it) {
    function row(label, val) {
      if (!val) return '';
      return '<div class="rv-row"><b>' + esc(label) + '</b><span>' + esc(val) + '</span></div>';
    }
    var hours = it.opens || it.closes ? (it.opens || '؟') + ' — ' + (it.closes || '؟') : '';
    var ph = reviewPhoto(it.photo);
    return (
      '<div class="rv-card" data-row="' + esc(it.row) + '">' +
      '<div class="rv-name">' + esc(it.name) + '</div>' +
      '<div class="rv-type">' + esc(it.typeText || '') + '</div>' +
      row('التخصص', it.spec) +
      row('العنوان', it.addr) +
      row('الموبايل', it.phone) +
      row('المواعيد', hours) +
      row('السعر', it.price) +
      row('الخصم', it.discount) +
      row('ملاحظات', it.notes) +
      (ph ? '<div class="rv-ph"><img src="' + ph + '" alt="" loading="lazy" onerror="this.parentNode.style.display=\'none\'"></div>' : '') +
      '<div class="rv-acts">' +
      '<button class="btn btn-primary" data-act="rv-approve" data-row="' + esc(it.row) + '">موافق — ينشر</button>' +
      '<button class="btn btn-outline" data-act="rv-reject" data-row="' + esc(it.row) + '">رفض</button>' +
      '</div></div>'
    );
  }

  function viewReview() {
    return (
      '<h2 class="sec">مراجعة الطلبات</h2>' +
      '<div class="rv-seg">' +
      '<button class="rv-seg-b on" data-seg="pending">الطلبات المستنية</button>' +
      '<button class="rv-seg-b" data-seg="pub">المنشور</button>' +
      '<button class="rv-seg-b" data-seg="edit">تعديل</button>' +
      '</div>' +
      '<div id="rvList"><p class="empty">جاري تحميل الطلبات…</p></div>' +
      '<div id="rvPub" style="display:none"></div>' +
      '<div id="rvEdit" style="display:none"></div>'
    );
  }

  function pubCard(it) {
    return (
      '<div class="rv-card rv-pub" data-prow="' + esc(it.row) + '">' +
      '<div class="rv-name">' + esc(it.name) + '</div>' +
      '<div class="rv-type">' + esc(it.spec || '') + (it.price ? ' · ' + esc(it.price) + ' جنيه' : '') + '</div>' +
      (it.paused ? '<div class="rv-off">موقوف — مش ظاهر في التطبيق</div>' : '') +
      '<div class="rv-acts">' +
      (it.paused
        ? '<button class="btn btn-primary" data-act="rv-resume" data-row="' + esc(it.row) + '">رجّع</button>'
        : '<button class="btn btn-outline" data-act="rv-pause" data-row="' + esc(it.row) + '">شيل</button>') +
      '</div></div>'
    );
  }

  function loadPublished() {
    var box = $('#rvPub');
    if (!box) return;
    box.innerHTML = '<p class="empty">جاري تحميل المنشور…</p>';
    reviewApi('api=published&type=clinic')
      .then(function (data) {
        if (!data || data.ok === false) {
          box.innerHTML = '<p class="empty">' + esc((data && data.error) || 'مش قادرين نجيب المنشور') + '</p>';
          return;
        }
        var items = data.items || [];
        if (!items.length) {
          box.innerHTML = '<p class="empty">مفيش حاجة منشورة</p>';
          return;
        }
        box.innerHTML = items.map(pubCard).join('');
      })
      .catch(function (err) {
        box.innerHTML = '<p class="empty">مش قادرين نجيب المنشور (' + esc(err && err.message ? err.message : 'خطأ') + ')</p>';
      });
  }

  function loadReview() {
    var list = $('#rvList');
    if (!list) return;
    reviewApi('api=list')
      .then(function (data) {
        if (!data || data.ok === false) {
          list.innerHTML = '<p class="empty">' + esc((data && data.error) || 'مش قادرين نجيب الطلبات دلوقتي') + '</p>';
          return;
        }
        var items = data.items || [];
        if (!items.length) {
          list.innerHTML = '<p class="empty">مفيش طلبات جديدة للمراجعة</p>';
          return;
        }
        list.innerHTML = items.map(reviewCard).join('');
      })
      .catch(function (err) {
        list.innerHTML = '<p class="empty">مش قادرين نجيب الطلبات (' + esc(err && err.message ? err.message : 'خطأ') + ') — اضغط هنا للمحاولة تاني</p>';
        list.onclick = function () {
          list.onclick = null;
          loadReview();
        };
      });
  }

  function loadEditPicker() {
    var box = $('#rvEdit');
    if (!box) return;
    box.innerHTML = '<p class="empty">جاري تحميل الأماكن…</p>';
    reviewApi('api=published&type=clinic')
      .then(function (data) {
        var items = (data && data.items) || [];
        if (!items.length) {
          box.innerHTML = '<p class="empty">مفيش أماكن</p>';
          return;
        }
        box.innerHTML =
          '<p class="hint" style="margin:0 2px 10px">اختار المكان اللي عايز تعدله</p>' +
          items
            .map(function (it) {
              return (
                '<div class="rv-card"><div class="rv-name">' + esc(it.name) + '</div>' +
                '<div class="rv-type">' + esc(it.spec || '') + '</div>' +
                '<div class="rv-acts"><button class="btn btn-outline" data-act="rv-edit" data-row="' + esc(it.row) + '">تعديل البيانات</button></div></div>'
              );
            })
            .join('');
      })
      .catch(function (err) {
        box.innerHTML = '<p class="empty">مش قادرين نجيب الأماكن (' + esc(err && err.message ? err.message : 'خطأ') + ')</p>';
      });
  }

  function rvField(k, label, val) {
    return (
      '<div class="rv-field"><label for="ef_' + k + '">' + esc(label) + '</label>' +
      '<input id="ef_' + k + '" value="' + esc(val || '') + '" autocomplete="off"></div>'
    );
  }

  function rvEditForm(row, it) {
    var box = $('#rvEdit');
    if (!box) return;
    box.innerHTML =
      '<p class="hint" style="margin:0 2px 10px">تعديل: ' + esc(it ? it.name : '') + '</p>' +
      '<div class="rv-card">' +
      rvField('name', 'الاسم', it ? it.name : '') +
      rvField('spec', 'التخصص', it ? it.spec : '') +
      rvField('addr', 'العنوان', it ? it.addr : '') +
      rvField('phone', 'الموبايل', it ? it.phone : '') +
      rvField('opens', 'يفتح (مثال 9:00)', it ? it.opens : '') +
      rvField('closes', 'يقفل (مثال 23:00)', it ? it.closes : '') +
      rvField('price', 'سعر الكشف', it ? it.price : '') +
      '<div class="rv-acts">' +
      '<button class="btn btn-primary" data-act="rv-save" data-row="' + esc(row) + '">حفظ التعديل</button>' +
      '<button class="btn btn-outline" data-act="rv-cancel">رجوع</button>' +
      '</div></div>';
  }

  function bindReview() {
    var list = $('#rvList');
    if (!list) return;
    var segs = document.querySelectorAll('.rv-seg-b');
    for (var si = 0; si < segs.length; si++) {
      segs[si].addEventListener('click', function (e) {
        var seg = e.currentTarget.getAttribute('data-seg');
        for (var sj = 0; sj < segs.length; sj++) segs[sj].classList.toggle('on', segs[sj] === e.currentTarget);
        var pending = $('#rvList');
        var pub = $('#rvPub');
        var edit = $('#rvEdit');
        pending.style.display = seg === 'pending' ? '' : 'none';
        pub.style.display = seg === 'pub' ? '' : 'none';
        if (edit) edit.style.display = seg === 'edit' ? '' : 'none';
        if (seg === 'pub') loadPublished();
        else if (seg === 'edit') loadEditPicker();
      });
    }
    var pubBox = $('#rvPub');
    if (pubBox) {
      pubBox.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-act]');
        if (!b) return;
        var act = b.getAttribute('data-act');
        var row = b.getAttribute('data-row');
        var paused = act === 'rv-pause';
        if (paused && !confirm('تشيل المكان ده من التطبيق؟')) return;
        b.disabled = true;
        b.textContent = paused ? 'جاري الشيل…' : 'جاري الرجوع…';
        reviewApi('api=' + (paused ? 'pause' : 'resume') + '&type=clinic&row=' + encodeURIComponent(row))
          .then(function (res) {
            if (res && res.ok) {
              toast(paused ? 'اتشال من التطبيق' : 'رجع للتطبيق');
              if (typeof trySheet === 'function') {
                trySheet();
              }
              setTimeout(function () {
                var pubSeg = document.querySelector('.rv-seg-b[data-seg="pub"]');
                if (pubSeg) pubSeg.click();
              }, 700);
            } else {
              toast((res && res.error) || 'حصلت مشكلة — جرب تاني');
              b.disabled = false;
              b.textContent = paused ? 'شيل' : 'رجّع';
            }
          })
          .catch(function (err) {
            toast('مش قادرين نوصل للسيرفر (' + (err && err.message ? err.message : 'خطأ') + ')');
            b.disabled = false;
            b.textContent = paused ? 'شيل' : 'رجّع';
          });
      });
    }
    var editBox = $('#rvEdit');
    if (editBox) {
      editBox.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-act]');
        if (!b) return;
        var act = b.getAttribute('data-act');
        var row = b.getAttribute('data-row');
        if (act === 'rv-cancel') {
          loadEditPicker();
          return;
        }
        if (act === 'rv-edit') {
          reviewApi('api=published&type=clinic').then(function (d) {
            var items = (d && d.items) || [];
            var it = null;
            for (var i = 0; i < items.length; i++) if (String(items[i].row) === String(row)) it = items[i];
            rvEditForm(row, it);
          });
          return;
        }
        if (act === 'rv-save') {
          var q = 'api=update&type=clinic&row=' + encodeURIComponent(row);
          ['name', 'spec', 'addr', 'phone', 'opens', 'closes', 'price'].forEach(function (k) {
            var el = document.getElementById('ef_' + k);
            if (el && el.value.trim()) q += '&' + k + '=' + encodeURIComponent(el.value.trim());
          });
          b.disabled = true;
          b.textContent = 'جاري الحفظ…';
          reviewApi(q)
            .then(function (res) {
              if (res && res.ok) {
                toast('تم الحفظ');
                if (typeof trySheet === 'function') trySheet();
                loadEditPicker();
              } else {
                toast((res && res.error) || 'حصلت مشكلة');
                b.disabled = false;
                b.textContent = 'حفظ التعديل';
              }
            })
            .catch(function (err) {
              toast('مش قادرين نوصل (' + (err && err.message ? err.message : 'خطأ') + ')');
              b.disabled = false;
              b.textContent = 'حفظ التعديل';
            });
        }
      });
    }
    list.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-act]');
      if (!b) return;
      var act = b.getAttribute('data-act');
      var row = b.getAttribute('data-row');
      if (act === 'rv-reject' && !confirm('متأكد إنك عايز ترفض الطلب ده؟')) return;
      var card = b.closest('.rv-card');
      var btns = card ? card.querySelectorAll('button') : [];
      for (var i = 0; i < btns.length; i++) btns[i].disabled = true;
      b.textContent = act === 'rv-approve' ? 'جاري النشر…' : 'جاري الرفض…';
      reviewApi('api=decide&action=' + (act === 'rv-approve' ? 'approve' : 'reject') + '&row=' + encodeURIComponent(row))
        .then(function (res) {
          if (res && res.ok) {
            toast(act === 'rv-approve' ? 'تم النشر — ظهر في التطبيق' : 'تم الرفض');
            if (act === 'rv-approve' && typeof trySheet === 'function') {
              setTimeout(function () {
                trySheet();
              }, 300);
            }
            if (card && card.parentNode) card.parentNode.removeChild(card);
            if (list && !list.querySelector('.rv-card')) list.innerHTML = '<p class="empty">مفيش طلبات جديدة للمراجعة</p>';
          } else {
            toast((res && res.error) || 'حصلت مشكلة — جرب تاني');
            for (var j = 0; j < btns.length; j++) btns[j].disabled = false;
            b.textContent = act === 'rv-approve' ? 'موافق — ينشر' : 'رفض';
          }
        })
        .catch(function (err) {
          toast('مش قادرين نوصل للسيرفر (' + (err && err.message ? err.message : 'خطأ') + ')');
          for (var j = 0; j < btns.length; j++) btns[j].disabled = false;
          b.textContent = act === 'rv-approve' ? 'موافق — ينشر' : 'رفض';
        });
    });
  }

  function bindAccountReview() {
    var line = $('#buildLine');
    var rowEl = $('#accReview');
    if (!line || !rowEl) return;
    var unlocked = false;
    try {
      unlocked = localStorage.getItem('mf-review') === '1';
    } catch (e) {}
    if (unlocked) rowEl.style.display = '';
    var t = null;
    function start() {
      t = setTimeout(function () {
        try {
          localStorage.setItem('mf-review', '1');
        } catch (e) {}
        rowEl.style.display = '';
        toast('اتفتح: مراجعة الطلبات');
      }, 900);
    }
    function stop() {
      if (t) clearTimeout(t);
      t = null;
    }
    line.addEventListener('touchstart', start, { passive: true });
    line.addEventListener('touchend', stop);
    line.addEventListener('touchmove', stop);
    line.addEventListener('mousedown', start);
    line.addEventListener('mouseup', stop);
    line.addEventListener('mouseleave', stop);
  }

  /* ---------- الحساب ---------- */

  function viewAccount() {
    var myName = 'محمد سعد';
    var myPhone = '01069266865';
    return (
      '<div class="profile">' +
      '<span class="profile-av"><img src="icon-192.png" alt="مين فاتح؟" /></span>' +
      '<span><b>' + myName + '</b><small dir="ltr">' + myPhone + '</small></span>' +
      '</div>' +
      '<div class="rows">' +
      '<a class="row" href="#/add"><span class="ric">' + ic('plus') + '</span><span class="rv">أضف مكانك<small>سجّل عيادتك أو صيدليتك مجانًا</small></span><span class="chev">‹</span></a>' +
      '<a class="row" href="#/bookings"><span class="ric">' + ic('calendar') + '</span><span class="rv">حجوزاتي<small>مفيش حجوزات لسه</small></span><span class="chev">‹</span></a>' +
      '<a class="row" href="#/emergency"><span class="ric" style="background:#fdeaea;color:#dc2626">' + ic('ambulance') + '</span><span class="rv">طوارئ 123<small>خدمة 24 ساعة</small></span><span class="chev">‹</span></a>' +
      '<a class="row" id="accReview" href="#/review" style="display:none"><span class="ric" style="background:#e8f5ee;color:#12813f">' + ic('flag') + '</span><span class="rv">مراجعة الطلبات<small>الطلبات اللي مستنية موافقتك</small></span><span class="chev">‹</span></a>' +
      '</div>' +
      '<h3 class="sec">عن التطبيق</h3>' +
      '<div class="rows">' +
      '<div class="row"><span class="ric">' + ic('box') + '</span><span class="rv">النسخة<small>' + ar(state.version || '1') + '</small></span></div>' +
      '<div class="row"><span class="ric">' + ic('calendar') + '</span><span class="rv">آخر تحديث للبيانات<small>' + updText(state.updated) + '</small></span></div>' +
      '<p class="muted small" id="buildLine" style="text-align:center;margin:12px 0 6px">نسخة الموقع: ' + BUILD + '</p>' +
      '<div class="row"><span class="ric">' + ic('offline') + '</span><span class="rv">من غير إنترنت<small>التطبيق بيفتح بعد أول فتحة</small></span></div>' +
      '</div>' +
      '<button class="btn btn-outline" data-act="install" style="width:calc(100% - 24px);margin:14px 12px;justify-content:center">' + ic('download') + ' ثبّت التطبيق على الشاشة</button>' +
      '<p class="demo">«مين فاتح؟» — دليلك الصحي في دمياط.</p>'
    );
  }

  /* ---------- البحث ---------- */

  function norm(s) {
    return String(s || '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .toLowerCase();
  }
  function viewSearch() {
    var q = state.query.trim();
    var head =
      '<div class="searchbox">' +
      '<input id="q2" type="search" inputmode="search" autocomplete="off" placeholder="دور على دكتور، صيدلية، معمل..." value="' + esc(q) + '">' +
      (micSupported() ? '<button class="mic" id="mic2" aria-label="بحث بالصوت">' + ic('mic') + '</button>' : '<span class="mic">' + ic('mic') + '</span>') +
      '</div>';
    if (!q) {
      return (
        head +
        '<p class="empty">اكتب اسم دكتور أو تخصص أو منطقة.<br><span class="small">مثال: أطفال، باطنة، الأعصر</span></p>'
      );
    }
    var nq = norm(q);
    var hits = state.places.filter(function (p) {
      var hay = norm([p.name, p.specialty, p.area, p.address, (p.kinds || []).join(' '), TYPES[p.type].label].join(' '));
      return hay.indexOf(nq) > -1;
    });
    return (
      head +
      (hits.length
        ? '<p class="muted small" style="margin:10px 2px">' + ar(hits.length) + ' نتيجة</p><div class="list">' + hits.map(placeCard).join('') + '</div>'
        : '<p class="empty">مفيش نتيجة لـ«' + esc(q) + '». جرّب اسم تخصص أو منطقة.</p>')
    );
  }

  /* ---------- مودالات ---------- */

  function openModal(html) {
    var root = $('#modalRoot');
    root.innerHTML =
      '<div class="overlay"><div class="sheet" role="dialog" aria-modal="true">' + html + '</div></div>';
    var ov = root.querySelector('.overlay');
    ov.addEventListener('click', function (e) {
      if (e.target === ov) closeModal();
    });
    document.body.classList.add('no-scroll');
  }
  function closeModal() {
    $('#modalRoot').innerHTML = '';
    document.body.classList.remove('no-scroll');
  }
  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () {
      t.classList.add('out');
      setTimeout(function () {
        t.remove();
      }, 300);
    }, 2400);
  }

  function openBook(p) {
    openModal(
      '<h3 class="sheet-h">احجز دورك عند</h3><p class="sheet-p">' + esc(p.name) + '</p>' +
      '<div class="actions"><a class="btn btn-primary" href="' + callLink(p) + '">' + ic('phone') + ' اتصل بالعيادة</a>' +
      waBtn(p, bookMsg(p), 'btn-outline', 'واتساب') + '</div>' +
      '<p class="muted small center" style="margin:12px 0 0">الحجز بالتليفون أو واتساب. الحجز أونلاين جاي في النسخة الجاية.</p>' +
      '<button class="btn btn-outline gray" data-act="close-modal" style="margin-top:10px">إلغاء</button>'
    );
  }

  function openRate(p) {
    var stars = [1, 2, 3, 4, 5]
      .map(function (n) {
        return '<button class="star" data-act="rate-set" data-n="' + n + '">★</button>';
      })
      .join('');
    openModal(
      '<h3 class="sheet-h">قيّم ' + esc(p.name) + '</h3>' +
      '<div class="stars" id="stars">' + stars + '</div>' +
      '<p class="muted small center" id="rateHint">دوس على النجوم</p>' +
      '<div class="actions"><button class="btn btn-primary" data-act="rate-save" data-id="' + p.id + '" disabled>حفظ التقييم</button>' +
      '<button class="btn btn-outline gray" data-act="close-modal">إلغاء</button></div>' +
      '<p class="muted small center" style="margin:12px 0 0">التقييم بيتحفظ على جهازك دلوقتي — تقييمات كل الناس محتاجة سيرفر لسه.</p>'
    );
  }

  function openReport(p) {
    var reasons = ['المواعيد غلط', 'الرقم غلط', 'المكان قافل نهائي', 'السعر مختلف', 'حاجة تانية'];
    openModal(
      '<h3 class="sheet-h">بلغ إن المعلومة غلط</h3><p class="sheet-p">' + esc(p.name) + '</p>' +
      '<div class="chips wrap" id="reasons">' +
      reasons
        .map(function (r) {
          return '<button class="chip" data-act="report-pick" data-r="' + esc(r) + '">' + esc(r) + '</button>';
        })
        .join('') +
      '</div>' +
      '<textarea id="reportText" class="ta" rows="3" placeholder="اكتب التفاصيل (اختياري)"></textarea>' +
      '<div class="actions"><button class="btn btn-primary" data-act="report-save" data-id="' + p.id + '">ابعت البلاغ</button>' +
      '<button class="btn btn-outline gray" data-act="close-modal">إلغاء</button></div>' +
      '<p class="muted small center" style="margin:12px 0 0">البلاغ بيتسجل على جهازك دلوقتي — الربط بلوحة الإدارة لسه.</p>'
    );
  }

  var APPS_URL = 'https://script.google.com/macros/s/AKfycbwoSgbppIZly4SnwQXQpNul5F6RGrafklyW4QUR6Ny07Bh2ZpwdHfyonF8esY9_hyVSOA/exec';
  var DAY_LIST = [['sat', 'السبت'], ['sun', 'الأحد'], ['mon', 'الاتنين'], ['tue', 'التلات'], ['wed', 'الأربع'], ['thu', 'الخميس'], ['fri', 'الجمعة']];
  var apDays = null;

  function apDaysText() {
    var out = [];
    DAY_LIST.forEach(function (d) {
      if (apDays && apDays[d[0]]) out.push(d[1]);
    });
    return out.join(', ');
  }

  function openAddPlace() {
    apDays = {};
    DAY_LIST.forEach(function (d) {
      apDays[d[0]] = true;
    });
    var dayChips = DAY_LIST.map(function (d) {
      return '<button type="button" class="chip on" data-act="day-toggle" data-day="' + d[0] + '">' + d[1] + '</button>';
    }).join('');
    var opts = Object.keys(TYPES)
      .map(function (t) {
        return '<option value="' + t + '">' + TYPES[t].label + '</option>';
      })
      .join('');
    openModal(
      '<h3 class="sheet-h">أضف مكانك</h3><p class="sheet-p">املا البيانات وهنبعتلك للإدارة للمراجعة قبل ما تظهر في التطبيق.</p>' +
      '<div class="field"><label>النوع</label><select id="apType">' + opts + '</select></div>' +
      '<div class="field"><label>اسم المكان أو الدكتور</label><input id="apName" type="text" placeholder="مثال: د. أحمد — عيادة أطفال"></div>' +
      '<div class="field"><label>التخصص / النوع</label><input id="apSpec" type="text" placeholder="باطنة / تحاليل"></div>' +
      '<div class="field"><label>العنوان</label><input id="apAddr" type="text" placeholder="شارع الجيش، دمياط"></div>' +
      '<div class="field"><label>الموبايل / واتساب</label><input id="apPhone" type="tel" inputmode="tel" placeholder="01xxxxxxxxx"></div>' +
      '<div class="field"><label>يفتح</label><input id="apOpen" type="time" value="09:00"></div>' +
      '<div class="field"><label>يقفل</label><input id="apClose" type="time" value="23:00"></div>' +
      '<div class="field"><label>أيام العمل</label><div class="chips" id="apDays">' + dayChips + '</div></div>' +
      '<div class="field"><label>سعر الكشف / التحليل</label><input id="apPrice" type="number" inputmode="numeric" placeholder="250"></div>' +
      '<div class="field"><label>الخصم (30 ج أو 10%)</label><input id="apDisc" type="text" placeholder="30 ج"></div>' +
      '<div class="field"><label>لينك صورة (اختياري)</label><input id="apPhoto" type="text" placeholder="https://drive.google.com/..."></div>' +
      '<div class="field"><label>ملاحظات</label><input id="apNotes" type="text" placeholder="الخميس إجازة"></div>' +
      '<div class="actions"><button class="btn btn-primary" data-act="add-save">إرسال للمراجعة</button>' +
      '<button class="btn btn-outline gray" data-act="close-modal">إلغاء</button></div>'
    );
  }

  function openBell() {
    openModal(
      '<h3 class="sheet-h">الإشعارات</h3>' +
      '<p class="empty" style="padding:16px 0">مفيش إشعارات دلوقتي</p>' +
      '<button class="btn btn-outline gray" data-act="close-modal">تمام</button>'
    );
  }

  function viewBookings() {
    return (
      '<div class="soon-wrap">' +
      '<div class="soon-ico">' + ic('calendar') + '</div>' +
      '<b>مفيش حجوزات لسه</b>' +
      '<p>لما تحجز دور عند دكتور من التطبيق، الحجز هيظهر هنا. دلوقتي تقدر تدور على مكان فاتح وتحجز على طول.</p>' +
      '<a class="btn btn-primary" href="#/">اتفضل الأقسام</a>' +
      '</div>'
    );
  }
  function viewAddPlace() {
    window._apPhotoData = '';
    apDays = {};
    var dayChips = DAY_LIST.map(function (d) {
      return '<button type="button" class="chip on" data-act="day-toggle" data-day="' + d[0] + '">' + d[1] + '</button>';
    }).join('');
    var opts = ['clinic', 'pharmacy', 'lab']
      .map(function (t) {
        return '<option value="' + t + '">' + TYPES[t].label + '</option>';
      })
      .join('');
    function fld(icon, id, label, ph, extra) {
      return (
        '<div class="ap-field"><span class="fic">' + ic(icon) + '</span><span style="flex:1;min-width:0">' +
        '<label for="' + id + '">' + label + '</label>' +
        '<input id="' + id + '" ' + (extra || '') + ' placeholder="' + ph + '">' +
        '</span></div>'
      );
    }
    return (
      '<div class="ap-head"><h1>سجّل عيادتك بلاش</h1><p>انضم دلوقتي وانت اللي بتحدد الخصم</p></div>' +
      '<div class="ap-field"><span class="fic">' + ic('folder') + '</span><span style="flex:1;min-width:0">' +
      '<label for="apType">النوع</label><select id="apType" style="width:100%;border:0;background:transparent;font:inherit;font-size:15.5px;padding:3px 0">' + opts + '</select></span></div>' +
      fld('user', 'apName', 'اسم الدكتور', 'مثال: د/ أحمد محمد') +
      fld('stetho', 'apSpec', 'التخصص', 'مثال: باطنة - أسنان - أطفال') +
      fld('phone', 'apPhone', 'رقم الموبايل / واتساب', '01xxxxxxxxx', 'type="tel" inputmode="tel"') +
      fld('pin', 'apAddr', 'العنوان', 'مثال: شارع الجلاء، بجوار مستشفى دمياط العام') +
      '<div class="ap-two">' +
      '<div class="ap-field"><span class="fic">' + ic('clock') + '</span><span style="flex:1;min-width:0"><label for="apOpen">بيفتح امتى؟</label><input id="apOpen" type="time" value="09:00"></span></div>' +
      '<div class="ap-field"><span class="fic">' + ic('clock') + '</span><span style="flex:1;min-width:0"><label for="apClose">بيقفل امتى؟</label><input id="apClose" type="time" value="23:00"></span></div>' +
      '</div>' +
      fld('money', 'apPrice', 'سعر الكشف', 'مثال: 150 جنيه', 'type="number" inputmode="numeric"') +
      fld('repeat', 'apDisc', 'الخصم اللي انت تحدده', 'مثال: 20% للطلاب') +
      '<label class="ap-upload" id="apUp" for="apFile"><input id="apFile" class="ap-file" type="file" accept="image/*">' +
      ic('download') + '<span id="apUpTxt">اضغط لرفع صورة العيادة</span>' +
      '<small>JPG أو PNG — أقصى حجم 20 ميجا</small></label>' +
      '<label class="ap-cam" for="apCam"><input id="apCam" class="ap-file" type="file" accept="image/*" capture="environment"><span>' + ic('camera') + ' صوّر بالكاميرا</span></label>' +
      '<input id="apPhoto" type="hidden"><input id="apNotes" type="hidden">' +
      '<button class="ap-send" data-act="add-save">ابعت وسجّل بلاش</button>' +
      '<p class="ap-note">' + ic('lock') + ' هنراجع بياناتك ونبلغك قبل ما تظهر في التطبيق</p>'
    );
  }
  function bindAddPhoto() {
    var up = $('#apUp');
    var file = $('#apFile');
    var cam = $('#apCam');
    if (!up || !file) return;
    // الضغط على الليبل بيفتح مستكشف الملفات من المتصفح نفسه (أضمن على أندرويد من file.click)
    function onPick(input) {
      var f = input.files && input.files[0];
      if (!f) return;
      if (f.size > 20 * 1024 * 1024) {
        toast('الصورة كبيرة أوي (أكبر من 20 ميجا) — اختار صورة أصغر');
        return;
      }
      var upTxt = $('#apUpTxt');
      if (upTxt) upTxt.textContent = 'جاري تجهيز الصورة…';
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          var max = 1000;
          var w = img.width;
          var h = img.height;
          if (w > max || h > max) {
            var k = Math.min(max / w, max / h);
            w = Math.round(w * k);
            h = Math.round(h * k);
          }
          var cv = document.createElement('canvas');
          cv.width = w;
          cv.height = h;
          cv.getContext('2d').drawImage(img, 0, 0, w, h);
          var data = cv.toDataURL('image/jpeg', 0.72);
          if (!data || data.length < 500) {
            toast('مقدرناش نقرا الصورة — جرّب صورة تانية من الكاميرا أو المعرض');
            if (upTxt) upTxt.textContent = 'اضغط لرفع صورة العيادة';
            return;
          }
          window._apPhotoData = data;
          var hid = $('#apPhoto');
          if (hid) hid.value = 'صورة مرفقة';
          up.innerHTML = '<img src="' + data + '" alt="صورة العيادة"><small>اضغط لتغيير الصورة</small>';
          up.appendChild(file);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(f);
    }
    file.addEventListener('change', function () {
      onPick(file);
    });
    if (cam) {
      cam.addEventListener('change', function () {
        onPick(cam);
      });
    }
  }

  /* ---------- الراوتر ---------- */

  function setTopbar(kind, title, back) {
    var bar = $('#topbar');
    if (kind === 'home') {
      bar.className = 'topbar';
      bar.innerHTML =
        '<div class="tb-row">' +
        '<a class="tb-city" href="#/">' + ic('pin') + ' دمياط</a>' +
        '<div class="tb-actions">' +
        '<button class="tb-btn" data-act="bell" aria-label="الإشعارات">' + ic('bell') + '</button>' +
        '<a class="tb-btn" href="#/account" aria-label="حسابي">' + ic('user') + '</a>' +
        '</div></div>';
    } else {
      bar.className = 'topbar is-page';
      bar.innerHTML =
        '<div class="tb-row">' +
        '<a class="back" href="' + (back || '#/') + '" aria-label="رجوع">‹</a>' +
        '<h1 class="bar-title">' + esc(title) + '</h1>' +
        '<span style="width:40px"></span>' +
        '</div>';
    }
  }

  function bindSearch(input) {
    if (!input) return;
    input.addEventListener('input', function () {
      state.query = input.value;
      var out = $('#searchOut');
      if (out) {
        if (state.query.trim()) {
          out.innerHTML = viewSearch().replace(/^[\s\S]*?<\/div>/, '');
          var body = $('#homeBody');
          if (body) body.hidden = true;
        } else {
          out.innerHTML = '';
          var body2 = $('#homeBody');
          if (body2) body2.hidden = false;
        }
      } else if (location.hash === '#/search') {
        var q = state.query;
        $('#app').innerHTML = viewSearch();
        var box = $('#q2');
        if (box) {
          box.value = q;
          box.focus();
          box.setSelectionRange(q.length, q.length);
          bindSearch(box);
        }
      }
    });
    var mic = $('#mic') || $('#mic2');
    if (mic && micSupported()) mic.addEventListener('click', startVoice);
  }

  function route() {
    var hash = location.hash || '#/';
    var app = $('#app');
    var view = 'home';
    var sec = '';
    var tb = ['page', 'مين فاتح؟', '#/'];

    if (hash.indexOf('#/place/') === 0) {
      var pid = hash.slice('#/place/'.length);
      var pp = findPlace(pid);
      app.innerHTML = viewPlace(pid);
      sec = pp ? pp.type : '';
      tb = ['page', 'التفاصيل', pp ? (pp.type === 'pharmacy' ? '#/pharmacies' : pp.type === 'lab' ? '#/labs' : pp.type === 'radiology' ? '#/radiology' : '#/clinics') : '#/'];
      view = '';
    } else if (hash === '#/clinics') {
      app.innerHTML = viewList('clinic');
      sec = 'clinic';
      tb = ['page', 'العيادات في دمياط', '#/'];
      view = '';
    } else if (hash === '#/pharmacies') {
      app.innerHTML = viewList('pharmacy');
      sec = 'pharmacy';
      tb = ['page', 'الصيدليات في دمياط', '#/'];
      view = '';
    } else if (hash === '#/labs') {
      app.innerHTML = viewList('lab');
      sec = 'lab';
      tb = ['page', 'المعامل في دمياط', '#/'];
      view = '';
    } else if (hash === '#/radiology') {
      app.innerHTML = viewList('radiology');
      sec = 'radiology';
      tb = ['page', 'مراكز الأشعة', '#/'];
      view = '';
    } else if (hash.indexOf('#/spec/') === 0) {
      app.innerHTML = viewSpec(hash.slice('#/spec/'.length));
      sec = 'clinic';
      tb = ['page', 'تخصص', '#/clinics'];
      view = '';
    } else if (hash === '#/open') {
      app.innerHTML = viewOpen();
      tb = ['page', 'فاتحين دلوقتي', '#/'];
      view = '';
    } else if (hash === '#/emergency') {
      app.innerHTML = viewEmergency();
      tb = ['page', 'طوارئ', '#/'];
      view = 'emergency';
    } else if (hash === '#/bookings') {
      app.innerHTML = viewBookings();
      tb = ['page', 'حجوزاتي', '#/'];
      view = 'bookings';
    } else if (hash === '#/add') {
      app.innerHTML = viewAddPlace();
      tb = ['page', 'أضف مكانك', '#/account'];
      view = '';
      bindAddPhoto();
    } else if (hash === '#/review') {
      app.innerHTML = viewReview();
      tb = ['page', 'مراجعة الطلبات', '#/account'];
      view = '';
      bindReview();
      loadReview();
    } else if (hash === '#/account') {
      app.innerHTML = viewAccount();
      tb = ['page', 'حسابي', '#/'];
      view = 'account';
      bindAccountReview();
    } else if (hash === '#/search') {
      app.innerHTML = viewSearch();
      tb = ['page', 'بحث', '#/'];
      view = 'search';
      var box = $('#q2');
      if (box) {
        box.value = state.query;
        bindSearch(box);
        setTimeout(function () {
          box.focus();
        }, 50);
      }
    } else {
      app.innerHTML = viewHome();
      tb = ['home'];
      view = 'home';
      bindSearch($('#q'));
    }

    setTopbar(tb[0], tb[1], tb[2]);
    document.body.dataset.sec = sec || '';
    document.querySelectorAll('.tab').forEach(function (t) {
      t.classList.toggle('active', view !== '' && t.getAttribute('data-view') === view);
    });
    window.scrollTo(0, 0);
  }

  /* ---------- الصوت ---------- */

  function micSupported() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }
  function startVoice() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var rec = new SR();
    rec.lang = 'ar-EG';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    var mic = $('#mic') || $('#mic2');
    if (mic) mic.classList.add('rec');
    rec.onresult = function (e) {
      var text = e.results[0][0].transcript;
      var input = $('#q') || $('#q2');
      if (input) {
        input.value = text;
        input.dispatchEvent(new Event('input'));
      }
    };
    rec.onerror = function () {
      toast('مقدرتش أسمعك، جرّب تاني');
    };
    rec.onend = function () {
      if (mic) mic.classList.remove('rec');
    };
    rec.start();
  }

  /* ---------- الأحداث ---------- */

  async function onClick(e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    var id = el.getAttribute('data-id');
    var p = id ? findPlace(id) : null;

    if (act === 'close-modal') {
      closeModal();
      return;
    }
    if (act === 'bell') {
      openBell();
      return;
    }
    if (act === 'add-place') {
      location.hash = '#/add';
      return;
    }
    if (act === 'day-toggle') {
      var dayKey = el.getAttribute('data-day');
      if (!apDays) apDays = {};
      apDays[dayKey] = !apDays[dayKey];
      el.classList.toggle('on', !!apDays[dayKey]);
      return;
    }
    if (act === 'retry') {
      state.loaded = false;
      state.source = '';
      state.places = [];
      toast('بنحاول تاني…');
      loadData();
      return;
    }
    if (act === 'add-save') {
      var name = ($('#apName') || {}).value || '';
      if (!name.trim()) {
        toast('اكتب اسم المكان الأول');
        return;
      }
      function val(id) {
        return (($('#' + id) || {}).value || '').trim();
      }
      var rec = {
        name: name,
        type: ($('#apType') || {}).value,
        spec: val('apSpec'),
        addr: val('apAddr'),
        phone: val('apPhone'),
        open: val('apOpen'),
        close: val('apClose'),
        price: val('apPrice'),
        disc: val('apDisc'),
        photo: val('apPhoto'),
        notes: val('apNotes'),
        at: new Date().toISOString()
      };
      var lines = [
        'طلب إضافة مكان — مين فاتح؟',
        'النوع: ' + (TYPES[rec.type] ? TYPES[rec.type].label : rec.type),
        'الاسم: ' + rec.name,
        rec.spec ? 'التخصص: ' + rec.spec : '',
        rec.addr ? 'العنوان: ' + rec.addr : '',
        rec.phone ? 'الموبايل: ' + rec.phone : '',
        rec.open ? 'يفتح: ' + rec.open : '',
        rec.close ? 'يقفل: ' + rec.close : '',
        rec.price ? 'السعر: ' + rec.price : '',
        rec.disc ? 'الخصم: ' + rec.disc : '',
        rec.photo ? 'الصورة: ' + rec.photo : '',
        rec.notes ? 'ملاحظات: ' + rec.notes : '',
        apDaysText() ? 'أيام العمل: ' + apDaysText() : ''
      ].filter(Boolean);
      var payload = {
        _subject: 'طلب إضافة مكان — مين فاتح؟',
        _template: 'table',
        'النوع': TYPES[rec.type] ? TYPES[rec.type].label : rec.type,
        'الاسم': rec.name,
        'التخصص': rec.spec,
        'العنوان': rec.addr,
        'الموبايل': rec.phone,
        'يفتح': rec.open,
        'يقفل': rec.close,
        'السعر': rec.price,
        'الخصم': rec.disc,
        'الصورة': rec.photo,
        'ملاحظات': rec.notes,
        'أيام العمل': apDaysText()
      };
      var wa = 'https://wa.me/201069266865?text=' + encodeURIComponent(lines.join('\n'));
      var stamp = '';
      try {
        stamp = new Date().toLocaleString('sv-SE', { timeZone: 'Africa/Cairo' }).slice(0, 16);
      } catch (e) { stamp = ''; }
      var body = {
        access_key: '23e49f2e-da15-415f-aedb-3ebad14fe65f',
        subject: 'طلب إضافة مكان — مين فاتح؟',
        from_name: 'مين فاتح؟',
        'النوع': TYPES[rec.type] ? TYPES[rec.type].label : rec.type,
        'الاسم': rec.name,
        'التخصص': rec.spec,
        'العنوان': rec.addr,
        'الموبايل': rec.phone,
        'يفتح': rec.open,
        'يقفل': rec.close,
        'السعر': rec.price,
        'الخصم': rec.disc,
        'الصورة': rec.photo,
        'ملاحظات': rec.notes,
        'أيام العمل': apDaysText(),
        'وقت الإرسال': stamp
      };
      var confirmed = false;
      try {
        var ar = await fetch(APPS_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            photoData: window._apPhotoData || '',
            name: rec.name,
            type: TYPES[rec.type] ? TYPES[rec.type].label : rec.type,
            spec: rec.spec,
            addr: rec.addr,
            phone: rec.phone,
            opens: rec.open,
            closes: rec.close,
            price: rec.price,
            discount: rec.disc,
            photo: rec.photo,
            notes: rec.notes,
            days: apDaysText(),
            submitted_at: stamp
          })
        });
        var aj = await ar.json();
        confirmed = !!(aj && aj.ok);
      } catch (e) { confirmed = false; }
      var sent = false;
      try {
        var resp = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(body)
        });
        var data = await resp.json();
        sent = !!(data && data.success);
      } catch (e) {
        sent = false;
      }
      openModal(
        (confirmed
          ? '<h3 class="sheet-h">تم الإرسال</h3>' +
            '<p class="sheet-p">وصلنا طلبك وهنراجعه قبل ما ينشر في التطبيق. لو محتاج تعدّل حاجة كلمنا على 01069266865.</p>'
          : sent
          ? '<h3 class="sheet-h">تم الإرسال</h3>' +
            '<p class="sheet-p">تم الإرسال — لو ماوصلناش هنبلغك.</p>'
          : '<h3 class="sheet-h">مقدرناش نبعت</h3>' +
            '<p class="sheet-p">يمكن النت فصل. جرّب تاني، أو ابعتلنا نفس البيانات على واتساب.</p>') +
        (confirmed || sent
          ? '<button class="btn btn-primary" data-act="close-modal">تمام</button>'
          : '<a class="btn btn-primary" href="' + wa + '" target="_blank" rel="noopener">إرسال على واتساب</a>' +
            '<button class="btn btn-outline gray" data-act="close-modal" style="margin-top:8px">إغلاق</button>')
      );
      toast('تم الحفظ على جهازك، شكرًا');
      if (location.hash === '#/account') route();
      return;
    }
    if (act === 'install') {
      if (installEvent) {
        installEvent.prompt();
        installEvent.userChoice.then(function () {
          installEvent = null;
        });
      } else {
        toast('من قائمة المتصفح اختار «إضافة إلى الشاشة الرئيسية»');
      }
      return;
    }
    if (act === 'book' && p) {
      openBook(p);
      return;
    }
    if (act === 'rate' && p) {
      openRate(p);
      return;
    }
    if (act === 'report' && p) {
      openReport(p);
      return;
    }
    if (act === 'toggle-open') {
      state.onlyOpen = !state.onlyOpen;
      route();
      return;
    }
    if (act === 'filter-all') {
      state.specFilter = '';
      state.onlyOpen = false;
      route();
      return;
    }
    if (act === 'filter-spec') {
      var sk = el.getAttribute('data-spec');
      state.specFilter = state.specFilter === sk ? '' : sk;
      route();
      return;
    }
    if (act === 'toggle-delivery') {
      state.delivery = !state.delivery;
      route();
      return;
    }
    if (act === 'rate-set') {
      var n = +el.getAttribute('data-n');
      openRate.current = n;
      document.querySelectorAll('#stars .star').forEach(function (s, i) {
        s.classList.toggle('on', i < n);
      });
      var hint = $('#rateHint');
      if (hint) hint.textContent = 'تقييمك: ' + '★'.repeat(n);
      var save = document.querySelector('[data-act="rate-save"]');
      if (save) save.disabled = false;
      return;
    }
    if (act === 'rate-save' && p) {
      var all = store('mf-ratings') || {};
      all[p.id] = openRate.current || 5;
      store('mf-ratings', all);
      closeModal();
      toast('شكرًا! تقييمك اتسجل');
      route();
      return;
    }
    if (act === 'report-pick') {
      el.classList.toggle('on');
      return;
    }
    if (act === 'report-save' && p) {
      var picked = Array.prototype.map.call(document.querySelectorAll('#reasons .chip.on'), function (c) {
        return c.getAttribute('data-r');
      });
      var text = ($('#reportText') || {}).value || '';
      var reports = store('mf-reports') || [];
      reports.push({ id: p.id, reasons: picked, text: text, at: new Date().toISOString() });
      store('mf-reports', reports);
      closeModal();
      toast('تم تسجيل البلاغ، شكرًا');
      return;
    }
  }

  /* ---------- التحميل ---------- */

  function applyData(json) {
    state.specs = json.specialties || [];
    state.center = json.center || { lat: 31.4185, lng: 31.8135, label: 'وسط دمياط' };
    state.updated = json.updated || '';
    state.version = json.version || '';
    state.loaded = true;
  }

  function loadData() {
    var cachedSheet = store('mf-sheet');
    if (cachedSheet && cachedSheet.places && cachedSheet.places.length) {
      state.places = cachedSheet.places;
      state.source = 'cache';
      state.updated = cachedSheet.ts ? arDate(cachedSheet.ts) : '';
      state.loaded = true;
      route();
    }
    fetch('data.json', { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.json();
      })
      .then(function (json) {
        applyData(json);
        if (!state.places.length) route();
        return trySheet();
      })
      .catch(function () {
        if (!state.places.length) {
          state.loaded = true;
          route();
        }
        return trySheet();
      });
  }

  /* بيانات الشيت لو متاحة، وإلا آخر نسخة محفوظة، وإلا data.json */
  function trySheet() {
    if (!window.SheetData || !window.SheetData.load) {
      askLocation();
      return Promise.resolve();
    }
    return window.SheetData
      .load()
      .then(function (res) {
        if (!res || !res.places) return;
        if (res.places.length) {
          state.places = res.places;
          state.source = 'sheet';
          state.updated = arDate(Date.now());
          state.loaded = true;
          store('mf-sheet', { places: res.places, ts: Date.now() });
          route();
        }
      })
      .catch(function () {})
      .then(function () {
        if (!state.places.length) {
          var cached = store('mf-sheet');
          if (cached && cached.places && cached.places.length) {
            state.places = cached.places;
            state.source = 'cache';
            state.updated = cached.ts ? arDate(cached.ts) : '';
          } else {
            state.source = 'empty';
          }
          state.loaded = true;
          route();
        }
        askLocation();
      });
  }

  function askLocation() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        state.loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        state.locNote = 'من مكانك الحالي';
        if (location.hash === '#/emergency') route();
      },
      function () {
        state.locNote = 'من وسط دمياط';
      },
      { timeout: 8000, maximumAge: 300000 }
    );
  }

  function setupInstall() {
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      installEvent = e;
    });
    window.addEventListener('appinstalled', function () {
      installEvent = null;
    });
  }

  function boot() {
    document.querySelectorAll('[data-icon]').forEach(function (el) {
      el.innerHTML = ic(el.getAttribute('data-icon'));
    });
    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', function () {
      state.query = '';
      state.onlyOpen = false;
      route();
    });
    window.addEventListener('offline', function () {
      toast('مفيش نت — التطبيق شغال من غير إنترنت');
    });
    setupInstall();
    route();
    loadData();
    if ('serviceWorker' in navigator) {
      var hadController = !!navigator.serviceWorker.controller;
      window.addEventListener('load', function () {
        navigator.serviceWorker
          .register('sw.js', { updateViaCache: 'none' })
          .then(function (reg) {
            reg.update().catch(function () {});
          })
          .catch(function () {});
      });
      var reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (!hadController || reloaded) return;
        reloaded = true;
        location.reload();
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
