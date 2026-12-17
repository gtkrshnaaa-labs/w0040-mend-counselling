(function () {
  'use strict';
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-nav-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('is-nav-open')) {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
    document.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
  window.Site = {
    storage: {
      get: function (key, fallback) {
        try {
          var raw = window.localStorage.getItem(key);
          return raw === null ? fallback : JSON.parse(raw);
        } catch (error) {
          return fallback;
        }
      },
      set: function (key, value) {
        try {
          window.localStorage.setItem(key, JSON.stringify(value));
          return true;
        } catch (error) {
          return false;
        }
      }
    },
    toast: function (message) {
      var node = document.getElementById('site-toast');
      if (!node) return;
      node.textContent = message;
      node.classList.add('is-visible');
      window.clearTimeout(window.__siteToastTimer);
      window.__siteToastTimer = window.setTimeout(function () {
        node.classList.remove('is-visible');
      }, 2800);
    }
  };
})();

(function () {
  'use strict';

  // Therapist matching quiz
  var focusRadios = Array.from(document.querySelectorAll('input[name="focus"]'));
  if (focusRadios.length) {
    var formatRadios = Array.from(document.querySelectorAll('input[name="format"]'));
    var THERAPISTS = [
      { id: 'leila-haddad', name: 'Dr Leila Haddad', short: 'Leila', focus: ['Anxiety', 'Burnout', 'Life transitions'], formats: ['Online', 'In person'] },
      { id: 'tomas-reed', name: 'Tomas Reed', short: 'Tomas', focus: ['Relationships', 'Grief and loss', 'Self-esteem'], formats: ['Online'] },
      { id: 'anika-shah', name: 'Anika Shah', short: 'Anika', focus: ['Anxiety', 'Relationships', 'Self-esteem'], formats: ['Online', 'In person'] },
      { id: 'owen-pryce', name: 'Owen Pryce', short: 'Owen', focus: ['Burnout', 'Grief and loss', 'Life transitions'], formats: ['In person'] }
    ];
    var profileCards = Array.from(document.querySelectorAll('[data-therapist]'));
    var matchName = document.getElementById('match-name');
    var matchReason = document.getElementById('match-reason');
    var matchOther = document.getElementById('match-other');
    var matchBook = document.getElementById('match-book');
    var matchStatus = document.getElementById('match-status');

    function checkedValue(list) {
      var found = list.find(function (radio) { return radio.checked; });
      return found ? found.value : list[0].value;
    }
    function updateMatch() {
      var focus = checkedValue(focusRadios);
      var format = checkedValue(formatRadios);
      var eligible = THERAPISTS.filter(function (t) {
        return format === 'Either' || t.formats.indexOf(format) !== -1;
      });
      if (!eligible.length) eligible = THERAPISTS.slice();
      var scored = eligible.map(function (t, index) {
        var score = 0;
        if (focus !== 'Not sure yet' && t.focus.indexOf(focus) !== -1) score += 2;
        if (format !== 'Either' && t.formats.indexOf(format) !== -1) score += 1;
        return { t: t, score: score, index: index };
      });
      scored.sort(function (a, b) { return b.score - a.score || a.index - b.index; });
      var best = scored[0].t;
      var others = scored.slice(1).filter(function (item) { return item.score === scored[0].score; }).map(function (item) { return item.t.short; });
      var formatPhrase = format === 'Either' ? 'online or in person' : format.toLowerCase();
      var focusPhrase = focus === 'Not sure yet' ? 'working with whatever feels most pressing' : 'working with ' + focus.toLowerCase();
      matchName.textContent = best.name;
      matchReason.textContent = best.short + ' offers ' + formatPhrase + ' sessions and has experience ' + focusPhrase + '.';
      matchOther.textContent = others.length ? 'Also a good fit: ' + others.join(', ') + '.' : 'Next best fit: ' + scored[1].t.name + '.';
      matchBook.textContent = 'Book an intro call with ' + best.short;
      matchBook.setAttribute('href', 'pages/book.html?therapist=' + best.id);
      matchStatus.textContent = 'Suggested ' + best.name + ' for ' + focus + ' / ' + format + '.';
      profileCards.forEach(function (card) {
        var isMatch = card.dataset.therapist === best.id;
        card.classList.toggle('is-match', isMatch);
        var badge = card.querySelector('[data-match-badge]');
        if (badge) badge.hidden = !isMatch;
      });
    }
    focusRadios.forEach(function (radio) { radio.addEventListener('change', updateMatch); });
    formatRadios.forEach(function (radio) { radio.addEventListener('change', updateMatch); });
    updateMatch();
  }

  // Services FAQ accordion
  var faqButtons = Array.from(document.querySelectorAll('[data-md-faq]'));
  if (faqButtons.length) {
    faqButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var panel = document.getElementById(button.getAttribute('aria-controls'));
        var isOpen = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', String(!isOpen));
        panel.hidden = isOpen;
      });
    });
  }

  // Booking form
  var bookForm = document.getElementById('book-form');
  if (bookForm) {
    var therapistSelect = document.getElementById('book-therapist');
    var sessionSelect = document.getElementById('book-session');
    var meetRadios = Array.from(bookForm.querySelectorAll('input[name="meet"]'));
    var timeRadios = Array.from(bookForm.querySelectorAll('input[name="time"]'));
    var dateSelect = document.getElementById('book-date');
    var nameInput = document.getElementById('book-name');
    var emailInput = document.getElementById('book-email');
    var notesInput = document.getElementById('book-notes');
    var sumTherapist = document.getElementById('sum-therapist');
    var sumSession = document.getElementById('sum-session');
    var sumWhen = document.getElementById('sum-when');
    var sumFormat = document.getElementById('sum-format');
    var sumFee = document.getElementById('sum-fee');
    var bookStatus = document.getElementById('book-status');
    var bookResult = document.getElementById('book-result');
    var therapistNames = {};
    Array.from(therapistSelect.options).forEach(function (opt) { therapistNames[opt.value] = opt.textContent; });

    function selectedMeet() {
      var found = meetRadios.find(function (radio) { return radio.checked; });
      return found ? found.value : 'Online';
    }
    function selectedTime() {
      var found = timeRadios.find(function (radio) { return radio.checked; });
      return found ? found.value : timeRadios[0].value;
    }
    function selectedSession() {
      return sessionSelect.options[sessionSelect.selectedIndex];
    }
    function feeLabel(price) { return Number(price) === 0 ? 'Free' : '$' + Number(price); }
    function updateBook() {
      var opt = selectedSession();
      var therapist = therapistSelect.value;
      sumTherapist.textContent = therapist === 'no-preference' ? 'First available therapist' : therapistNames[therapist];
      sumSession.textContent = opt.dataset.name + ' / ' + opt.dataset.duration;
      sumWhen.textContent = dateSelect.value + ' / ' + selectedTime();
      sumFormat.textContent = selectedMeet();
      sumFee.textContent = feeLabel(opt.dataset.price);
    }
    function renderResult(booking) {
      bookResult.hidden = false;
      bookResult.innerHTML = '<div class="book-result__inner"><p class="md-label">Request received / ' + booking.reference + '</p>' +
        '<h2>Thank you, ' + booking.name + '. We have your request.</h2>' +
        '<p>We have pencilled a <strong>' + booking.sessionName + '</strong> (' + booking.duration + ') with <strong>' + booking.therapistName + '</strong> on <strong>' + booking.date + ' at ' + booking.time + '</strong>, <strong>' + booking.meet + '</strong>.</p>' +
        '<p>Fee: <strong>' + booking.fee + '</strong>. Nothing has been charged. We will reply to ' + booking.email + ' within two working days to confirm or offer a nearby time.</p></div>';
    }
    bookForm.addEventListener('change', updateBook);
    bookForm.addEventListener('input', updateBook);
    bookForm.addEventListener('submit', function (event) {
      event.preventDefault();
      bookStatus.classList.remove('is-error');
      if (!bookForm.checkValidity()) {
        bookStatus.textContent = 'Please add your name and a valid email so we can reply.';
        bookStatus.classList.add('is-error');
        bookForm.reportValidity();
        return;
      }
      var opt = selectedSession();
      var therapist = therapistSelect.value;
      var digest = 0;
      var combined = nameInput.value + emailInput.value + therapist + opt.value + dateSelect.value;
      for (var i = 0; i < combined.length; i++) digest = (digest + combined.charCodeAt(i) * (i + 3)) % 9000;
      var booking = {
        reference: 'MD-2026-' + String(1000 + digest),
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        therapist: therapist,
        therapistName: therapist === 'no-preference' ? 'First available therapist' : therapistNames[therapist],
        session: opt.value,
        sessionName: opt.dataset.name,
        duration: opt.dataset.duration,
        fee: feeLabel(opt.dataset.price),
        meet: selectedMeet(),
        date: dateSelect.value,
        time: selectedTime(),
        notes: notesInput.value.trim()
      };
      Site.storage.set('mend-booking', booking);
      renderResult(booking);
      bookStatus.textContent = 'Request saved on this device. We reply within two working days.';
      Site.toast('Booking request sent: ' + booking.reference);
      bookResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    var params = new URLSearchParams(window.location.search);
    var preset = params.get('therapist');
    if (preset && therapistNames[preset]) therapistSelect.value = preset;
    updateBook();
    var saved = Site.storage.get('mend-booking', null);
    if (saved && saved.reference) renderResult(saved);
  }
})();
