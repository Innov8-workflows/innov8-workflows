(function () {
  var form = document.getElementById('innov8-enquiry-form');
  var check = form && window.i8BotCheck ? window.i8BotCheck(document.getElementById('cf-submit-btn'), 'enquiry') : null;
  if (check) ['focusin', 'pointerdown'].forEach(function (e) { form.addEventListener(e, check.start, { once: true }); });

  window.innov8SaveEnquiry = function (formName, fields) {
    try {
      var body = { form: formName, page: location.href, referrer: document.referrer };
      for (var k in fields) body[k] = fields[k];
      var post = function (token) {
        body.bot_token = token || '';
        fetch('https://crm.innov8workflows.co.uk/api/webhook/site-enquiry', {
          method: 'POST', mode: 'cors', keepalive: true,
          headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
          body: JSON.stringify(body)
        }).catch(function () {});
      };
      if (check) check.send(post); else post('');
    } catch (e) {}
  };
})();
