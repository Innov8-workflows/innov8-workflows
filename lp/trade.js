(function () {
  'use strict';
  var HEROES = {
    driveways: { key: 'yorkshire', alt: 'The Yorkshire Resin Driveways website on a computer and a phone', name: 'Yorkshire Resin Driveways', place: 'Yorkshire' },
    electrical: { key: 'gmw', alt: 'The GMW Electrician website on a computer and a phone', name: 'GMW Electrician', place: 'Norwich and Norfolk' }
  };
  var trade = '';
  try {
    var p = new URLSearchParams(location.search);
    var tags = [p.get('trade'), p.get('utm_campaign'), p.get('utm_content')].join(' ').toLowerCase();
    if (/drive|resin|block pav|patio/.test(tags)) trade = 'driveways';
    else if (/electr|eletr|spark/.test(tags)) trade = 'electrical';
  } catch (e) {}
  var h = HEROES[trade];
  if (!h) return;
  var fig = document.querySelector('.hero-vis');
  if (!fig) return;
  var shot = fig.querySelector('.shot');
  var d = fig.querySelector('.d');
  var m = fig.querySelector('.m');
  var b = fig.querySelector('figcaption b');
  if (shot) shot.className = 'shot s-' + h.key;
  if (d) { d.src = '/work/c-' + h.key + '-d.webp'; d.alt = h.alt; }
  if (m) m.src = '/work/c-' + h.key + '-m.webp';
  if (b) {
    b.textContent = h.name;
    if (b.nextSibling) b.nextSibling.textContent = ', ' + h.place;
  }
  document.documentElement.setAttribute('data-trade', trade);
})();
