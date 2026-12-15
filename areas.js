/* مين فاتح؟ — مراكز ومدن وقرى محافظة دمياط (أسماء من ويكيبيديا العربية) */
(function (root) {
  'use strict';

  var AREAS = [
    {
      name: 'دمياط',
      towns: ['دمياط', 'رأس البر', 'عزبة البرج'],
      villages: ['شطا', 'شط الخياطة', 'شط جريبة', 'شط عزبة اللحم', 'شط الشعراء', 'شط محب والسيالة',
        'شط غيط النصارى', 'العنانية', 'السنانية', 'أولاد حمام', 'الخليفية', 'عزب النهضة',
        'عزب البصارطة', 'البستان', 'العدلية', 'الشيخ ضرغام']
    },
    {
      name: 'فارسكور',
      towns: ['فارسكور'],
      villages: ['أبو جريدة', 'أولاد خلف', 'الأربعين', 'البراشية', 'الحوراني', 'الرحامنة', 'السالمية',
        'الضهرة', 'الطرحة', 'العبيدية', 'العزازمة', 'العطوي', 'الغنيمية', 'الغوابين', 'الناصرية',
        'حجاجة', 'شرباص', 'كفر الشناوي', 'كفر الغوابين', 'كفر العرب', 'منشأة كرم ورزوق', 'ميت الشيوخ']
    },
    {
      name: 'الزرقا',
      towns: ['الزرقا', 'السرو'],
      villages: ['الباز', 'الزعاترة', 'السلام', 'الكاشف الجديد', 'دقهلة', 'سيف الدين', 'شرمساح',
        'عزبة فرج سالم', 'كفر المياسرة', 'كفر تقي', 'ميت الخولي عبد الله']
    },
    {
      name: 'كفر سعد',
      towns: ['كفر سعد'],
      villages: ['أبو راشد', 'أبو عباد', 'أم الرزق', 'أم الرضا', 'الإبراهيمية البحرية', 'الإسماعيلية',
        'البدراوي', 'التوفيقية', 'الحسنية', 'الدهايمة', 'السعيدية البحرية', 'السعيدية القبلية',
        'السوالم', 'العباسية', 'اللوزي', 'النواصرية', 'تفتيش ثان', 'دار السلام',
        'كفر المرابعين الشرقية', 'كفر المنازلة', 'كفر سعد البلد', 'كفر شحاتة', 'كفور الغاب', 'منشأة ناصر']
    },
    {
      name: 'كفر البطيخ',
      towns: ['كفر البطيخ', 'دمياط الجديدة'],
      villages: ['أم الرضا الجديدة', 'البساتين', 'الركابية', 'الرياض', 'السواحل', 'العوامر', 'الهواشم', 'كحيل']
    }
  ];

  var UNIT_ORDER = ['دمياط', 'دمياط الجديدة', 'رأس البر', 'عزبة البرج', 'السرو',
    'فارسكور', 'الزرقا', 'كفر سعد', 'كفر البطيخ'];

  function centerOf(name) {
    for (var i = 0; i < AREAS.length; i++) {
      if (AREAS[i].name === name) return AREAS[i];
      if (AREAS[i].towns.indexOf(name) > -1) return AREAS[i];
    }
    return null;
  }

  function units() {
    var out = [];
    UNIT_ORDER.forEach(function (n) {
      if (centerOf(n)) out.push(n);
    });
    AREAS.forEach(function (a) {
      if (out.indexOf(a.name) < 0) out.push(a.name);
      a.towns.forEach(function (t) {
        if (out.indexOf(t) < 0) out.push(t);
      });
    });
    return out;
  }

  function centers() {
    return AREAS.map(function (a) {
      return a.name;
    });
  }

  function find(name) {
    for (var i = 0; i < AREAS.length; i++) if (AREAS[i].name === name) return AREAS[i];
    return null;
  }

  function placesOf(center) {
    var a = find(center);
    if (!a) return [];
    return a.towns.concat(a.villages);
  }

  function count() {
    var v = 0;
    AREAS.forEach(function (a) {
      v += a.villages.length;
    });
    return v;
  }

  root.MFAreas = { list: AREAS, centers: centers, units: units, centerOf: centerOf, find: find, placesOf: placesOf, villageCount: count };
})(window);
