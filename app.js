(function () {
  var DATA = window.HYLAN_DATA;
  if (!DATA) return;

  var state = {
    filter: "all",
    query: "",
    activeEpisodeId: null
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 1800);
  }

  function copyText(text, btn) {
    var onDone = function () {
      showToast("已复制到剪贴板 ✓");
      if (btn) {
        var orig = btn.getAttribute("data-orig") || btn.textContent;
        btn.setAttribute("data-orig", orig);
        btn.textContent = "已复制 ✓";
        btn.classList.add("copied");
        setTimeout(function () {
          btn.textContent = orig;
          btn.classList.remove("copied");
        }, 1600);
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(function () {
        fallbackCopy(text, onDone);
      });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, cb) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      cb();
    } finally {
      document.body.removeChild(ta);
    }
  }

  function renderHero() {
    var total = DATA.episodes.length;
    document.getElementById("hero-count-pill").textContent = "持续更新 · 已收录 " + total + " 期";
    document.getElementById("hero-latest-v").textContent = DATA.site.latestLabel;
    document.getElementById("hero-range-v").textContent = DATA.site.rangeLabel + " 共 " + total + " 期";

    var latestEp = DATA.episodes[0];
    var navCta = document.getElementById("nav-latest-btn");
    var heroLatestBtn = document.getElementById("hero-latest-btn");
    if (latestEp) {
      navCta.textContent = "最新" + latestEp.num;
      navCta.setAttribute("data-open-ep", latestEp.id);
      heroLatestBtn.textContent = "最新" + latestEp.num + "SU 全自动效果图 Skill →";
      heroLatestBtn.setAttribute("data-open-ep", latestEp.id);
    }
  }

  function renderFlagship() {
    var f = DATA.flagship;
    var pointsHtml = f.points
      .map(function (p) {
        return (
          '<div class="flag-pt">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 5 5L20 7"/></svg>' +
          "<span><b>" + esc(p.bold) + "</b>：" + esc(p.text) + "</span>" +
          "</div>"
        );
      })
      .join("");

    var metricsHtml = f.metrics
      .map(function (m) {
        return (
          '<div class="metric">' +
          '<span class="metric-k">' + esc(m.k) + "</span>" +
          '<span class="metric-v ' + esc(m.tone) + '">' + esc(m.v) + "</span>" +
          '<span class="metric-note">' + esc(m.note) + "</span>" +
          "</div>"
        );
      })
      .join("");

    document.getElementById("flagship-mount").innerHTML =
      '<div class="flag-inner">' +
        '<div class="flag-top">' +
          '<div class="flag-brand">' +
            '<span class="monogram">' + esc(f.monogram) + "</span>" +
            '<span class="flag-name">' + esc(f.name) + "</span>" +
            '<span class="badge-hot">' + esc(f.badge) + "</span>" +
          "</div>" +
          '<span class="flag-cap">' + esc(f.caption) + "</span>" +
        "</div>" +
        '<div class="flag-body">' +
          '<div class="flag-left">' +
            "<div>" +
              '<h3 class="flag-title">' + esc(f.headline) + "</h3>" +
              '<div class="flag-list">' + pointsHtml + "</div>" +
            "</div>" +
            '<div style="display:flex;flex-direction:column;gap:8px">' +
              '<a class="cta-gold" href="' + esc(f.url) + '" target="_blank" rel="noopener noreferrer">' +
                '<span><span class="cta-sub">' + esc(f.ctaSub) + "</span>" + esc(f.ctaText) + "</span>" +
                "<span>→</span>" +
              "</a>" +
              '<div class="url-bar ivory">' +
                '<a class="url-link" href="' + esc(f.url) + '" target="_blank" rel="noopener noreferrer">' + esc(f.url) + "</a>" +
                '<button type="button" class="copy-btn" data-copy="' + esc(f.url) + '">复制链接</button>' +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="metrics" aria-label="核心优惠亮点">' + metricsHtml + "</div>" +
        "</div>" +
      "</div>";
  }

  function platformIconSvg(name) {
    if (name === "cloud") {
      return '<svg class="ico" viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>';
    }
    return '<svg class="ico" viewBox="0 0 24 24"><path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>';
  }

  function renderPlatforms() {
    var html = DATA.platforms
      .map(function (p) {
        var linksHtml = p.links
          .map(function (l) {
            return (
              '<div class="url-row">' +
                '<div class="url-label"><span>' + esc(l.label) + '</span><span class="url-tag">' + esc(l.tag) + "</span></div>" +
                '<div class="url-bar">' +
                  '<a class="url-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.url) + "</a>" +
                  '<button type="button" class="copy-btn" data-copy="' + esc(l.url) + '">复制</button>' +
                "</div>" +
              "</div>"
            );
          })
          .join("");

        return (
          '<article class="plat-card">' +
            '<div class="plat-title-wrap">' +
              '<span class="plat-mark ' + esc(p.tone) + '">' + platformIconSvg(p.icon) + "</span>" +
              "<div>" +
                '<h3 class="plat-title">' + esc(p.name) + "</h3>" +
                '<p class="plat-desc">' + esc(p.desc) + "</p>" +
              "</div>" +
            "</div>" +
            linksHtml +
          "</article>"
        );
      })
      .join("");

    document.getElementById("platforms-mount").innerHTML = html;
  }

  function renderFilters() {
    var total = DATA.episodes.length;
    var html = DATA.categories
      .map(function (c) {
        var label = c.id === "all" ? c.label + " " + total + " 期" : c.label;
        var active = state.filter === c.id ? " active" : "";
        return (
          '<button type="button" class="ftab' + active + '" data-filter="' + esc(c.id) + '">' +
          esc(label) +
          "</button>"
        );
      })
      .join("");

    document.getElementById("filters-mount").innerHTML = html;
  }

  function matchesEpisode(ep) {
    if (state.filter !== "all" && ep.cats.indexOf(state.filter) === -1) {
      return false;
    }
    if (!state.query) return true;
    var q = state.query.toLowerCase();
    var hay = [
      ep.num,
      ep.title,
      ep.shortDesc,
      ep.catLabel,
      ep.summary,
      (ep.chips || []).join(" ")
    ]
      .join(" ")
      .toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function renderEpisodes() {
    var list = DATA.episodes.filter(matchesEpisode);
    var mount = document.getElementById("episodes-mount");

    if (!list.length) {
      mount.innerHTML =
        '<div class="empty-state">没有找到匹配的期数，试试换一个关键词（如「可灵」「SU」「HappyWan」「SenseNova」）。</div>';
      return;
    }

    mount.innerHTML = list
      .map(function (ep) {
        var chipsHtml = (ep.chips || [])
          .map(function (c) {
            return '<span class="chip">' + esc(c) + "</span>";
          })
          .join("");

        return (
          '<article class="ep-card" tabindex="0" role="button" data-open-ep="' + esc(ep.id) + '">' +
            "<div>" +
              '<div class="ep-top">' +
                '<div class="ep-badges">' +
                  '<span class="ep-num">' + esc(ep.num) + "</span>" +
                  (ep.isNew ? '<span class="ep-new">NEW</span>' : "") +
                "</div>" +
                '<span class="ep-cat cat-' + esc(ep.catTone) + '">' + esc(ep.catLabel) + "</span>" +
              "</div>" +
              '<h3 class="ep-title">' + esc(ep.title) + "</h3>" +
              '<p class="ep-desc">' + esc(ep.shortDesc) + "</p>" +
            "</div>" +
            '<div class="ep-foot">' +
              '<div class="ep-chips">' + chipsHtml + "</div>" +
              '<span class="ep-go">查看完整资料 →</span>' +
            "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function openEpisode(epId, pushHash) {
    var idx = -1;
    for (var i = 0; i < DATA.episodes.length; i++) {
      if (DATA.episodes[i].id === epId) {
        idx = i;
        break;
      }
    }
    if (idx === -1) return;

    var ep = DATA.episodes[idx];
    state.activeEpisodeId = ep.id;

    if (pushHash !== false && window.location.hash !== "#" + ep.id) {
      try {
        history.replaceState(null, "", "#" + ep.id);
      } catch (e) {
        window.location.hash = ep.id;
      }
    }

    document.getElementById("modal-meta").innerHTML =
      '<span class="ep-num">' + esc(ep.num) + "</span>" +
      (ep.isNew ? '<span class="ep-new">NEW</span>' : "") +
      '<span class="ep-cat cat-' + esc(ep.catTone) + '">' + esc(ep.catLabel) + "</span>";
    document.getElementById("modal-title").textContent = ep.title;

    var sections = [];

    // Summary & highlights
    var hlHtml = "";
    if (ep.highlights && ep.highlights.length) {
      hlHtml =
        "<ul>" +
        ep.highlights
          .map(function (h) {
            return "<li><b>" + esc(h.bold) + "</b>：" + esc(h.text) + "</li>";
          })
          .join("") +
        "</ul>";
    }
    sections.push(
      '<div class="callout info">' +
        "<h4>📌 本期导读 &amp; 核心拆解</h4>" +
        "<p>" + esc(ep.summary) + "</p>" +
        hlHtml +
      "</div>"
    );

    // Resources
    var resHtml = (ep.resources || [])
      .map(function (r) {
        var urlsHtml = (r.urls || [])
          .map(function (u) {
            return (
              '<div class="url-bar">' +
                '<a class="url-link" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(u) + "</a>" +
                '<button type="button" class="copy-btn" data-copy="' + esc(u) + '">复制</button>' +
              "</div>"
            );
          })
          .join("");

        var noteHtml = r.note ? '<span class="res-note">' + esc(r.note) + "</span>" : "";

        return (
          '<div class="res-item">' +
            '<div class="res-name">' + esc(r.name) + "</div>" +
            '<div class="res-desc">' + esc(r.desc) + "</div>" +
            urlsHtml +
            noteHtml +
          "</div>"
        );
      })
      .join("");

    sections.push(
      "<div>" +
        '<h3 class="modal-sec-title">📦 本期资源汇总（点击直达或一键复制）</h3>' +
        '<div class="res-list">' + resHtml + "</div>" +
      "</div>"
    );

    // Steps (optional)
    if (ep.steps && ep.steps.length) {
      var stepsHtml = ep.steps
        .map(function (s) {
          return "<li><b>" + esc(s.bold) + "</b>：" + esc(s.text) + "</li>";
        })
        .join("");
      sections.push(
        "<div>" +
          '<h3 class="modal-sec-title">🛠️ ' + esc(ep.stepsTitle || "实操步骤") + "</h3>" +
          '<ol class="steps-list">' + stepsHtml + "</ol>" +
        "</div>"
      );
    }

    // Tips (optional)
    if (ep.tips && ep.tips.length) {
      var tipsHtml =
        "<ul>" +
        ep.tips
          .map(function (t) {
            return "<li>" + esc(t) + "</li>";
          })
          .join("") +
        "</ul>";
      sections.push(
        '<div class="callout tip">' +
          "<h4>💡 实测使用提示</h4>" +
          tipsHtml +
        "</div>"
      );
    }

    var modalBody = document.getElementById("modal-body");
    modalBody.innerHTML = sections.join("");
    modalBody.scrollTop = 0;

    // Prev / Next buttons
    var prevBtn = document.getElementById("modal-prev");
    var nextBtn = document.getElementById("modal-next");
    if (idx > 0) {
      prevBtn.disabled = false;
      prevBtn.textContent = "← 上一期 " + DATA.episodes[idx - 1].num;
      prevBtn.setAttribute("data-open-ep", DATA.episodes[idx - 1].id);
    } else {
      prevBtn.disabled = true;
      prevBtn.textContent = "已是最新一期";
      prevBtn.removeAttribute("data-open-ep");
    }

    if (idx < DATA.episodes.length - 1) {
      nextBtn.disabled = false;
      nextBtn.textContent = "下一期 " + DATA.episodes[idx + 1].num + " →";
      nextBtn.setAttribute("data-open-ep", DATA.episodes[idx + 1].id);
    } else {
      nextBtn.disabled = true;
      nextBtn.textContent = "已是最早一期";
      nextBtn.removeAttribute("data-open-ep");
    }

    var backdrop = document.getElementById("modal-backdrop");
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    var backdrop = document.getElementById("modal-backdrop");
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
    state.activeEpisodeId = null;
    if (window.location.hash && window.location.hash.indexOf("#ep") === 0) {
      try {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      } catch (e) {}
    }
  }

  function checkHash() {
    var hash = (window.location.hash || "").replace(/^#/, "");
    if (hash && hash.indexOf("ep") === 0) {
      openEpisode(hash, false);
    }
  }

  // Event delegation
  document.addEventListener("click", function (e) {
    var copyBtn = e.target.closest(".copy-btn[data-copy]");
    if (copyBtn) {
      e.preventDefault();
      e.stopPropagation();
      copyText(copyBtn.getAttribute("data-copy"), copyBtn);
      return;
    }

    var filterBtn = e.target.closest(".ftab[data-filter]");
    if (filterBtn) {
      state.filter = filterBtn.getAttribute("data-filter");
      renderFilters();
      renderEpisodes();
      return;
    }

    var openBtn = e.target.closest("[data-open-ep]");
    if (openBtn && !openBtn.disabled) {
      e.preventDefault();
      openEpisode(openBtn.getAttribute("data-open-ep"), true);
      return;
    }

    if (e.target.id === "modal-backdrop" || e.target.closest("#modal-close")) {
      closeModal();
      return;
    }

    if (e.target.closest("#modal-share")) {
      var shareUrl = window.location.href;
      copyText(shareUrl, e.target.closest("#modal-share"));
      return;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && state.activeEpisodeId) {
      closeModal();
    }
    if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.hasAttribute("data-open-ep")) {
      e.preventDefault();
      openEpisode(document.activeElement.getAttribute("data-open-ep"), true);
    }
  });

  var searchInput = document.getElementById("ep-search");
  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      state.query = (e.target.value || "").trim();
      renderEpisodes();
    });
  }

  window.addEventListener("hashchange", checkHash);

  // Boot
  renderHero();
  renderFlagship();
  renderPlatforms();
  renderFilters();
  renderEpisodes();
  checkHash();
})();
