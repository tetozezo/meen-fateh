/* مين فاتح؟ — قراءة البيانات من Google Sheet */
(function (root) {
  'use strict';

  var SHEET = {
    id: '1Yi4d0UMTq3NlVDOAAKCjI93IEp4XjRks9xxYsfnZiU0',
    gids: { clinic: '749817920', pharmacy: '1951428046', lab: '1624838660' }
  };

  var DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  var DAY_MATCH = [
    ['sat', ['السبت', 'سبت']],
    ['sun', ['الاحد', 'احد', 'الأحد']],
    ['mon', ['الاتنين', 'الاثنين', 'اتنين', 'اثنين']],
    ['tue', ['التلات', 'الثلاثاء', 'تلات', 'ثلاثاء']],
    ['wed', ['الاربع', 'الأربعاء', 'اربع', 'أربع']],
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
    var map = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9', '٫': '.', '،': ',' };
    return String(s == null ? '' : s).replace(/[٠-٩٫،]/g, function (c) {
      return map[c] || c;
    });
  }

  /* "٤ م" / "16:00" / "4:30 مساءً" → دقايق من نص الليل (0..1440) */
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
    var pm = /(^|[^ا-ي])(م|مساء|مساءا|pm)/i.test(s) || /مساء/.test(s);
    var am = /(^|[^ا-ي])(ص|صباح|صباحا|am)/i.test(s) || /صباح/.test(s);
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

  /* "كل يوم" / "السبت، الاتنين" / "السبت - الخميس" → مفاتيح الأيام */
  function parseDays(v) {
    var s = norm(v);
    if (!s || /كل يوم|يوميا|كل الايام|طوال الاسبوع|7 ايام|اسبوع/.test(s)) return DAY_KEYS.slice();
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
    /* مدى: "السبت - الخميس" */
    if (/[-–—]|الي|لـ/.test(s) && found.length === 2) {
      var a = DAY_KEYS.indexOf(found[0]);
      var b = DAY_KEYS.indexOf(found[1]);
      if (a > -1 && b > -1) {
        var out = [];
        for (var k = a; ; k = (k + 1) % 7) {
          out.push(DAY_KEYS[k]);
          if (k === b) break;
          if (out.length > 7) break;
        }
        return out;
      }
    }
    return found;
  }

  function yesNo(v) {
    var s = norm(v);
    if (!s) return false;
    return /^(ايوه|نعم|اه|true|1|yes|متاح|فيه)/.test(s);
  }

  /* 01012345678 اللي جوجل بياكل الصفر بتاعه */
  function normPhone(v) {
    var s = arDigits(v).replace(/[^\d+]/g, '');
    if (!s) return '';
    if (s.indexOf('+20') === 0) s = '0' + s.slice(3);
    else if (s.indexOf('0020') === 0) s = '0' + s.slice(4);
    if (s.length === 10 && s.charAt(0) === '1') s = '0' + s;
    return s;
  }
  function normWa(v, fallback) {
    var s = normPhone(v);
    if (!s) return normPhone(fallback);
    if (s.indexOf('0') === 0) s = '20' + s.slice(1);
    return s;
  }

  function num(v) {
    var s = arDigits(v).replace(/[^\d.]/g, '');
    if (!s) return null;
    var n = parseFloat(s);
    return isNaN(n) ? null : n;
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

  var SKIP = /صف تجريبي|امسحه|امسحه|مسح/;

  function mapClinic(o, idx) {
    var name = pick(o, ['الاسم', 'اسم الدكتور', 'الدكتور']);
    if (!name || SKIP.test(norm(name))) return null;
    var spec = pick(o, ['التخصص', 'تخصص']);
    var days = parseDays(pick(o, ['ايام العمل', 'الايام', 'ايام']));
    var from = parseClock(pick(o, ['من الساعة', 'من', 'من الساعه']));
    var to = parseClock(pick(o, ['الى الساعة', 'الي الساعة', 'الى', 'الي']));
    var hours = {};
    DAY_KEYS.forEach(function (d) {
      hours[d] = [];
    });
    if (from != null && to != null) {
      days.forEach(function (d) {
        hours[d] = [[clockText(from), clockText(to)]];
      });
    }
    var rating = num(pick(o, ['تقييم']));
    var reviews = num(pick(o, ['عدد التقييمات', 'التقييمات']));
    var phone = normPhone(pick(o, ['موبايل', 'تليفون', 'رقم']));
    var wa = normWa(pick(o, ['واتساب']), phone);
    return {
      id: 'sheet-clinic-' + idx,
      type: 'clinic',
      name: name,
      specialty: spec,
      spec: specKey(spec),
      emergency: /طوارئ/.test(norm(spec)),
      area: pick(o, ['المنطقة', 'منطقة']) || '',
      address: pick(o, ['العنوان']) || '',
      phone: phone,
      whatsapp: wa,
      price: num(pick(o, ['سعر الكشف', 'الكشف'])) || 0,
      revisitFree: yesNo(pick(o, ['الاعادة مجانا', 'الاعاده مجانا', 'الاعادة'])),
      homeVisit: yesNo(pick(o, ['بيزور البيت', 'زيارة البيت'])),
      photo: pick(o, ['صورة (لينك)', 'صورة', 'لينك الصورة']),
      icon: 'stetho',
      rating: rating && rating > 0 ? rating : null,
      reviews: reviews && reviews > 0 ? reviews : null,
      mapLink: pick(o, ['لينك الخريطة', 'الخريطة']),
      lat: null,
      lng: null,
      hours: hours
    };
  }

  function mapPharmacy(o, idx) {
    var name = pick(o, ['الاسم', 'اسم الصيدلية']);
    if (!name || SKIP.test(norm(name))) return null;
    var days = parseDays(pick(o, ['ايام العمل', 'الايام', 'ايام']));
    var from = parseClock(pick(o, ['من الساعة', 'من', 'من الساعه']));
    var to = parseClock(pick(o, ['الى الساعة', 'الي الساعة', 'الى', 'الي']));
    var hours = {};
    DAY_KEYS.forEach(function (d) {
      hours[d] = [];
    });
    if (from != null && to != null) {
      days.forEach(function (d) {
        hours[d] = [[clockText(from), clockText(to)]];
      });
    }
    var phone = normPhone(pick(o, ['موبايل', 'تليفون', 'رقم']));
    return {
      id: 'sheet-pharm-' + idx,
      type: 'pharmacy',
      name: name,
      area: pick(o, ['المنطقة', 'منطقة']) || '',
      address: pick(o, ['العنوان']) || '',
      phone: phone,
      whatsapp: normWa(pick(o, ['واتساب']), phone),
      delivery24: yesNo(pick(o, ['توصيل ٢٤ ساعة', 'توصيل 24 ساعة', 'توصيل'])),
      photo: '',
      icon: 'pill',
      lat: null,
      lng: null,
      hours: hours
    };
  }

  function mapLab(o, idx) {
    var name = pick(o, ['الاسم', 'اسم المعمل']);
    if (!name || SKIP.test(norm(name))) return null;
    var days = parseDays(pick(o, ['ايام العمل', 'الايام', 'ايام']));
    var from = parseClock(pick(o, ['من الساعة', 'من', 'من الساعه']));
    var to = parseClock(pick(o, ['الى الساعة', 'الي الساعة', 'الى', 'الي']));
    var hours = {};
    DAY_KEYS.forEach(function (d) {
      hours[d] = [];
    });
    if (from != null && to != null) {
      days.forEach(function (d) {
        hours[d] = [[clockText(from), clockText(to)]];
      });
    }
    var kind = pick(o, ['النوع (تحاليل/أشعة)', 'النوع', 'نوع']);
    var phone = normPhone(pick(o, ['موبايل', 'تليفون', 'رقم']));
    return {
      id: 'sheet-lab-' + idx,
      type: 'lab',
      name: name,
      kinds: /و/.test(kind) ? ['تحاليل', 'أشعة'] : [/اشعة|أشعة/.test(kind) ? 'أشعة' : 'تحاليل'],
      area: pick(o, ['المنطقة', 'منطقة']) || '',
      address: pick(o, ['العنوان']) || '',
      phone: phone,
      whatsapp: normWa(pick(o, ['واتساب']), phone),
      resultTime: pick(o, ['مدة النتيجة', 'النتيجة']) || '',
      tests: [],
      priceNote: pick(o, ['سعر التحاليل', 'الاسعار']) || '',
      photo: '',
      icon: 'flask',
      lat: null,
      lng: null,
      hours: hours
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

  function csvUrl(gid) {
    return (
      'https://docs.google.com/spreadsheets/d/' +
      SHEET.id +
      '/gviz/tq?tqx=out:csv&headers=1&gid=' +
      gid
    );
  }

  function fetchTab(gid) {
    return fetch(csvUrl(gid), { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.text();
      })
      .then(function (txt) {
        return toObjects(parseCSV(txt));
      });
  }

  /* بيرجع {places:[...]} أو null لو القراءة فشلت */
  function load() {
    return Promise.all([
      fetchTab(SHEET.gids.clinic).catch(function () {
        return null;
      }),
      fetchTab(SHEET.gids.pharmacy).catch(function () {
        return null;
      }),
      fetchTab(SHEET.gids.lab).catch(function () {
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
      return { places: places };
    });
  }

  root.SheetData = { load: load, SHEET: SHEET, _parse: { parseCSV: parseCSV, parseDays: parseDays, parseClock: parseClock, mapClinic: mapClinic } };
})(typeof window !== 'undefined' ? window : this);
