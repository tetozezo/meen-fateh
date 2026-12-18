/* مين فاتح؟ — قراءة البيانات من Google Sheet */
(function (root) {
  'use strict';

  /* البيانات بتيجي من السيرفر (أماكن موافق عليها بس)، والشيت نفسه مش عام */
  var API = 'https://script.google.com/macros/s/AKfycbwoSgbppIZly4SnwQXQpNul5F6RGrafklyW4QUR6Ny07Bh2ZpwdHfyonF8esY9_hyVSOA/exec';
  var SHEET = { id: '1Yi4d0UMTq3NlVDOAAKCjI93IEp4XjRks9xxYsfnZiU0' };

  var DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  var DAY_MATCH = [
    ['sat', ['السبت', 'سبت']],
    ['sun', ['الاحد', 'احد']],
    ['mon', ['الاتنين', 'الاثنين', 'اتنين', 'اثنين']],
    ['tue', ['التلات', 'الثلاثاء', 'تلات', 'ثلاثاء']],
    ['wed', ['الاربع', 'الاربعاء', 'اربع']],
    ['thu', ['الخميس', 'خميس']],
    ['fri', ['الجمعة', 'جمعه', 'جمعة']]
  ];

  function norm(s) {
    return String(s == null ? '' : s)
      .replace(/[\u064B-\u0652]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function arDigits(s) {
    var map = {
      '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
      '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
      '٫': '.', '،': ','
    };
    return String(s == null ? '' : s).replace(/[٠-٩٫،]/g, function (c) {
      return map[c] || c;
    });
  }

  /* "٤ م" / "16:00" / "4:30 مساءً" → دقايق من نص الليل */
  function parseClock(v) {
    var s = arDigits(v).trim();
    if (!s) return null;
    var m = s.match(/(\d{1,2})\s*[:.]\s*(\d{2})/);
    var h, mi;
    if (m) {
      h = parseInt(m[1], 10);
      mi = parseInt(m[2], 10);
    } else {
      var m2 = s.match(/(\d{1,2})/);
      if (!m2) return null;
      h = parseInt(m2[1], 10);
      mi = 0;
    }
    if (isNaN(h) || h > 24 || mi > 59) return null;
    var pm = /مساء|(^|[^ا-ي])م([^ا-ي]|$)/.test(s) || /pm/i.test(s);
    var am = /صباح|(^|[^ا-ي])ص([^ا-ي]|$)/.test(s) || /am/i.test(s);
    if (pm && h < 12) h += 12;
    if (am && h === 12) h = 0;
    if (h === 24 && mi === 0) return 1440;
    return h * 60 + mi;
  }

  function clockText(mins) {
    if (mins == null) return '';
    if (mins >= 1440) return '24:00';
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    return ('0' + h).slice(-2) + ':' + ('0' + m).slice(-2);
  }

  function parseDays(v) {
    var s = norm(v);
    if (!s || /كل يوم|يوميا|كل الايام|طوال الاسبوع|اسبوع/.test(s)) return DAY_KEYS.slice();
    var found = [];
    DAY_MATCH.forEach(function (pair) {
      for (var i = 0; i < pair[1].length; i++) {
        if (s.indexOf(norm(pair[1][i])) > -1) {
          if (found.indexOf(pair[0]) === -1) found.push(pair[0]);
          break;
        }
      }
    });
    if (!found.length) return DAY_KEYS.slice();
    return found;
  }

  function normPhone(v) {
    var s = arDigits(v).replace(/[^\d+]/g, '');
    if (!s) return '';
    if (s.indexOf('+20') === 0) s = '0' + s.slice(3);
    else if (s.indexOf('0020') === 0) s = '0' + s.slice(4);
    if (s.length === 10 && s.charAt(0) === '1') s = '0' + s;
    return s;
  }
  function normWa(v, fallback) {
    var s = normPhone(v) || normPhone(fallback);
    if (!s) return '';
    s = s.replace(/^\+/, '');
    if (s.indexOf('00') === 0) s = s.slice(2);
    if (s.indexOf('0') === 0) s = '20' + s.slice(1);
    return s;
  }

  function num(v) {
    var s = arDigits(v).replace(/[^\d.]/g, '');
    if (!s) return null;
    var n = parseFloat(s);
    return isNaN(n) ? null : n;
  }

  /* "١٠٪"/"10%" → نسبة · "30 ج"/"٣٠ جنيه" → مبلغ بالجنيه · "مفيش خصم" → null */
  function parseDiscount(v) {
    var s = norm(v);
    if (!s) return null;
    if (/مفيش|لا يوجد|ممنوع|بدون|غير/.test(s)) return null;
    var n = num(v);
    if (n == null || n <= 0) return null;
    var unit = 'pct';
    if (/[%٪]/.test(s)) unit = 'pct';
    else if (/جنيه|\begp\b|\ble\b/.test(s) || /(^|[\s\d])ج([\s]|$)/.test(s)) unit = 'egp';
    else if (n > 100) unit = 'egp';
    if (unit === 'pct' && n > 100) return null;
    return { value: n, unit: unit };
  }

  function yesNo(v) {
    var s = norm(v);
    if (!s) return false;
    if (/^(لا|لأ|مش|بدون|غير)/.test(s)) return false;
    return /^(ايوه|نعم|اه|true|1|yes|متاح|فيه|فيها|فى)/.test(s) || /توصيل/.test(s);
  }

  /* "قافل" في عمود فاتح؟ = إيقاف يدوي مؤقت */
  /* زيارة البيت: أيوه/لأ، وفاضي = مش معروف (null) */
  function triYesNo(v) {
    var s = norm(v);
    if (!s) return null;
    if (/^(لا|لأ|مش|بدون|غير|لء)/.test(s)) return false;
    if (/^(ايوه|نعم|اه|true|1|yes|متاح|فيه|فيها|فى)/.test(s)) return true;
    if (/بيزور|زيارة/.test(s)) return true;
    return null;
  }

  function manualClosed(v) {
    var s = norm(v);
    if (!s) return false;
    return /^(قافل|مقفول|مقفل|closed|لا)/.test(s);
  }

  function parseCSV(text) {
    var rows = [];
    var row = [];
    var field = '';
    var inQ = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (inQ) {
        if (c === '"') {
          if (text[i + 1] === '"') {
            field += '"';
            i++;
          } else inQ = false;
        } else field += c;
      } else if (c === '"') {
        inQ = true;
      } else if (c === ',') {
        row.push(field);
        field = '';
      } else if (c === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else if (c !== '\r') {
        field += c;
      }
    }
    if (field !== '' || row.length) {
      row.push(field);
      rows.push(row);
    }
    return rows;
  }

  function toObjects(rows) {
    if (!rows.length) return [];
    var head = rows[0].map(function (h) {
      return norm(h);
    });
    return rows.slice(1).map(function (r) {
      var o = {};
      head.forEach(function (h, i) {
        o[h] = r[i] == null ? '' : String(r[i]).trim();
      });
      return o;
    });
  }

  function pick(o, names) {
    for (var i = 0; i < names.length; i++) {
      var k = norm(names[i]);
      if (o[k] != null && o[k] !== '') return o[k];
    }
    return '';
  }

  var SKIP = /صف تجريبي|امسحه|تجريب|^ملاحظه|^ملاحظة|^note|^تعليق/;

  var DAY_OVERRIDE = [
    ['الجمعة', 'fri'], ['السبت', 'sat'], ['الأحد', 'sun'], ['الاتنين', 'mon'],
    ['التلات', 'tue'], ['الأربع', 'wed'], ['الخميس', 'thu']
  ];

  /* عمود باسم اليوم (مثال «الجمعة» = 6:30 م - 12:00 ص) يغيّر مواعيد اليوم ده بس */
  function dayOverride(o, hours) {
    DAY_OVERRIDE.forEach(function (pair) {
      var v = pick(o, [pair[0]]);
      if (!v) return;
      var n = norm(v);
      if (/^(قافل|مقفول|مقفل|اجازه|لا|closed)/.test(n)) {
        hours[pair[1]] = [];
        return;
      }
      var parts = String(v).split(/\s*[-–—]\s*|\s+الي\s+|\s+الى\s+/);
      var a = parseClock(parts[0] || '');
      var b = parseClock(parts[1] || '');
      if (a != null && b != null) hours[pair[1]] = [[clockText(a), clockText(b)]];
    });
    return hours;
  }

  function hoursCell(o) {
    return {
      from: parseClock(pick(o, ['يفتح', 'بتفتح', 'بيفتح', 'من الساعة', 'من الساعه', 'من'])),
      to: parseClock(pick(o, ['يقفل', 'بتقفل', 'بيقفل', 'الى الساعة', 'الي الساعة', 'الى', 'الي']))
    };
  }

  /* «٢٤ ساعة» مكتوبة كملاحظة في الدليل — إعلان مش تأكيد من المكان */
  function hoursClaim24(o) {
    var h = hoursCell(o);
    if (h.from !== 0 || !(h.to === 0 || h.to === 1440)) return false;
    var notes = norm(pick(o, ['ملاحظات', 'ملاحظة', 'notes']));
    return /24|٢٤/.test(notes);
  }

  /* الأيام المكتوبة صراحة في عمود أيام العمل (null = كل الأسبوع) */
  function declaredDays(o) {
    var raw = pick(o, ['ايام العمل', 'الايام', 'ايام']);
    if (!norm(raw)) return null;
    var days = parseDays(raw);
    return days && days.length ? days : null;
  }

  function hoursUnknown(o) {
    var s = norm(pick(o, ['يفتح', 'بتفتح', 'بيفتح'])) + ' ' + norm(pick(o, ['يقفل', 'بتقفل', 'بيقفل']));
    if (/غير معلن|مش معلن|مش معروف|غير متاح/.test(s)) return true;
    var h = hoursCell(o);
    if (h.from === 0 && (h.to === 0 || h.to === 1440) && !hoursClaim24(o)) return true;
    return false;
  }

  function hoursFrom(o) {
    var from = parseClock(pick(o, ['يفتح', 'بتفتح', 'بيفتح', 'من الساعة', 'من الساعه', 'من']));
    var to = parseClock(pick(o, ['يقفل', 'بتقفل', 'بيقفل', 'الى الساعة', 'الي الساعة', 'الى', 'الي']));
    var days = parseDays(pick(o, ['ايام العمل', 'الايام', 'ايام']));
    var hours = {};
    DAY_KEYS.forEach(function (d) {
      hours[d] = [];
    });
    if (from != null && to != null) {
      days.forEach(function (d) {
        hours[d] = [[clockText(from), clockText(to)]];
      });
    }
    return dayOverride(o, hours);
  }

  /* لينك درايف العادي → لينك صورة يتعرض مباشرة */
  function imgUrl(v) {
    var s = String(v == null ? '' : v).trim();
    if (!s) return '';
    var pats = [
      /drive\.google\.com\/file\/d\/([A-Za-z0-9_-]{10,})/,
      /drive\.google\.com\/open\?id=([A-Za-z0-9_-]{10,})/,
      /drive\.google\.com\/uc\?[^\s]*id=([A-Za-z0-9_-]{10,})/,
      /docs\.google\.com\/uc\?[^\s]*id=([A-Za-z0-9_-]{10,})/,
      /[?&]id=([A-Za-z0-9_-]{20,})/
    ];
    for (var i = 0; i < pats.length; i++) {
      var m = s.match(pats[i]);
      if (m) return 'https://lh3.googleusercontent.com/d/' + m[1];
    }
    return s;
  }

  function discountFields(o, price) {
    var d = parseDiscount(pick(o, ['الخصم', 'الخمس', 'نسبة الخصم']));
    var after = num(pick(o, ['بعد الخصم', 'بعد الخمس', 'السعر بعد الخصم']));
    if (d && !after && price) {
      after = d.unit === 'egp' ? Math.max(0, price - d.value) : Math.round(price * (1 - d.value / 100));
    }
    return {
      discount: d ? d.value : null,
      discountUnit: d ? d.unit : null,
      priceAfter: d && after ? after : null
    };
  }

  function mapClinic(o, idx) {
    var name = pick(o, ['الاسم', 'اسم الدكتور', 'الدكتور']);
    if (!name || SKIP.test(norm(name))) return null;
    var spec = pick(o, ['التخصص', 'تخصص']);
    var price = num(pick(o, ['سعر الكشف', 'الكشف'])) || 0;
    var d = discountFields(o, price);
    var phone = normPhone(pick(o, ['رقم الحجز', 'موبايل', 'تليفون', 'رقم']));
    return {
      id: 'sheet-clinic-' + idx,
      type: 'clinic',
      name: name,
      specialty: spec,
      spec: specKey(spec),
      emergency: /طوارئ/.test(norm(spec)),
      area: pick(o, ['المنطقة', 'منطقة']) || '',
      center: pick(o, ['المركز', 'مركز', 'المنطقة', 'منطقة']) || 'دمياط',
      address: pick(o, ['العنوان']) || '',
      phone: phone,
      whatsapp: normWa(pick(o, ['واتساب', 'رقم واتساب']), phone),
      price: price,
      priceLabel: 'الكشف',
      discount: d.discount,
      discountUnit: d.discountUnit,
      priceAfter: d.priceAfter,
      status: norm(pick(o, ['الحالة', 'حالة', 'status'])),
      manualClosed: manualClosed(pick(o, ['فاتح؟', 'فاتح', 'فاتحة؟'])),
      revisitFree: yesNo(pick(o, ['الاعادة مجانا', 'الاعاده مجانا', 'الاعادة'])),
      homeVisit: triYesNo(pick(o, ['بيزور البيت', 'زيارة البيت'])),
      photo: imgUrl(pick(o, ['صورة (لينك)', 'صورة', 'لينك الصورة', 'الصورة'])),
      icon: 'stetho',
      mapLink: pick(o, ['لينك الخريطة', 'الخريطة']),
      lat: null,
      lng: null,
      hoursUnknown: hoursUnknown(o),
      daysDeclared: declaredDays(o),
      hours24: hoursClaim24(o),
      hours: hoursFrom(o)
    };
  }

  function mapPharmacy(o, idx) {
    var name = pick(o, ['الاسم', 'اسم الصيدلية']);
    if (!name || SKIP.test(norm(name))) return null;
    var phone = normPhone(pick(o, ['رقم واتساب', 'واتساب', 'موبايل', 'تليفون', 'رقم']));
    var d = discountFields(o, null);
    return {
      id: 'sheet-pharm-' + idx,
      type: 'pharmacy',
      name: name,
      area: pick(o, ['المنطقة', 'منطقة']) || '',
      center: pick(o, ['المركز', 'مركز', 'المنطقة', 'منطقة']) || 'دمياط',
      address: pick(o, ['العنوان']) || '',
      phone: phone,
      whatsapp: normWa(pick(o, ['رقم واتساب', 'واتساب']), phone),
      delivery24: yesNo(pick(o, ['فيها توصيل', 'توصيل ٢٤ ساعة', 'توصيل'])),
      deliveryKnown: !!norm(pick(o, ['فيها توصيل', 'توصيل ٢٤ ساعة', 'توصيل'])),
      discount: d.discount,
      discountUnit: d.discountUnit,
      priceAfter: null,
      status: norm(pick(o, ['الحالة', 'حالة', 'status'])),
      manualClosed: manualClosed(pick(o, ['فاتحة؟', 'فاتح؟', 'فاتحة', 'فاتح'])),
      photo: imgUrl(pick(o, ['صورة (لينك)', 'صورة', 'لينك الصورة', 'الصورة'])),
      icon: 'pill',
      lat: null,
      lng: null,
      hoursUnknown: hoursUnknown(o),
      daysDeclared: declaredDays(o),
      hours24: hoursClaim24(o),
      hours: hoursFrom(o)
    };
  }

  function mapLab(o, idx) {
    var name = pick(o, ['الاسم', 'اسم المعمل']);
    if (!name || SKIP.test(norm(name))) return null;
    var kind = pick(o, ['النوع (تحاليل/أشعة)', 'النوع', 'نوع']);
    var price = num(pick(o, ['سعر التحليل', 'سعر التحاليل', 'الاسعار'])) || 0;
    var d = discountFields(o, price);
    var phone = normPhone(pick(o, ['رقم', 'موبايل', 'تليفون', 'رقم الحجز']));
    return {
      id: 'sheet-lab-' + idx,
      type: 'lab',
      name: name,
      kinds: /و/.test(kind) ? ['تحاليل', 'أشعة'] : [/اشعة/.test(norm(kind)) ? 'أشعة' : 'تحاليل'],
      area: pick(o, ['المنطقة', 'منطقة']) || '',
      center: pick(o, ['المركز', 'مركز', 'المنطقة', 'منطقة']) || 'دمياط',
      address: pick(o, ['العنوان']) || '',
      phone: phone,
      whatsapp: normWa(pick(o, ['واتساب', 'رقم واتساب']), phone),
      price: price,
      priceLabel: 'التحليل',
      discount: d.discount,
      discountUnit: d.discountUnit,
      priceAfter: d.priceAfter,
      status: norm(pick(o, ['الحالة', 'حالة', 'status'])),
      manualClosed: manualClosed(pick(o, ['فاتح؟', 'فاتح', 'فاتحة؟'])),
      resultTime: pick(o, ['مدة النتيجة', 'النتيجة']) || '',
      tests: [],
      photo: imgUrl(pick(o, ['صورة (لينك)', 'صورة', 'لينك الصورة', 'الصورة'])),
      icon: 'flask',
      lat: null,
      lng: null,
      hoursUnknown: hoursUnknown(o),
      daysDeclared: declaredDays(o),
      hours24: hoursClaim24(o),
      hours: hoursFrom(o)
    };
  }

  function specKey(label) {
    var s = norm(label);
    if (/اطفال/.test(s)) return 'kids';
    if (/باطن/.test(s)) return 'internal';
    if (/عظام/.test(s)) return 'ortho';
    if (/اسنان/.test(s)) return 'dental';
    if (/نسا|توليد/.test(s)) return 'obgyn';
    if (/جلد/.test(s)) return 'derma';
    if (/قلب/.test(s)) return 'heart';
    if (/عيون|رمد/.test(s)) return 'eyes';
    return '';
  }

  function csvUrl(type) {
    return API + '?api=csv&type=' + encodeURIComponent(type) + '&_=' + Date.now();
  }

  function fetchTab(type) {
    return fetch(csvUrl(type), { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.text();
      })
      .then(function (txt) {
        return toObjects(parseCSV(txt));
      });
  }

  function load() {
    return Promise.all([
      fetchTab('clinic').catch(function () {
        return null;
      }),
      fetchTab('pharmacy').catch(function () {
        return null;
      }),
      fetchTab('lab').catch(function () {
        return null;
      })
    ]).then(function (res) {
      var clinics = res[0];
      var pharms = res[1];
      var labs = res[2];
      if (!clinics && !pharms && !labs) return null;
      var places = [];
      (clinics || []).forEach(function (o, i) {
        var p = mapClinic(o, i + 1);
        if (p) places.push(p);
      });
      (pharms || []).forEach(function (o, i) {
        var p = mapPharmacy(o, i + 1);
        if (p) places.push(p);
      });
      (labs || []).forEach(function (o, i) {
        var p = mapLab(o, i + 1);
        if (p) places.push(p);
      });
      places = places.filter(function (p) {
        var st = p.status || '';
        if (!st) return true;
        return st.indexOf('موافق') >= 0 || st.indexOf('approved') >= 0;
      });
      return { places: places };
    });
  }

  root.SheetData = {
    load: load,
    SHEET: SHEET,
    _parse: {
      parseCSV: parseCSV,
      parseDays: parseDays,
      parseClock: parseClock,
      parseDiscount: parseDiscount,
      imgUrl: imgUrl,
      mapClinic: mapClinic,
      mapLab: mapLab,
      mapPharmacy: mapPharmacy
    }
  };
})(typeof window !== 'undefined' ? window : this);
