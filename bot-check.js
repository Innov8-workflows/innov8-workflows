(function () {
  var SITEKEY = '0x4AAAAAAHNPjIXpJgik2_WL';
  var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var key = local ? '1x00000000000000000000AA' : SITEKEY;
  var WAIT = 4000;
  var queue = [];
  var state = '';

  function load(cb) {
    if (state === 'ready') return cb(true);
    if (state === 'failed') return cb(false);
    queue.push(cb);
    if (state === 'loading') return;
    state = 'loading';
    function finish(ok) {
      state = ok ? 'ready' : 'failed';
      queue.splice(0).forEach(function (f) { f(ok); });
    }
    window.i8BotCheckReady = function () { finish(true); };
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=i8BotCheckReady';
    s.async = true;
    s.onerror = function () { finish(false); };
    document.head.appendChild(s);
  }

  window.i8BotCheck = function (before, action) {
    var token = '';
    var widget = null;
    var started = false;
    var waiting = null;

    function settle(t) {
      if (!waiting) return;
      var w = waiting;
      waiting = null;
      clearTimeout(w.timer);
      token = '';
      w.cb(t || '');
      if (widget !== null) setTimeout(function () { try { window.turnstile.reset(widget); } catch (e) {} }, 0);
    }

    function start() {
      if (started || !key || !before) return;
      started = true;
      load(function (ok) {
        if (!ok) return settle('');
        var box = document.createElement('div');
        before.parentNode.insertBefore(box, before);
        try {
          widget = window.turnstile.render(box, {
            sitekey: key,
            action: action,
            theme: 'dark',
            size: (box.clientWidth ? box.clientWidth < 300 : window.innerWidth < 380) ? 'compact' : 'flexible',
            appearance: 'interaction-only',
            'response-field': false,
            'before-interactive-callback': function () { if (action !== 'enquiry') box.style.margin = '14px 0'; },
            callback: function (t) { token = t; settle(t); },
            'expired-callback': function () { token = ''; },
            'error-callback': function () { token = ''; settle(''); return true; }
          });
        } catch (e) { settle(''); }
      });
    }

    function send(cb) {
      if (!key || !before) return cb('');
      settle('');
      waiting = { cb: cb, timer: 0 };
      if (token) return settle(token);
      if (state === 'failed') return settle('');
      start();
      if (waiting) waiting.timer = setTimeout(function () { settle(''); }, WAIT);
    }

    function leaving() { settle(token); }
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') leaving(); });
    window.addEventListener('pagehide', leaving);

    return { start: start, send: send };
  };
})();
