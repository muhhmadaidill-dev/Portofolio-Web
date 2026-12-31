/*
 * Interaksi sisi klien untuk portofolio editorial.
 * Tanpa ketergantungan eksternal; setiap kontrol memiliki perilaku nyata (R-26).
 */

(function () {
  'use strict';

  var state = {
    category: 'semua',
    query: '',
    projects: [],
    filtered: [],
    activeProjectIndex: -1,
    lastTrigger: null,
    draftText: ''
  };

  function el(id) {
    return document.getElementById(id);
  }

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(value) {
    return String(value || '').toLowerCase().trim();
  }

  /* 1. Theme Toggle (R-21 & R-34) */
  function initTheme() {
    var toggle = el('theme-toggle');
    var label = el('theme-toggle-label');
    if (!toggle || !label) return;

    function syncButton(theme) {
      var isDark = theme === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.setAttribute(
        'aria-label',
        isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
      );
      label.textContent = isDark ? 'Terang' : 'Gelap';
    }

    var current = document.documentElement.getAttribute('data-theme') || 'light';
    syncButton(current);

    toggle.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch (err) {
        // Penyimpanan lokal opsional pada mode privat.
      }
      syncButton(next);
    });
  }

  /* 2. Mobile Navigation Drawer (R-03, R-26, R-32) */
  function initMobileNav() {
    var openBtn = el('menu-toggle');
    var closeBtn = el('menu-close');
    var drawer = el('mobile-nav');
    if (!openBtn || !closeBtn || !drawer) return;

    var lastFocused = null;
    var panel = drawer.querySelector('.mobile-drawer-panel');
    var navLinks = drawer.querySelectorAll('.mobile-nav-link');

    function getFocusable() {
      return panel.querySelectorAll('a[href], button:not([disabled])');
    }

    function openDrawer() {
      lastFocused = document.activeElement;
      drawer.hidden = false;
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeDrawer(restoreFocus) {
      if (drawer.hidden) return;
      drawer.hidden = true;
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (restoreFocus !== false && lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    openBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', function () {
      closeDrawer(true);
    });

    drawer.addEventListener('click', function (event) {
      if (event.target === drawer) {
        closeDrawer(true);
      }
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeDrawer(false);
      });
    });

    drawer.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeDrawer(true);
        return;
      }
      if (event.key === 'Tab') {
        var focusable = Array.prototype.slice.call(getFocusable());
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 960 && !drawer.hidden) {
        closeDrawer(false);
      }
    });
  }

  /* 3. Bind Profile & Static Lists */
  function bindProfile(profile) {
    if (!profile) return;
    document.title = profile.wordmark + ' | Portofolio ' + profile.role;

    document.querySelectorAll('[data-bind]').forEach(function (node) {
      var path = node.getAttribute('data-bind').split('.');
      if (path[0] === 'profile' && profile[path[1]]) {
        node.textContent = profile[path[1]];
      }
    });

    var emailLink = el('contact-email-link');
    if (emailLink && profile.email) {
      emailLink.href = 'mailto:' + profile.email;
      emailLink.textContent = profile.email;
    }

    var socialList = el('social-links-list');
    if (socialList && Array.isArray(profile.socials)) {
      socialList.innerHTML = profile.socials
        .map(function (item) {
          if (item.url && /^https?:\/\//i.test(item.url)) {
            return (
              '<li>' +
              '<span>' + escapeHtml(item.label) + '</span>' +
              '<a class="social-link" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' +
              'Kunjungi ' + escapeHtml(item.label) +
              '</a>' +
              '</li>'
            );
          }
          return (
            '<li>' +
            '<span>' + escapeHtml(item.label) + '</span>' +
            '<span class="social-status">' + escapeHtml(item.placeholder) + ' (Belum ditautkan)</span>' +
            '</li>'
          );
        })
        .join('');
    }
  }

  function renderCapabilities(items) {
    var list = el('capabilities-list');
    if (!list || !Array.isArray(items)) return;

    list.innerHTML = items
      .map(function (item, idx) {
        var bullets = (item.deliverables || [])
          .map(function (line) {
            return '<li>' + escapeHtml(line) + '</li>';
          })
          .join('');
        var isOpen = idx === 0 ? ' open' : '';
        return (
          '<details class="cap-item"' + isOpen + '>' +
          '<summary class="cap-summary">' +
          '<span class="cap-num">' + escapeHtml(item.index) + '</span>' +
          '<span class="cap-title">' + escapeHtml(item.title) + '</span>' +
          '<span class="cap-toggle-icon" aria-hidden="true">' + (idx === 0 ? '-' : '+') + '</span>' +
          '</summary>' +
          '<div class="cap-body">' +
          '<p>' + escapeHtml(item.description) + '</p>' +
          '<ul class="cap-deliverables">' + bullets + '</ul>' +
          '</div>' +
          '</details>'
        );
      })
      .join('');

    list.querySelectorAll('.cap-item').forEach(function (details) {
      details.addEventListener('toggle', function () {
        var icon = details.querySelector('.cap-toggle-icon');
        if (icon) {
          icon.textContent = details.open ? '-' : '+';
        }
      });
    });
  }

  function renderExperience(items) {
    var list = el('experience-list');
    if (!list || !Array.isArray(items)) return;

    list.innerHTML = items
      .map(function (item) {
        return (
          '<li class="ledger-row">' +
          '<span class="ledger-period">' + escapeHtml(item.period) + '</span>' +
          '<span class="ledger-role">' + escapeHtml(item.role) + '</span>' +
          '<span class="ledger-org">' + escapeHtml(item.organization) + '</span>' +
          '<p class="ledger-desc">' + escapeHtml(item.description) + '</p>' +
          '</li>'
        );
      })
      .join('');
  }

  /* 4. Works Showcase with Filter, Search & All 3 UI States (R-14, R-26, R-27) */
  function setWorksVisibility(mode) {
    el('works-loading').hidden = mode !== 'loading';
    el('works-error').hidden = mode !== 'error';
    el('works-empty').hidden = mode !== 'empty';
    el('works-container').hidden = mode !== 'ready';
  }

  function buildProjectMarkup(project, variant, indexInFiltered) {
    var ratioClass = variant === 'featured' ? '16 / 10' : (variant === 'compact' ? '16 / 10' : '3 / 2');
    var stackHtml = (project.stack || [])
      .map(function (tech) {
        return '<li>' + escapeHtml(tech) + '</li>';
      })
      .join('');

    return (
      '<article class="project-item project-item--' + variant + '">' +
      '<div class="project-media-wrap">' +
      '<img src="' + escapeHtml(project.image) + '" ' +
      'alt="' + escapeHtml(project.imageAlt) + '" ' +
      'width="' + escapeHtml(project.imageWidth) + '" ' +
      'height="' + escapeHtml(project.imageHeight) + '" ' +
      'style="aspect-ratio: ' + ratioClass + ';" ' +
      'loading="lazy" decoding="async">' +
      '</div>' +
      '<div class="project-info">' +
      '<div class="project-meta-row">' +
      '<span class="project-index">PROYEK ' + escapeHtml(project.index) + '</span>' +
      '<span>' + escapeHtml(project.categoryLabel) + ' / ' + escapeHtml(project.year) + '</span>' +
      '</div>' +
      '<h3 class="project-title">' + escapeHtml(project.title) + '</h3>' +
      '<p class="project-summary">' + escapeHtml(project.summary) + '</p>' +
      '<ul class="project-stack" aria-label="Teknologi utama">' + stackHtml + '</ul>' +
      '<button type="button" class="btn btn-secondary btn-sm js-open-case" data-project-index="' + indexInFiltered + '">' +
      'Baca studi kasus' +
      '</button>' +
      '</div>' +
      '</article>'
    );
  }

  function renderFilteredProjects() {
    var container = el('works-container');
    var countEl = el('works-count');
    var queryNorm = normalizeText(state.query);

    state.filtered = state.projects.filter(function (item) {
      var matchCategory = state.category === 'semua' || item.category === state.category;
      if (!matchCategory) return false;
      if (!queryNorm) return true;
      var haystack = [
        item.title,
        item.summary,
        item.categoryLabel,
        item.role,
        item.client
      ]
        .concat(item.stack || [])
        .join(' ')
        .toLowerCase();
      return haystack.indexOf(queryNorm) !== -1;
    });

    if (state.filtered.length === 0) {
      var reasonParts = [];
      if (state.category !== 'semua') {
        reasonParts.push('kategori "' + state.category.replace('-', ' ') + '"');
      }
      if (queryNorm) {
        reasonParts.push('kata kunci "' + state.query.trim() + '"');
      }
      el('works-empty-reason').textContent =
        'Tidak ditemukan proyek untuk ' + (reasonParts.join(' dan ') || 'kriteria saat ini') + '.';
      countEl.textContent = 'Menampilkan 0 dari ' + state.projects.length + ' proyek.';
      setWorksVisibility('empty');
      return;
    }

    countEl.textContent =
      'Menampilkan ' + state.filtered.length + ' dari ' + state.projects.length + ' proyek.';

    var html = '';
    if (state.filtered.length >= 4 && state.category === 'semua' && !queryNorm) {
      // Komposisi asimetris penuh (R-14 & RHYTHM 3)
      html += buildProjectMarkup(state.filtered[0], 'featured', 0);
      html += '<div class="works-pair">';
      html += buildProjectMarkup(state.filtered[1], 'standard', 1);
      html += buildProjectMarkup(state.filtered[2], 'standard', 2);
      html += '</div>';
      for (var i = 3; i < state.filtered.length; i++) {
        html += buildProjectMarkup(state.filtered[i], 'compact', i);
      }
    } else if (state.filtered.length === 1) {
      html += buildProjectMarkup(state.filtered[0], 'featured', 0);
    } else if (state.filtered.length === 2) {
      html += '<div class="works-pair">';
      html += buildProjectMarkup(state.filtered[0], 'standard', 0);
      html += buildProjectMarkup(state.filtered[1], 'standard', 1);
      html += '</div>';
    } else {
      html += buildProjectMarkup(state.filtered[0], 'featured', 0);
      html += '<div class="works-pair">';
      for (var j = 1; j < state.filtered.length; j++) {
        html += buildProjectMarkup(state.filtered[j], 'standard', j);
      }
      html += '</div>';
    }

    container.innerHTML = html;
    setWorksVisibility('ready');
  }

  function loadPortfolioData(simulateLoading) {
    if (simulateLoading) {
      setWorksVisibility('loading');
      el('works-count').textContent = 'Memuat ulang data proyek...';
    }

    var executeLoad = function () {
      try {
        var data = window.PORTFOLIO_DATA;
        if (!data || !Array.isArray(data.projects)) {
          throw new Error('Objek PORTFOLIO_DATA.projects tidak ditemukan.');
        }
        state.projects = data.projects;
        bindProfile(data.profile);
        renderCapabilities(data.capabilities);
        renderExperience(data.experience);
        renderFilteredProjects();
      } catch (err) {
        el('works-error-message').textContent =
          'Gagal membaca data portofolio (' + err.message + '). Pastikan js/projects-data.js tersedia lalu coba muat ulang.';
        el('works-count').textContent = 'Terjadi gangguan saat memuat data.';
        setWorksVisibility('error');
      }
    };

    if (simulateLoading) {
      window.setTimeout(executeLoad, 320);
    } else {
      executeLoad();
    }
  }

  function initWorksControls() {
    var filtersWrap = el('project-filters');
    var searchInput = el('project-search');
    var clearBtn = el('search-clear');
    var resetBtn = el('works-reset');
    var retryBtn = el('works-retry');
    var container = el('works-container');

    if (filtersWrap) {
      filtersWrap.addEventListener('click', function (event) {
        var btn = event.target.closest('.filter-btn');
        if (!btn) return;
        state.category = btn.getAttribute('data-filter') || 'semua';
        filtersWrap.querySelectorAll('.filter-btn').forEach(function (item) {
          var active = item === btn;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', String(active));
        });
        renderFilteredProjects();
      });
    }

    if (searchInput && clearBtn) {
      searchInput.addEventListener('input', function () {
        state.query = searchInput.value;
        clearBtn.hidden = searchInput.value.length === 0;
        renderFilteredProjects();
      });

      clearBtn.addEventListener('click', function () {
        searchInput.value = '';
        state.query = '';
        clearBtn.hidden = true;
        renderFilteredProjects();
        searchInput.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.category = 'semua';
        state.query = '';
        if (searchInput) searchInput.value = '';
        if (clearBtn) clearBtn.hidden = true;
        if (filtersWrap) {
          filtersWrap.querySelectorAll('.filter-btn').forEach(function (item) {
            var isAll = item.getAttribute('data-filter') === 'semua';
            item.classList.toggle('is-active', isAll);
            item.setAttribute('aria-pressed', String(isAll));
          });
        }
        renderFilteredProjects();
        if (searchInput) searchInput.focus();
      });
    }

    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        loadPortfolioData(true);
      });
    }

    if (container) {
      container.addEventListener('click', function (event) {
        var btn = event.target.closest('.js-open-case');
        if (!btn) return;
        var idx = Number(btn.getAttribute('data-project-index'));
        openCaseDialog(idx, btn);
      });
    }
  }

  /* 5. Native Accessible Case Study Dialog (R-26, R-32) */
  function fillCaseDialog(idx) {
    var project = state.filtered[idx];
    if (!project) return;
    state.activeProjectIndex = idx;

    el('dialog-index').textContent = 'STUDI KASUS ' + project.index + ' / ' + project.categoryLabel;
    el('dialog-title').textContent = project.title;

    var img = el('dialog-image');
    img.src = project.image;
    img.alt = project.imageAlt;
    img.width = project.imageWidth;
    img.height = project.imageHeight;

    el('dialog-meta').innerHTML =
      '<div><dt>Peran</dt><dd>' + escapeHtml(project.role) + '</dd></div>' +
      '<div><dt>Organisasi</dt><dd>' + escapeHtml(project.client) + '</dd></div>' +
      '<div><dt>Tahun</dt><dd>' + escapeHtml(project.year) + '</dd></div>' +
      '<div><dt>Teknologi</dt><dd>' + escapeHtml((project.stack || []).join(', ')) + '</dd></div>';

    el('dialog-problem').textContent = project.problem;
    el('dialog-approach').textContent = project.approach;
    el('dialog-deliverables').innerHTML = (project.deliverables || [])
      .map(function (line) {
        return '<li>' + escapeHtml(line) + '</li>';
      })
      .join('');

    var linksEl = el('dialog-links');
    var linkItems = [];
    if (project.liveUrl && /^https?:\/\//i.test(project.liveUrl)) {
      linkItems.push('<a class="social-link" href="' + escapeHtml(project.liveUrl) + '" target="_blank" rel="noopener noreferrer">' + (project.category === 'android' ? 'Unduh APK' : 'Buka situs') + '</a>');
    }
    if (project.repoUrl && /^https?:\/\//i.test(project.repoUrl)) {
      linkItems.push('<a class="social-link" href="' + escapeHtml(project.repoUrl) + '" target="_blank" rel="noopener noreferrer">Lihat repositori</a>');
    }
    linksEl.innerHTML = linkItems.length
      ? linkItems.join(' / ')
      : 'Belum ada tautan untuk proyek ini.';

    var multiple = state.filtered.length > 1;
    el('dialog-prev').disabled = !multiple;
    el('dialog-next').disabled = !multiple;
  }

  function openCaseDialog(idx, trigger) {
    var dialog = el('case-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') return;
    state.lastTrigger = trigger || document.activeElement;
    fillCaseDialog(idx);
    dialog.showModal();
    el('dialog-close').focus();
  }

  function initDialog() {
    var dialog = el('case-dialog');
    if (!dialog) return;

    el('dialog-close').addEventListener('click', function () {
      dialog.close();
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener('close', function () {
      if (state.lastTrigger && typeof state.lastTrigger.focus === 'function') {
        state.lastTrigger.focus();
      }
    });

    el('dialog-prev').addEventListener('click', function () {
      if (state.filtered.length <= 1) return;
      var nextIdx = (state.activeProjectIndex - 1 + state.filtered.length) % state.filtered.length;
      fillCaseDialog(nextIdx);
      dialog.scrollTop = 0;
    });

    el('dialog-next').addEventListener('click', function () {
      if (state.filtered.length <= 1) return;
      var nextIdx = (state.activeProjectIndex + 1) % state.filtered.length;
      fillCaseDialog(nextIdx);
      dialog.scrollTop = 0;
    });
  }

  /* 6. Copy to Clipboard Helper */
  function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(value);
    }
    return new Promise(function (resolve, reject) {
      try {
        var area = document.createElement('textarea');
        area.value = value;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.focus();
        area.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(area);
        if (ok) resolve();
        else reject(new Error('execCommand gagal'));
      } catch (err) {
        reject(err);
      }
    });
  }

  function initCopyEmail() {
    var btn = el('copy-email-btn');
    var label = el('copy-email-text');
    var feedback = el('copy-feedback');
    if (!btn || !label || !feedback) return;

    btn.addEventListener('click', function () {
      var email = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.profile && window.PORTFOLIO_DATA.profile.email) || 'email@domainanda.com';
      copyText(email)
        .then(function () {
          label.textContent = 'Tersalin';
          feedback.textContent = 'Alamat email ' + email + ' berhasil disalin ke papan klip.';
          window.setTimeout(function () {
            label.textContent = 'Salin email';
          }, 2600);
        })
        .catch(function () {
          feedback.textContent = 'Tidak dapat menyalin otomatis. Salin manual: ' + email;
        });
    });
  }

  /* 7. Contact Form Validation & Honest Mailto Draft Composer (R-26, C-4) */
  function initContactForm() {
    var form = el('contact-form');
    var successBox = el('form-success');
    var successDetail = el('form-success-detail');
    var mailtoLink = el('mailto-launch');
    var copyDraftBtn = el('copy-draft-btn');
    var draftFeedback = el('draft-copy-feedback');
    if (!form) return;

    var fields = [
      { id: 'sender-name', errorId: 'error-name', label: 'Nama lengkap' },
      { id: 'sender-email', errorId: 'error-email', label: 'Alamat email' },
      { id: 'sender-topic', errorId: 'error-topic', label: 'Kebutuhan' },
      { id: 'sender-message', errorId: 'error-message', label: 'Ringkasan pesan' }
    ];

    function setFieldError(input, errorNode, message) {
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        errorNode.textContent = 'Perlu diperbaiki: ' + message;
        errorNode.hidden = false;
      } else {
        input.removeAttribute('aria-invalid');
        errorNode.textContent = '';
        errorNode.hidden = true;
      }
    }

    function validateField(field) {
      var input = el(field.id);
      var errorNode = el(field.errorId);
      var val = input.value.trim();

      if (!val) {
        setFieldError(input, errorNode, field.label + ' wajib diisi.');
        return false;
      }
      if (field.id === 'sender-email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        setFieldError(input, errorNode, 'Masukkan format alamat email yang valid (contoh: nama@domain.com).');
        return false;
      }
      if (field.id === 'sender-message' && val.length < 15) {
        setFieldError(input, errorNode, 'Ringkasan pesan minimal 15 karakter agar konteksnya jelas.');
        return false;
      }
      setFieldError(input, errorNode, '');
      return true;
    }

    fields.forEach(function (field) {
      var input = el(field.id);
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });
      input.addEventListener('change', function () {
        if (input.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });
    });

    form.addEventListener('reset', function () {
      window.setTimeout(function () {
        fields.forEach(function (field) {
          setFieldError(el(field.id), el(field.errorId), '');
        });
        successBox.hidden = true;
        draftFeedback.textContent = '';
      }, 0);
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var firstInvalid = null;
      var allValid = true;

      fields.forEach(function (field) {
        var ok = validateField(field);
        if (!ok && !firstInvalid) {
          firstInvalid = el(field.id);
        }
        if (!ok) allValid = false;
      });

      if (!allValid) {
        successBox.hidden = true;
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var targetEmail =
        (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.profile && window.PORTFOLIO_DATA.profile.email) ||
        'email@domainanda.com';
      var name = el('sender-name').value.trim();
      var senderEmail = el('sender-email').value.trim();
      var topic = el('sender-topic').value.trim();
      var message = el('sender-message').value.trim();

      var subject = '[' + topic + '] dari ' + name;
      var body =
        'Halo,\n\n' +
        message +
        '\n\nPengirim: ' + name +
        '\nEmail balasan: ' + senderEmail +
        '\nTopik: ' + topic;

      state.draftText = 'Kepada: ' + targetEmail + '\nSubjek: ' + subject + '\n\n' + body;
      mailtoLink.href =
        'mailto:' + targetEmail +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      successDetail.textContent =
        'Pesan tidak dikirim ke server karena situs ini masih statis. Gunakan tombol di bawah untuk membuka draf email ke ' +
        targetEmail + ' atau salin teksnya.';
      draftFeedback.textContent = '';
      successBox.hidden = false;
      mailtoLink.focus();
    });

    if (copyDraftBtn) {
      copyDraftBtn.addEventListener('click', function () {
        if (!state.draftText) return;
        copyText(state.draftText)
          .then(function () {
            draftFeedback.textContent = 'Isi draf pesan berhasil disalin ke papan klip.';
          })
          .catch(function () {
            draftFeedback.textContent = 'Tidak dapat menyalin otomatis. Gunakan tombol Buka di aplikasi email.';
          });
      });
    }
  }

  /* 8. Scroll Reveal & Active Nav Highlight (MOTION 2) */
  function initObservers() {
    document.documentElement.classList.add('js');
    var reveals = document.querySelectorAll('.reveal');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach(function (node) {
        node.classList.add('is-visible');
      });
    } else {
      var revealObs = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.02, rootMargin: '0px 0px 40px 0px' }
      );
      reveals.forEach(function (node) {
        if (node.getBoundingClientRect().top <= window.innerHeight + 40) {
          node.classList.add('is-visible');
        } else {
          revealObs.observe(node);
        }
      });
    }

    var navLinks = document.querySelectorAll('.site-nav .nav-link');
    var sections = document.querySelectorAll('main section');
    if ('IntersectionObserver' in window && sections.length) {
      var navObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var id = '#' + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle('is-current', link.getAttribute('href') === id);
            });
          });
        },
        { rootMargin: '-30% 0px -55% 0px' }
      );
      sections.forEach(function (section) {
        navObs.observe(section);
      });
    }
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', function () {
    var yearEl = el('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initTheme();
    initMobileNav();
    initWorksControls();
    initDialog();
    initCopyEmail();
    initContactForm();
    loadPortfolioData(false);
    initObservers();
  });
})();
