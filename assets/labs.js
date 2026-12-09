/*
 * SQLi Labs UI layer.
 * Adds the navigation bar to every lesson page and renders the lesson index
 * on the home page. It only adds markup around the original pages; it never
 * touches lesson forms, parameters or the database.
 */
(function () {
  "use strict";

  var SECTIONS = [
    { id: "basic", name: "Basic injections", range: "Lessons 1 – 22" },
    { id: "advanced", name: "Advanced injections", range: "Lessons 23 – 37" },
    { id: "stacked", name: "Stacked injections", range: "Lessons 38 – 53" },
    { id: "challenges", name: "Challenges", range: "Lessons 54 – 65" }
  ];

  // [folder, section, title]
  var LESSONS = [
    ["Less-1", "basic", "GET - Error based - Single quotes - String"],
    ["Less-2", "basic", "GET - Error based - Integer based"],
    ["Less-3", "basic", "GET - Error based - Single quotes with twist - String"],
    ["Less-4", "basic", "GET - Error based - Double quotes - String"],
    ["Less-5", "basic", "GET - Double injection - Single quotes - String"],
    ["Less-6", "basic", "GET - Double injection - Double quotes - String"],
    ["Less-7", "basic", "GET - Dump into outfile - String"],
    ["Less-8", "basic", "GET - Blind - Boolean based - Single quotes"],
    ["Less-9", "basic", "GET - Blind - Time based - Single quotes"],
    ["Less-10", "basic", "GET - Blind - Time based - Double quotes"],
    ["Less-11", "basic", "POST - Error based - Single quotes - String"],
    ["Less-12", "basic", "POST - Error based - Double quotes - String - with twist"],
    ["Less-13", "basic", "POST - Double injection - Single quotes - String - with twist"],
    ["Less-14", "basic", "POST - Double injection - Double quotes - String"],
    ["Less-15", "basic", "POST - Blind - Boolean/Time based - Single quotes"],
    ["Less-16", "basic", "POST - Blind - Boolean/Time based - Double quotes"],
    ["Less-17", "basic", "POST - Update query - Error based - String"],
    ["Less-18", "basic", "POST - Header injection - User-Agent field - Error based"],
    ["Less-19", "basic", "POST - Header injection - Referer field - Error based"],
    ["Less-20", "basic", "POST - Cookie injection - Uagent field - Error based"],
    ["Less-21", "basic", "Cookie injection - base64 encoded - Single quotes and parenthesis"],
    ["Less-22", "basic", "Cookie injection - base64 encoded - Double quotes"],
    ["Less-23", "advanced", "GET - Error based - Strip comments"],
    ["Less-24", "advanced", "POST - Second order injection - Stored injection"],
    ["Less-25", "advanced", "GET - Error based - All your OR & AND belong to us - String single quote"],
    ["Less-25a", "advanced", "GET - Blind based - All your OR & AND belong to us - Integer based"],
    ["Less-26", "advanced", "GET - Error based - All your SPACES and COMMENTS belong to us"],
    ["Less-26a", "advanced", "GET - Blind based - All your SPACES and COMMENTS belong to us - Single quotes - Parenthesis"],
    ["Less-27", "advanced", "GET - Error based - All your UNION & SELECT belong to us - String - Single quote"],
    ["Less-27a", "advanced", "GET - Blind based - All your UNION & SELECT belong to us - Double quotes"],
    ["Less-28", "advanced", "GET - Error based - All your UNION & SELECT belong to us - Single quote with parenthesis"],
    ["Less-28a", "advanced", "GET - Blind based - All your UNION & SELECT belong to us - Single quote - Parenthesis"],
    ["Less-29", "advanced", "GET - Error based - Impedance mismatch - WAF in front of the web application"],
    ["Less-30", "advanced", "GET - Blind - Impedance mismatch - WAF in front of the web application"],
    ["Less-31", "advanced", "GET - Blind - Impedance mismatch - WAF in front of the web application - Variation"],
    ["Less-32", "advanced", "GET - Bypass custom filter adding slashes to dangerous chars"],
    ["Less-33", "advanced", "GET - Bypass addslashes()"],
    ["Less-34", "advanced", "POST - Bypass addslashes()"],
    ["Less-35", "advanced", "GET - Bypass addslashes() (we don't need them) - Integer based"],
    ["Less-36", "advanced", "GET - Bypass mysql_real_escape_string()"],
    ["Less-37", "advanced", "POST - Bypass mysql_real_escape_string()"],
    ["Less-38", "stacked", "GET - Stacked query injection - String"],
    ["Less-39", "stacked", "GET - Stacked query injection - Integer based"],
    ["Less-40", "stacked", "GET - Blind based - String - Stacked"],
    ["Less-41", "stacked", "GET - Blind based - Integer - Stacked"],
    ["Less-42", "stacked", "POST - Error based - String - Stacked"],
    ["Less-43", "stacked", "POST - Error based - String - Stacked with twist"],
    ["Less-44", "stacked", "POST - Blind based - String - Stacked"],
    ["Less-45", "stacked", "POST - Blind based - String - Stacked with twist"],
    ["Less-46", "stacked", "GET - Error based - Numeric - ORDER BY clause"],
    ["Less-47", "stacked", "GET - Error based - String - ORDER BY clause"],
    ["Less-48", "stacked", "GET - Blind based - Numeric - ORDER BY clause"],
    ["Less-49", "stacked", "GET - Blind based - String - ORDER BY clause"],
    ["Less-50", "stacked", "GET - Error based - ORDER BY clause - Numeric - Stacked injection"],
    ["Less-51", "stacked", "GET - Error based - ORDER BY clause - String - Stacked injection"],
    ["Less-52", "stacked", "GET - Blind based - ORDER BY clause - Numeric - Stacked injection"],
    ["Less-53", "stacked", "GET - Blind based - ORDER BY clause - String - Stacked injection"],
    ["Less-54", "challenges", "GET - Challenge - Union - 10 queries allowed - Variation 1"],
    ["Less-55", "challenges", "GET - Challenge - Union - 14 queries allowed - Variation 2"],
    ["Less-56", "challenges", "GET - Challenge - Union - 14 queries allowed - Variation 3"],
    ["Less-57", "challenges", "GET - Challenge - Union - 14 queries allowed - Variation 4"],
    ["Less-58", "challenges", "GET - Challenge - Double query - 5 queries allowed - Variation 1"],
    ["Less-59", "challenges", "GET - Challenge - Double query - 5 queries allowed - Variation 2"],
    ["Less-60", "challenges", "GET - Challenge - Double query - 5 queries allowed - Variation 3"],
    ["Less-61", "challenges", "GET - Challenge - Double query - 5 queries allowed - Variation 4"],
    ["Less-62", "challenges", "GET - Challenge - Blind - 130 queries allowed - Variation 1"],
    ["Less-63", "challenges", "GET - Challenge - Blind - 130 queries allowed - Variation 2"],
    ["Less-64", "challenges", "GET - Challenge - Blind - 130 queries allowed - Variation 3"],
    ["Less-65", "challenges", "GET - Challenge - Blind - 130 queries allowed - Variation 4"]
  ];

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (k === "text") node.textContent = attrs[k];
        else node.setAttribute(k, attrs[k]);
      }
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  // "GET - Error based - String" -> { method: "GET", rest: "Error based - String" }
  function splitTitle(title) {
    var m = /^(GET|POST|Cookie)\s*-\s*(.*)$/i.exec(title);
    if (!m) return { method: "", rest: title };
    return { method: m[1].toUpperCase(), rest: m[2] };
  }

  function lessonNumber(folder) { return folder.replace(/^Less-/, ""); }

  // Where the lab is installed (works from "/" or from a sub-folder such as "/sqli-labs/").
  function siteBase() {
    var path = window.location.pathname;
    var m = /^(.*\/)(Less-[0-9]+a?|sql-connections)\/[^\/]*$/i.exec(path);
    if (m) return m[1];
    return path.replace(/[^\/]*$/, "");
  }

  function currentLesson() {
    var m = /\/(Less-[0-9]+a?)\//i.exec(window.location.pathname);
    if (!m) return -1;
    for (var i = 0; i < LESSONS.length; i++) {
      if (LESSONS[i][0].toLowerCase() === m[1].toLowerCase()) return i;
    }
    return -1;
  }

  function sectionOf(id) {
    for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].id === id) return SECTIONS[i];
    return null;
  }

  function brand(base) {
    return el("a", { "class": "lab-brand", href: base + "index.html", title: "All lessons" }, [
      el("span", { "class": "lab-brand-mark", "aria-hidden": "true" }),
      el("span", { "class": "lab-brand-name", text: "SQLi Labs" })
    ]);
  }

  /* ---------- navigation bar on lesson pages ---------- */
  function buildLessonBar() {
    var base = siteBase();
    var idx = currentLesson();
    var bar = el("header", { "class": "lab-bar", role: "banner" });
    var inner = el("div", { "class": "lab-bar-inner" });
    inner.appendChild(brand(base));

    var info = el("div", { "class": "lab-bar-info" });
    if (idx >= 0) {
      var lesson = LESSONS[idx];
      var t = splitTitle(lesson[2]);
      var sec = sectionOf(lesson[1]);
      info.appendChild(el("a", { "class": "lab-bar-section", href: base + "index.html#" + lesson[1], text: sec ? sec.name : "" }));
      info.appendChild(el("span", { "class": "lab-bar-sep", "aria-hidden": "true", text: "/" }));
      var lessonLink = el("a", { "class": "lab-bar-lesson", href: base + lesson[0] + "/" }, [
        el("span", { "class": "lab-num", text: lessonNumber(lesson[0]) }),
        t.method ? el("span", { "class": "lab-method lab-method-" + t.method.toLowerCase(), text: t.method }) : null,
        el("span", { "class": "lab-bar-title", text: t.rest })
      ]);
      lessonLink.title = "Back to the start of this lesson";
      info.appendChild(lessonLink);
    } else if (/\/sql-connections\//i.test(window.location.pathname)) {
      info.appendChild(el("span", { "class": "lab-bar-title", text: "Database setup" }));
      document.body.classList.add("lab-setup");
    }
    inner.appendChild(info);

    var nav = el("nav", { "class": "lab-bar-nav", "aria-label": "Lesson navigation" });
    if (idx > 0) {
      nav.appendChild(el("a", { "class": "lab-btn", href: base + LESSONS[idx - 1][0] + "/", title: LESSONS[idx - 1][2], text: "← " + lessonNumber(LESSONS[idx - 1][0]) }));
    }
    if (idx >= 0 && idx < LESSONS.length - 1) {
      nav.appendChild(el("a", { "class": "lab-btn", href: base + LESSONS[idx + 1][0] + "/", title: LESSONS[idx + 1][2], text: lessonNumber(LESSONS[idx + 1][0]) + " →" }));
    }
    nav.appendChild(el("a", { "class": "lab-btn lab-btn-quiet", href: base + "index.html", text: "All lessons" }));
    inner.appendChild(nav);

    bar.appendChild(inner);
    document.body.insertBefore(bar, document.body.firstChild);
    document.body.classList.add("lab-page");
  }

  /* ---------- lesson index on the home page ---------- */
  function buildHome(root) {
    var base = siteBase();
    var list = el("div", { "class": "home-sections" });

    SECTIONS.forEach(function (sec) {
      var items = LESSONS.filter(function (l) { return l[1] === sec.id; });
      var grid = el("ol", { "class": "lesson-grid" });
      items.forEach(function (l) {
        var t = splitTitle(l[2]);
        var card = el("li", { "class": "lesson", "data-search": (l[0] + " " + l[2]).toLowerCase() }, [
          el("a", { href: base + l[0] + "/" }, [
            el("span", { "class": "lab-num", text: lessonNumber(l[0]) }),
            el("span", { "class": "lesson-text" }, [
              t.method ? el("span", { "class": "lab-method lab-method-" + t.method.toLowerCase(), text: t.method }) : null,
              el("span", { "class": "lesson-title", text: t.rest })
            ])
          ])
        ]);
        grid.appendChild(card);
      });
      var section = el("section", { "class": "home-section", id: sec.id }, [
        el("div", { "class": "home-section-head" }, [
          el("h2", { text: sec.name }),
          el("span", { "class": "home-section-range", text: sec.range })
        ]),
        grid
      ]);
      list.appendChild(section);
    });
    root.appendChild(list);

    // search
    var input = document.getElementById("lesson-filter");
    var empty = document.getElementById("lesson-empty");
    if (input) {
      input.addEventListener("input", function () {
        var q = input.value.trim().toLowerCase();
        var words = q.split(/\s+/).filter(Boolean);
        var shown = 0;
        list.querySelectorAll(".lesson").forEach(function (li) {
          var hay = li.getAttribute("data-search");
          var ok = words.every(function (w) { return hay.indexOf(w) !== -1; });
          li.hidden = !ok;
          if (ok) shown++;
        });
        list.querySelectorAll(".home-section").forEach(function (s) {
          s.hidden = !s.querySelector(".lesson:not([hidden])");
        });
        if (empty) empty.hidden = shown !== 0;
      });
    }
  }

  function init() {
    var home = document.getElementById("lesson-index");
    if (home) buildHome(home);
    else buildLessonBar();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
