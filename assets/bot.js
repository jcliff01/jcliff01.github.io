// Guided contact bot. Runs entirely in the browser; messages go to Jake by
// email through FormSubmit's AJAX endpoint. No AI, no backend, no cookies.
(function () {
  'use strict';
  var ENDPOINT = 'https://formsubmit.co/ajax/cd7499fab6eb2dbc0af41349c1a1f1a7';
  var root = document.getElementById('bot');
  if (!root || !window.fetch) return; // <noscript> form covers no-JS; old browsers keep nothing worse
  root.hidden = false;

  var log = document.getElementById('bot-log');
  var chipsEl = document.getElementById('bot-chips');
  var form = document.getElementById('bot-form');
  var input = document.getElementById('bot-input');
  var honey = document.getElementById('bot-honey');
  var sendBtn = form.querySelector('button');
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var state = 'idle';
  var draft = {};

  // ---- rendering (bot text is built from parts, user text is always textContent) ----
  function add(cls, parts) {
    var el = document.createElement('div');
    el.className = 'msg ' + cls;
    (Array.isArray(parts) ? parts : [parts]).forEach(function (p) {
      if (typeof p === 'string') { el.appendChild(document.createTextNode(p)); return; }
      var a = document.createElement('a');
      a.href = p.href; a.textContent = p.text;
      if (/^https?:/.test(p.href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      el.appendChild(a);
    });
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
  }
  function say(parts, chips) {
    setChips([]);
    var go = function () { add('bot-msg', parts); setChips(chips || []); };
    calm ? go() : setTimeout(go, 280);
  }
  function setChips(list) {
    chipsEl.textContent = '';
    list.forEach(function (label) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.textContent = label;
      b.addEventListener('click', function () { handle(label); });
      chipsEl.appendChild(b);
    });
  }
  function L(href, text) { return { href: href, text: text }; }

  var MENU = ['What does Jake do?', 'Security work', 'PQC case study', 'Send Jake a message'];
  var TOPICS = ['Job or consulting', 'Question about a project', 'Speaking or writing', 'Something else'];

  // ---- FAQ answers ----
  var FAQ = [
    { k: /\b(send|message|contact(?! cent)|e-?mail|reach|hire|hiring|consult\w*|available|availability|job|talk)\b/,
      run: startMessage },
    { k: /(pqc|quantum|case stud|crypto)/, run: function () {
      say(['The post-quantum case study maps where cryptography sits in a contact center serving Asia Pacific and turns each regulator’s deadline into a phased plan. ',
        L('/writing/pqc-apac/', 'Read the case study'), '.'], MENU); } },
    { k: /(secur|picket|netlens|threat|scan|audit)/, run: function () {
      say(['Two open-source tools: Picket, a daily security probe for Linux networks, and NetLens, a troubleshooting dashboard that keeps history for configs, counters, routes and circuits. ',
        L('#security', 'See security tooling'), '.'], MENU); } },
    { k: /\b(learn\w*|teach\w*|ipv6|rag|raspberry|pi quest|courses?|train\w*)\b/, run: function () {
      say(['Jake builds interactive learning sites: IPv6 Trainer, RAG Explained, and Pi Quest. ', L('#learning', 'See learning projects'), '.'], MENU); } },
    { k: /\b(resume|résumé|cv|experience|background|career|education|degree|cert\w*)\b/, run: function () {
      say(['20+ years in enterprise IT, now Principal Engineer at C1. B.S. from UW–Stout; CCNP Enterprise, CCNP Collaboration and Genesys Cloud CX certified. ',
        L('#background', 'Career timeline'), ' · ', L('/resume.pdf', 'Résumé (PDF)'), '.'], MENU); } },
    { k: /\b(github|code|repos?|open source|source)\b/, run: function () {
      say(['All public projects are on ', L('https://github.com/jcliff01', 'GitHub'), '.'], MENU); } },
    { k: /\b(cli|terminal|portal|shell)\b/, run: function () {
      say(['There’s a terminal version of this site: ', L('/cli/', 'open the CLI Portal'), '.'], MENU); } },
    { k: /(voice|genesys|cisco|avaya|sip|contact cent|call cent|\buc\b|unified|ivr|dialer|rtmt|cube|finesse)/, run: function () {
      say(['Jake designs, modernizes and troubleshoots enterprise voice and contact center platforms: Cisco, Avaya and Genesys Cloud CX, SIP trunking, routing and IVR. He also builds diagnostic tools such as RTMT Plus and CUBE CDR Reader. ',
        L('#engineering', 'See selected work'), '.'], MENU); } },
    { k: /(what|who|about|do you|does jake|overview|hello|hi\b|hey)/, run: function () {
      say('Jake is a Principal Engineer who works on enterprise communications, reliability and automation. Lately that includes security tooling and post-quantum planning. What would you like to know?', MENU); } }
  ];

  // ---- message flow ----
  function startMessage() {
    draft = {}; state = 'name';
    say('Happy to pass a message to Jake. What’s your name?');
    input.setAttribute('autocomplete', 'name'); input.type = 'text';
  }
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function flow(text) {
    switch (state) {
      case 'name':
        if (text.length < 2 || text.length > 120) return say('Could you give me a name between 2 and 120 characters?');
        draft.name = text; state = 'email';
        input.setAttribute('autocomplete', 'email'); input.type = 'email';
        return say('Thanks, ' + text + '. What email address should Jake reply to?');
      case 'email':
        if (!EMAIL.test(text) || text.length > 200) return say('That doesn’t look like an email address. Please try again.');
        draft.email = text; state = 'topic';
        input.setAttribute('autocomplete', 'off'); input.type = 'text';
        return say('What’s it about?', TOPICS);
      case 'topic':
        draft.topic = text.slice(0, 120); state = 'message';
        return say('Got it. Now write your message. Include anything that would help Jake reply.');
      case 'message':
        if (text.length < 5) return say('Could you add a bit more detail?');
        draft.message = text; state = 'confirm';
        return say('Ready to send:\n\nFrom: ' + draft.name + ' <' + draft.email + '>\nTopic: ' + draft.topic + '\n\n' + draft.message,
          ['Send it', 'Edit message', 'Cancel']);
      case 'confirm':
        if (/^send/i.test(text)) return send();
        if (/^edit/i.test(text)) { state = 'message'; return say('Sure. Write the message again.'); }
        state = 'idle'; draft = {};
        return say('Cancelled. Nothing was sent.', MENU);
    }
  }

  function send() {
    state = 'sending'; sendBtn.disabled = true; setChips([]);
    add('bot-msg', 'Sending…');
    if (honey.value) return done(true); // bots fill hidden fields; pretend success
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name: draft.name, email: draft.email, topic: draft.topic, details: draft.message,
        _subject: 'New message from Jake’s portfolio: ' + draft.topic,
        _replyto: draft.email, _template: 'table', _captcha: 'false'
      })
    }).then(function (r) { return r.json().then(function (j) { return r.ok && String(j.success) === 'true'; }); })
      .then(done, function () { done(false); });
  }
  function done(ok) {
    sendBtn.disabled = false;
    if (ok) {
      state = 'idle';
      say('Sent. Jake will reply to ' + draft.email + '. Anything else?', ['Send another message'].concat(MENU.slice(0, 3)));
      draft = {};
    } else {
      state = 'confirm';
      say('That didn’t go through. Check your connection and try again.', ['Send it', 'Cancel']);
    }
  }

  function handle(raw) {
    var text = String(raw).trim();
    if (!text || state === 'sending') return;
    add('user-msg', text);
    input.value = '';
    if (state !== 'idle') return flow(text);
    var q = text.toLowerCase();
    for (var i = 0; i < FAQ.length; i++) if (FAQ[i].k.test(q)) return FAQ[i].run();
    say('I’m a simple guided assistant, so I may not know that one. You can pick a topic below, or send Jake a message and he’ll answer directly.', MENU);
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); handle(input.value); });

  add('bot-msg', 'Hi! I can answer quick questions about Jake’s work or take a message for him. What would you like to do?');
  setChips(MENU);
})();
