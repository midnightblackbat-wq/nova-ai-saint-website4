/* ============================================================
   NOVA AI — site interactions
   No dependencies. No paid APIs.
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header scroll state ---------- */
  var header = document.querySelector('.header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      mobileNav.classList.toggle('is-open', !open);
    });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        toggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- Architecture diagram (Technology page) ---------- */
  var arch = document.querySelector('[data-arch]');
  if (arch) {
    var stages = [
      {
        name: 'Environment & Sensors',
        sub: 'Signal capture',
        title: 'Environment and Sensors',
        body: 'The layer where the physical world becomes data. In a production deployment this would draw on environmental, occupancy, motion, contact and equipment sensors, plus manual and scheduled inputs. In the current simulation prototype these inputs are modelled rather than hardware-sourced, so the behaviour of the pipeline can be studied before sensor integration.',
        tags: ['Modelled inputs', 'Sensor-ready interface', 'Time-series capture']
      },
      {
        name: 'Local Intelligence',
        sub: 'On-device inference',
        title: 'Local Intelligence',
        body: 'Inference and interpretation happen on the local device rather than in a remote data centre. The local model maintains context, recognises patterns and states, and produces candidate interpretations of what is happening in the environment. Operating locally is what allows SAINT to keep functioning when connectivity is absent, intermittent or deliberately withheld.',
        tags: ['Offline-first', 'Edge inference', 'Context retention']
      },
      {
        name: 'Decision & Verification',
        sub: 'Policy and checks',
        title: 'Decision and Verification',
        body: 'Candidate actions are evaluated against explicit policy, safety constraints and confidence thresholds before anything is executed. Low-confidence or out-of-policy situations are escalated rather than guessed at. Every decision records the reasoning path that produced it, which is what makes the system auditable after the fact.',
        tags: ['Policy constraints', 'Confidence gating', 'Auditable reasoning']
      },
      {
        name: 'Automation & Safety',
        sub: 'Bounded response',
        title: 'Automation and Safety Response',
        body: 'Approved actions are carried out within defined limits — notifications, escalations, scheduled routines, device state changes. Safety-critical paths are designed to fail toward the conservative option, and human override remains available at every stage. Automation is bounded by design rather than by convention.',
        tags: ['Bounded actions', 'Human override', 'Fail-safe defaults']
      },
      {
        name: 'Monitoring & History',
        sub: 'Event record',
        title: 'System Monitoring and Event History',
        body: 'A local event record captures what was sensed, decided and done, so behaviour can be reviewed, explained and improved. This history supports validation work, incident review and iterative refinement of the decision layer — and it stays on the device unless an operator explicitly chooses to export it.',
        tags: ['Local event log', 'Review and audit', 'Validation evidence']
      }
    ];

    var nodes = Array.prototype.slice.call(arch.querySelectorAll('.arch__node'));
    var panelTitle = arch.querySelector('[data-arch-title]');
    var panelBody = arch.querySelector('[data-arch-body]');
    var panelTags = arch.querySelector('[data-arch-tags]');

    function selectStage(i) {
      var s = stages[i];
      if (!s) return;
      nodes.forEach(function (n, idx) {
        n.setAttribute('aria-selected', String(idx === i));
        n.setAttribute('tabindex', idx === i ? '0' : '-1');
      });
      var panel = arch.querySelector('.arch__panel');
      if (panel && nodes[i] && nodes[i].id) panel.setAttribute('aria-labelledby', nodes[i].id);
      if (panelTitle) panelTitle.textContent = s.title;
      if (panelBody) panelBody.textContent = s.body;
      if (panelTags) {
        panelTags.innerHTML = '';
        s.tags.forEach(function (t) {
          var span = document.createElement('span');
          span.className = 'tag tag--blue';
          span.textContent = t;
          panelTags.appendChild(span);
        });
      }
    }

    nodes.forEach(function (node, i) {
      node.addEventListener('click', function () { selectStage(i); });
      node.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectStage(i); }
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          var next = (i + 1) % nodes.length;
          nodes[next].focus(); selectStage(next);
        }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          var prev = (i - 1 + nodes.length) % nodes.length;
          nodes[prev].focus(); selectStage(prev);
        }
      });
    });

    selectStage(0);
  }

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    var statusEl = form.querySelector('.form__status');
    var submitBtn = form.querySelector('[type="submit"]');
    var submitLabel = submitBtn ? submitBtn.innerHTML : '';

    /* CONFIG: set data-endpoint on the <form> to a form backend URL
       (e.g. a Formspree endpoint) to enable server-side delivery.
       If left empty, the form falls back to a pre-filled email draft. */
    var endpoint = (form.getAttribute('data-endpoint') || '').trim();
    var fallbackEmail = (form.getAttribute('data-email') || '').trim();

    function setStatus(state, message) {
      if (!statusEl) return;
      statusEl.setAttribute('data-state', state);
      statusEl.textContent = message;
      statusEl.classList.add('is-visible');
    }

    function fieldError(field, message) {
      var wrap = field.closest('.field');
      if (!wrap) return;
      var err = wrap.querySelector('.field__error');
      if (err) err.textContent = message || '';
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
    }

    function validate() {
      var ok = true;
      var firstBad = null;

      var name = form.elements['name'];
      var email = form.elements['email'];
      var message = form.elements['message'];

      if (!name.value.trim() || name.value.trim().length < 2) {
        fieldError(name, 'Please enter your name.');
        ok = false; firstBad = firstBad || name;
      } else fieldError(name, '');

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
      if (!emailOk) {
        fieldError(email, 'Please enter a valid email address.');
        ok = false; firstBad = firstBad || email;
      } else fieldError(email, '');

      if (!message.value.trim() || message.value.trim().length < 12) {
        fieldError(message, 'Please add a little more detail (at least 12 characters).');
        ok = false; firstBad = firstBad || message;
      } else fieldError(message, '');

      if (firstBad) firstBad.focus();
      return ok;
    }

    ['name', 'email', 'message'].forEach(function (n) {
      var el = form.elements[n];
      if (el) el.addEventListener('input', function () { fieldError(el, ''); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      /* Honeypot */
      var hp = form.elements['company_website'];
      if (hp && hp.value) return;

      if (!validate()) {
        setStatus('error', 'Please correct the highlighted fields and try again.');
        return;
      }

      var data = {
        name: form.elements['name'].value.trim(),
        email: form.elements['email'].value.trim(),
        organisation: form.elements['organisation'] ? form.elements['organisation'].value.trim() : '',
        enquiryType: form.elements['enquiryType'] ? form.elements['enquiryType'].value : '',
        message: form.elements['message'].value.trim()
      };

      var isNetlify = /\.netlify\.app$/.test(window.location.hostname);

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending…';
      }

      var restore = function () {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = submitLabel; }
      };

      /* 1. Configured form backend */
      if (endpoint) {
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data)
        }).then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          return res.json();
        }).then(function (result) {
          if (!result || result.success !== true) throw new Error('Message was not accepted');
          form.reset();
          setStatus('success', 'Thank you — your enquiry has been received. We aim to respond within two business days.');
        }).catch(function () {
          setStatus('error', 'We could not send your message automatically. Please email ' + fallbackEmail + ' directly.');
        }).then(restore);
        return;
      }

      /* 2. Netlify Forms (works automatically when hosted on Netlify) */
      if (isNetlify) {
        var body = new URLSearchParams();
        body.append('form-name', form.getAttribute('name') || 'contact');
        Object.keys(data).forEach(function (k) { body.append(k, data[k]); });
        fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString()
        }).then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          form.reset();
          setStatus('success', 'Thank you — your enquiry has been received. We aim to respond within two business days.');
        }).catch(function () {
          setStatus('error', 'We could not send your message automatically. Please email ' + fallbackEmail + ' directly.');
        }).then(restore);
        return;
      }

      /* 3. Fallback: pre-filled email draft */
      var subject = '[' + (data.enquiryType || 'General enquiry') + '] Website enquiry — ' + data.name;
      var lines = [
        'Name: ' + data.name,
        'Email: ' + data.email,
        'Organisation: ' + (data.organisation || '—'),
        'Enquiry type: ' + (data.enquiryType || '—'),
        '',
        data.message
      ];
      var mailto = 'mailto:' + fallbackEmail +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));

      window.location.href = mailto;
      setStatus('info', 'Your email application should now open with the enquiry pre-filled. If it does not, please write to ' + fallbackEmail + ' directly.');
      restore();
    });
  }

  /* ---------- Current year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseFloat(el.getAttribute('data-count'));
        var suffix = el.getAttribute('data-suffix') || '';
        var prefix = el.getAttribute('data-prefix') || '';
        var dur = 1400;
        var start = null;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          var val = Math.round(target * eased);
          el.textContent = prefix + val.toLocaleString('en-US') + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        cio.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }
})();
