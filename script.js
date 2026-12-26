/* ==========================================================================
   SANJANA ANGADI · DAA Learning Portfolio (Plain JavaScript)
   Handles navigation, dropdown, scroll reveal, active section tracking,
   card rendering, detail modal, C++ syntax highlighting, and code copy.
   ========================================================================== */

(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) return;

  var theoryTopics = data.theoryTopics || [];
  var labExperiments = data.labExperiments || [];

  /* -------------------- Helpers -------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Lightweight C++ syntax highlighter using CSS token classes from styles.css
  function highlightCpp(code) {
    var escaped = escapeHtml(code);
    var tokenRegex =
      /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|^\s*#\s*[a-zA-Z_]+(?:\s+&lt;[^&]+&gt;)?|\b(?:int|long|double|float|char|bool|void|size_t|string|vector|const|auto|unsigned)\b|\b(?:include|using|namespace|return|if|else|for|while|do|break|continue|true|false|new|delete|struct|class|static_cast)\b|\b\d+(?:\.\d+)?\b)/gm;

    return escaped.replace(tokenRegex, function (match) {
      if (match.indexOf("//") === 0 || match.indexOf("/*") === 0) {
        return '<span class="tok-com">' + match + "</span>";
      }
      if (match.charAt(0) === '"') {
        return '<span class="tok-str">' + match + "</span>";
      }
      if (match.trim().charAt(0) === "#") {
        return '<span class="tok-pp">' + match + "</span>";
      }
      if (/^\d/.test(match)) {
        return '<span class="tok-num">' + match + "</span>";
      }
      if (
        /^(int|long|double|float|char|bool|void|size_t|string|vector|const|auto|unsigned)$/.test(
          match
        )
      ) {
        return '<span class="tok-type">' + match + "</span>";
      }
      return '<span class="tok-kw">' + match + "</span>";
    });
  }

  function copyText(text, btn) {
    var markCopied = function () {
      var original = btn.textContent;
      btn.textContent = "Copied!";
      btn.classList.add("copied");
      setTimeout(function () {
        btn.textContent = original;
        btn.classList.remove("copied");
      }, 1600);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(markCopied)
        .catch(function () {
          fallbackCopy(text, markCopied);
        });
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      done();
    } catch (err) {
      // Clipboard unavailable
    }
    document.body.removeChild(ta);
  }

  /* -------------------- Render Cards -------------------- */
  function renderCards() {
    var theoryCountEl = document.getElementById("theoryCount");
    var labCountEl = document.getElementById("labCount");
    if (theoryCountEl) {
      theoryCountEl.textContent = String(theoryTopics.length).padStart(2, "0");
    }
    if (labCountEl) {
      labCountEl.textContent = String(labExperiments.length).padStart(2, "0");
    }

    var theoryGrid = document.getElementById("theoryGrid");
    if (theoryGrid) {
      theoryGrid.innerHTML = theoryTopics
        .map(function (t, i) {
          return (
            '<button type="button" class="topic-card reveal in-view" data-type="theory" data-index="' +
            i +
            '">' +
            '<div class="topic-card-top">' +
            '<span class="topic-number">' +
            escapeHtml(t.num) +
            "</span>" +
            '<span class="badge">' +
            escapeHtml(t.complexity) +
            "</span>" +
            "</div>" +
            "<h3>" +
            escapeHtml(t.title) +
            "</h3>" +
            "<p>" +
            escapeHtml(t.summary) +
            "</p>" +
            '<div class="topic-card-foot">' +
            '<span class="topic-tag">' +
            escapeHtml(t.tag) +
            "</span>" +
            '<span class="topic-open">Read Topic →</span>' +
            "</div>" +
            "</button>"
          );
        })
        .join("");
    }

    var labGrid = document.getElementById("labGrid");
    if (labGrid) {
      labGrid.innerHTML = labExperiments
        .map(function (l, i) {
          return (
            '<button type="button" class="topic-card reveal in-view" data-type="lab" data-index="' +
            i +
            '">' +
            '<div class="topic-card-top">' +
            '<span class="topic-number">' +
            escapeHtml(l.num) +
            "</span>" +
            '<span class="badge">' +
            escapeHtml(l.complexity) +
            "</span>" +
            "</div>" +
            "<h3>" +
            escapeHtml(l.title) +
            "</h3>" +
            "<p>" +
            escapeHtml(l.summary) +
            "</p>" +
            '<div class="topic-card-foot">' +
            '<span class="topic-tag">' +
            escapeHtml(l.tag) +
            "</span>" +
            '<span class="topic-open">Open Lab Report →</span>' +
            "</div>" +
            "</button>"
          );
        })
        .join("");
    }
  }

  /* -------------------- Modal Logic -------------------- */
  var modal = document.getElementById("detailModal");
  var modalKicker = document.getElementById("modalKicker");
  var modalTitle = document.getElementById("modalTitle");
  var modalMeta = document.getElementById("modalMeta");
  var modalBody = document.getElementById("modalBody");
  var modalClose = document.getElementById("modalClose");
  var modalPrev = document.getElementById("modalPrev");
  var modalNext = document.getElementById("modalNext");
  var modalProgress = document.getElementById("modalProgress");

  var activeModal = null; // { type: "theory" | "lab", index: number }
  var lastFocusedEl = null;

  function renderTheoryModalContent(item) {
    var conceptsHtml = (item.concepts || [])
      .map(function (c) {
        return "<li>" + escapeHtml(c) + "</li>";
      })
      .join("");

    var stepsHtml = (item.steps || [])
      .map(function (s) {
        return "<li>" + escapeHtml(s) + "</li>";
      })
      .join("");

    var rowsHtml = (item.complexityTable || [])
      .map(function (r) {
        return (
          "<tr><td><strong>" +
          escapeHtml(r.metric) +
          "</strong></td><td><code>" +
          escapeHtml(r.bound) +
          "</code></td><td>" +
          escapeHtml(r.note) +
          "</td></tr>"
        );
      })
      .join("");

    var takeawaysHtml = (item.takeaways || [])
      .map(function (k) {
        return "<li>" + escapeHtml(k) + "</li>";
      })
      .join("");

    return (
      '<section class="detail-block">' +
      "<h3>Overview</h3>" +
      "<p>" +
      escapeHtml(item.overview) +
      "</p>" +
      "</section>" +
      '<section class="detail-block">' +
      "<h3>Core Concepts</h3>" +
      "<ul>" +
      conceptsHtml +
      "</ul>" +
      "</section>" +
      '<section class="detail-block">' +
      "<h3>Algorithm Steps</h3>" +
      "<ol>" +
      stepsHtml +
      "</ol>" +
      "</section>" +
      '<section class="detail-block">' +
      "<h3>Worked Example</h3>" +
      '<pre class="io-box">' +
      escapeHtml(item.workedExample) +
      "</pre>" +
      "</section>" +
      '<section class="detail-block">' +
      "<h3>Complexity Analysis</h3>" +
      '<div class="table-scroll">' +
      '<table class="data-table compact">' +
      "<thead><tr><th>Case / Algorithm</th><th>Time Bound</th><th>Notes</th></tr></thead>" +
      "<tbody>" +
      rowsHtml +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</section>" +
      '<section class="detail-block">' +
      "<h3>Key Takeaways</h3>" +
      "<ul>" +
      takeawaysHtml +
      "</ul>" +
      "</section>"
    );
  }

  function renderLabModalContent(item) {
    var algoHtml = (item.algorithm || [])
      .map(function (s) {
        return "<li>" + escapeHtml(s) + "</li>";
      })
      .join("");

    var codeSectionHtml = "";
    if (item.code) {
      codeSectionHtml =
        '<section class="detail-block">' +
        "<h3>C++ Implementation</h3>" +
        '<div class="code-box">' +
        '<div class="code-toolbar">' +
        "<span>" +
        escapeHtml(item.codeFilename || "solution.cpp") +
        "</span>" +
        '<button type="button" class="copy-btn" id="copyCodeBtn">Copy Code</button>' +
        "</div>" +
        "<pre><code>" +
        highlightCpp(item.code) +
        "</code></pre>" +
        "</div>" +
        "</section>";
    } else {
      codeSectionHtml =
        '<section class="detail-block">' +
        "<h3>C++ Implementation</h3>" +
        '<p class="missing-note">' +
        "<strong>Source Note:</strong> This report references the external file <code>" +
        escapeHtml(item.externalSourceFile || "external.cpp") +
        "</code>, which was not bundled in the original uploaded folder. No unverified code has been fabricated here." +
        "</p>" +
        "</section>";
    }

    var complexityHtml = (item.complexityDetails || [])
      .map(function (c) {
        return "<li>" + escapeHtml(c) + "</li>";
      })
      .join("");

    return (
      '<section class="detail-block">' +
      "<h3>Problem Statement</h3>" +
      "<p>" +
      escapeHtml(item.problemStatement) +
      "</p>" +
      "</section>" +
      '<section class="detail-block">' +
      "<h3>Algorithm</h3>" +
      "<ol>" +
      algoHtml +
      "</ol>" +
      "</section>" +
      codeSectionHtml +
      '<section class="detail-block">' +
      "<h3>Sample Input / Output</h3>" +
      '<pre class="io-box">' +
      escapeHtml(item.sampleIO) +
      "</pre>" +
      "</section>" +
      '<section class="detail-block">' +
      "<h3>Complexity Analysis</h3>" +
      "<ul>" +
      complexityHtml +
      "</ul>" +
      "</section>" +
      '<section class="detail-block">' +
      "<h3>Result &amp; Observation</h3>" +
      "<p>" +
      escapeHtml(item.result) +
      "</p>" +
      "</section>"
    );
  }

  function openModal(type, index) {
    var list = type === "theory" ? theoryTopics : labExperiments;
    var item = list[index];
    if (!item || !modal) return;

    if (!activeModal) {
      lastFocusedEl = document.activeElement;
    }
    activeModal = { type: type, index: index };

    modalKicker.textContent =
      type === "theory"
        ? "PART A · THEORY · TOPIC " + item.num
        : "PART B · LABORATORY · " + item.num;
    modalTitle.textContent = item.title;
    modalMeta.innerHTML =
      '<span class="badge">' +
      escapeHtml(item.tag) +
      "</span>" +
      '<span class="badge">Complexity: ' +
      escapeHtml(item.complexity) +
      "</span>" +
      (item.code
        ? '<span class="badge">Inline C++ Included</span>'
        : type === "lab"
          ? '<span class="badge">External .cpp Referenced</span>'
          : "");

    modalBody.innerHTML =
      type === "theory"
        ? renderTheoryModalContent(item)
        : renderLabModalContent(item);
    modalBody.scrollTop = 0;

    var copyBtn = document.getElementById("copyCodeBtn");
    if (copyBtn && item.code) {
      copyBtn.addEventListener("click", function () {
        copyText(item.code, copyBtn);
      });
    }

    modalPrev.disabled = index <= 0;
    modalNext.disabled = index >= list.length - 1;
    modalProgress.textContent = index + 1 + " of " + list.length;

    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    activeModal = null;
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function bindModalEvents() {
    if (!modal) return;

    document.addEventListener("click", function (e) {
      var card = e.target.closest(".topic-card");
      if (card) {
        var type = card.getAttribute("data-type");
        var idx = parseInt(card.getAttribute("data-index"), 10);
        if ((type === "theory" || type === "lab") && !isNaN(idx)) {
          openModal(type, idx);
        }
      }
    });

    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });

    modalPrev.addEventListener("click", function () {
      if (activeModal && activeModal.index > 0) {
        openModal(activeModal.type, activeModal.index - 1);
      }
    });

    modalNext.addEventListener("click", function () {
      if (!activeModal) return;
      var list = activeModal.type === "theory" ? theoryTopics : labExperiments;
      if (activeModal.index < list.length - 1) {
        openModal(activeModal.type, activeModal.index + 1);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (!activeModal) return;
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowLeft" && activeModal.index > 0) {
        openModal(activeModal.type, activeModal.index - 1);
      } else if (e.key === "ArrowRight") {
        var list =
          activeModal.type === "theory" ? theoryTopics : labExperiments;
        if (activeModal.index < list.length - 1) {
          openModal(activeModal.type, activeModal.index + 1);
        }
      }
    });
  }

  /* -------------------- Navigation & Scroll Behavior -------------------- */
  function bindNavigation() {
    var siteHeader = document.getElementById("siteHeader");
    var menuBtn = document.getElementById("menuBtn");
    var navLinks = document.getElementById("navLinks");
    var dropdown = document.getElementById("selfLearningDropdown");
    var dropdownToggle = document.getElementById("dropdownToggle");
    var backToTop = document.getElementById("backToTop");

    function closeMobileNav() {
      if (menuBtn) {
        menuBtn.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
      if (navLinks) navLinks.classList.remove("open");
      if (dropdown) dropdown.classList.remove("open");
      if (dropdownToggle) dropdownToggle.setAttribute("aria-expanded", "false");
    }

    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", function () {
        var isOpen = navLinks.classList.toggle("open");
        menuBtn.classList.toggle("is-open", isOpen);
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    if (dropdown && dropdownToggle) {
      dropdownToggle.addEventListener("click", function (e) {
        e.stopPropagation();
        var isOpen = dropdown.classList.toggle("open");
        dropdownToggle.setAttribute("aria-expanded", String(isOpen));
      });

      document.addEventListener("click", function (e) {
        if (!dropdown.contains(e.target)) {
          dropdown.classList.remove("open");
          dropdownToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    document.querySelectorAll("#navLinks a").forEach(function (link) {
      link.addEventListener("click", closeMobileNav);
    });

    function handleScroll() {
      var y = window.scrollY;
      if (siteHeader) siteHeader.classList.toggle("scrolled", y > 24);
      if (backToTop) backToTop.classList.toggle("visible", y > 500);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Active section tracking
    function setActiveNav(sectionId) {
      document.querySelectorAll(".nav-link[data-section]").forEach(function (el) {
        el.classList.toggle(
          "active",
          el.getAttribute("data-section") === sectionId
        );
      });
      document
        .querySelectorAll(".dropdown-item[data-section]")
        .forEach(function (el) {
          el.classList.toggle(
            "active",
            el.getAttribute("data-section") === sectionId
          );
        });
      if (dropdownToggle) {
        dropdownToggle.classList.toggle(
          "active",
          sectionId === "theory" || sectionId === "lab"
        );
      }
    }

    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var revealObs = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      reveals.forEach(function (el) {
        revealObs.observe(el);
      });

      var sections = document.querySelectorAll("section[id]");
      var navObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.id);
            }
          });
        },
        { rootMargin: "-42% 0px -50% 0px", threshold: 0 }
      );
      sections.forEach(function (sec) {
        navObs.observe(sec);
      });
    } else {
      reveals.forEach(function (el) {
        el.classList.add("in-view");
      });
    }
  }

  /* -------------------- Initialize -------------------- */
  renderCards();
  bindModalEvents();
  bindNavigation();
})();
