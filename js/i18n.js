/* English-only text helpers used by the dashboard engine. */
(function () {
  'use strict';
  var HAS_CJK = /[㐀-鿿]/;

  function identity(value) { return value; }

  document.documentElement.lang = 'en';
  window.I18N = {
    lang: 'en',
    t: identity,
    chart: identity,
    label: identity,
    cjkWrap: function (s) { return [s]; },
    isCJK: function (s) { return HAS_CJK.test(s); },
    add: function () {},
    addPatterns: function () {},
    missing: function () { return []; }
  };
})();
