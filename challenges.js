/* ============================================================
   TechBridge — challenges.js
   Task 5: Challenge Hub.

   Renders challenge cards from data, filters them by track and/or
   difficulty, and shows full details in a modal on click — all
   without a page reload. Plain JavaScript, no frameworks.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Data: one array of challenge objects ----------
     Each challenge has the fields the brief asks for, plus a
     "details" object for what the modal shows. */

  var challenges = [
    {
      id: "da-sales-dashboard",
      name: "Sales Performance Dashboard",
      track: "data-analytics",
      trackLabel: "Data Analytics",
      difficulty: "Beginner",
      shortDescription: "Analyze a small retail sales dataset and summarize performance by month and product category.",
      expectedOutcome: "A simple dashboard showing monthly sales trends and top-performing products.",
      details: {
        objective: "Identify sales trends and the best-performing products from a raw spreadsheet of orders.",
        skills: ["Spreadsheet formulas", "Pivot Tables", "Basic charting"],
        tools: "Google Sheets or Excel",
        produce: "A one-page dashboard with at least three charts summarizing the data.",
        estimatedTime: "3–4 hours",
        expectedResult: "A dashboard a store manager could actually glance at to understand last month's performance."
      }
    },
    {
      id: "da-expense-tracker",
      name: "Expense Tracker Analysis",
      track: "data-analytics",
      trackLabel: "Data Analytics",
      difficulty: "Beginner",
      shortDescription: "Clean a messy expense dataset and categorize spending by type and month.",
      expectedOutcome: "A clear breakdown of where money is being spent, by category and month.",
      details: {
        objective: "Practice turning inconsistent, messy data into something genuinely readable.",
        skills: ["Data cleaning", "Categorization", "Basic formulas"],
        tools: "Excel or Google Sheets",
        produce: "A cleaned version of the dataset plus a summary table or chart by category.",
        estimatedTime: "2–3 hours",
        expectedResult: "A short summary anyone could read and immediately understand where the money went."
      }
    },
    {
      id: "da-churn-snapshot",
      name: "Customer Churn Snapshot",
      track: "data-analytics",
      trackLabel: "Data Analytics",
      difficulty: "Intermediate",
      shortDescription: "Explore a customer dataset to find patterns behind customers who stopped using a service.",
      expectedOutcome: "A short report highlighting which customer segments are most likely to churn.",
      details: {
        objective: "Find patterns correlated with churn by filtering, grouping, and comparing customer segments.",
        skills: ["Data cleaning", "Pivot Tables", "Basic SQL"],
        tools: "Spreadsheet software, or SQL if you prefer",
        produce: "A findings summary with at least one supporting chart or table.",
        estimatedTime: "4–6 hours",
        expectedResult: "A clear answer to: which customers are most at risk of leaving, and why?"
      }
    },
    {
      id: "da-multi-table-query",
      name: "Multi-Table Sales Query",
      track: "data-analytics",
      trackLabel: "Data Analytics",
      difficulty: "Advanced",
      shortDescription: "Use SQL to join orders, customers, and products tables and answer revenue questions by region.",
      expectedOutcome: "A set of SQL queries and results answering at least three business questions.",
      details: {
        objective: "Practice joining and aggregating data that lives across more than one table.",
        skills: ["SQL joins", "GROUP BY", "Aggregate functions (SUM, COUNT, AVG)"],
        tools: "SQL (any flavor) with a small sample database",
        produce: "A query file plus a short write-up explaining what the results show.",
        estimatedTime: "5–7 hours",
        expectedResult: "Confidence answering real business questions that span multiple related tables."
      }
    },
    {
      id: "wd-portfolio-page",
      name: "Personal Portfolio Page",
      track: "web-development",
      trackLabel: "Web Development",
      difficulty: "Beginner",
      shortDescription: "Build a single-page personal portfolio with an about section, project list, and contact details.",
      expectedOutcome: "A responsive one-page portfolio site, ready to share with a link.",
      details: {
        objective: "Practice structuring a clean, complete personal site from a blank file.",
        skills: ["HTML structure", "CSS layout", "Responsive basics"],
        tools: "HTML, CSS",
        produce: "A deployed single-page portfolio site.",
        estimatedTime: "3–4 hours",
        expectedResult: "A real page you could actually link to from a CV or application."
      }
    },
    {
      id: "wd-landing-page",
      name: "Responsive Landing Page",
      track: "web-development",
      trackLabel: "Web Development",
      difficulty: "Beginner",
      shortDescription: "Design a landing page for a fictional product or service that adapts cleanly from desktop to mobile.",
      expectedOutcome: "A landing page that looks good and works well at any screen width.",
      details: {
        objective: "Practice building layouts that genuinely hold up across screen sizes, not just on one.",
        skills: ["Flexbox or Grid", "Media queries", "Visual hierarchy"],
        tools: "HTML, CSS",
        produce: "One landing page, tested at desktop, tablet, and mobile widths.",
        estimatedTime: "3–5 hours",
        expectedResult: "A page that never needs an apology for 'but it looks fine on my laptop.'"
      }
    },
    {
      id: "wd-contact-form",
      name: "Interactive Contact Form",
      track: "web-development",
      trackLabel: "Web Development",
      difficulty: "Intermediate",
      shortDescription: "Build a contact form with client-side validation and interactive feedback using JavaScript.",
      expectedOutcome: "A working form that validates input and gives clear feedback, with no page reload.",
      details: {
        objective: "Practice handling form input and giving a visitor useful, immediate feedback.",
        skills: ["JavaScript", "Form validation", "DOM manipulation"],
        tools: "HTML, CSS, JavaScript",
        produce: "A contact form that catches empty or invalid fields before submission.",
        estimatedTime: "4–6 hours",
        expectedResult: "A form that feels trustworthy, because it tells you exactly what's wrong when something is."
      }
    },
    {
      id: "wd-product-page",
      name: "Dynamic Product Page",
      track: "web-development",
      trackLabel: "Web Development",
      difficulty: "Advanced",
      shortDescription: "Build a product page that renders a small product list from data and lets visitors filter or sort it.",
      expectedOutcome: "A working product page where visitors can filter or sort items without a page reload.",
      details: {
        objective: "Practice rendering content from data and making it interactive, the same pattern used across TechBridge's own roadmap and challenge pages.",
        skills: ["JavaScript", "DOM manipulation", "Arrays and objects"],
        tools: "HTML, CSS, JavaScript",
        produce: "An interactive product listing with at least one working filter or sort control.",
        estimatedTime: "6–8 hours",
        expectedResult: "A page that behaves like a real product listing, not just a static layout."
      }
    }
  ];

  /* ---------- State ---------- */

  var activeFilters = {
    track: "all",
    difficulty: "all"
  };

  /* ---------- Rendering ---------- */

  function difficultyPillClass(difficulty) {
    if (difficulty === "Beginner") return "pill--diff-beginner";
    if (difficulty === "Intermediate") return "pill--diff-intermediate";
    return "pill--diff-advanced";
  }

  function trackPillClass(track) {
    return track === "data-analytics" ? "pill--track-data-analytics" : "pill--track-web-development";
  }

  function buildChallengeCard(challenge) {
    var card = document.createElement("div");
    card.className = "challenge-card";

    var top = document.createElement("div");
    top.className = "challenge-card__top";
    top.innerHTML =
      '<span class="pill ' + trackPillClass(challenge.track) + '">' + challenge.trackLabel + '</span>' +
      '<span class="pill ' + difficultyPillClass(challenge.difficulty) + '">' + challenge.difficulty + '</span>';
    card.appendChild(top);

    var title = document.createElement("h3");
    title.className = "challenge-card__title";
    title.textContent = challenge.name;
    card.appendChild(title);

    var desc = document.createElement("p");
    desc.className = "challenge-card__desc";
    desc.textContent = challenge.shortDescription;
    card.appendChild(desc);

    var outcome = document.createElement("p");
    outcome.className = "challenge-card__outcome";
    outcome.innerHTML = '<strong>Expected outcome</strong>' + challenge.expectedOutcome;
    card.appendChild(outcome);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-outline challenge-card__btn view-challenge-btn";
    btn.dataset.challengeId = challenge.id;
    btn.textContent = "View Challenge";
    card.appendChild(btn);

    return card;
  }

  function getFilteredChallenges() {
    return challenges.filter(function (c) {
      var trackMatch = activeFilters.track === "all" || c.track === activeFilters.track;
      var difficultyMatch = activeFilters.difficulty === "all" || c.difficulty === activeFilters.difficulty;
      return trackMatch && difficultyMatch;
    });
  }

  function renderChallenges() {
    var grid = document.getElementById("challenge-grid");
    var emptyMsg = document.getElementById("challenge-empty");
    var countEl = document.getElementById("result-count");
    var filtered = getFilteredChallenges();

    grid.innerHTML = "";
    filtered.forEach(function (c) {
      grid.appendChild(buildChallengeCard(c));
    });

    emptyMsg.hidden = filtered.length > 0;
    grid.hidden = filtered.length === 0;

    countEl.textContent = "Showing " + filtered.length + " of " + challenges.length + " challenges";
  }

  /* ---------- Filters ---------- */

  function setActiveButton(groupEl, value) {
    groupEl.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-filter-value") === value ? "true" : "false");
    });
  }

  function initFilters() {
    var trackGroup = document.getElementById("track-filter-group");
    var difficultyGroup = document.getElementById("difficulty-filter-group");

    trackGroup.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeFilters.track = btn.getAttribute("data-filter-value");
      setActiveButton(trackGroup, activeFilters.track);
      renderChallenges();
    });

    difficultyGroup.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeFilters.difficulty = btn.getAttribute("data-filter-value");
      setActiveButton(difficultyGroup, activeFilters.difficulty);
      renderChallenges();
    });

    function resetFilters() {
      activeFilters.track = "all";
      activeFilters.difficulty = "all";
      setActiveButton(trackGroup, "all");
      setActiveButton(difficultyGroup, "all");
      renderChallenges();
    }

    document.getElementById("reset-filters").addEventListener("click", resetFilters);
    document.getElementById("challenge-empty-reset").addEventListener("click", resetFilters);
  }

  /* ---------- Modal ---------- */

  function findChallengeById(id) {
    for (var i = 0; i < challenges.length; i++) {
      if (challenges[i].id === id) return challenges[i];
    }
    return null;
  }

  function openModal(challenge) {
    var d = challenge.details;

    document.getElementById("modal-track").textContent = challenge.trackLabel;
    document.getElementById("modal-track").className = "pill " + trackPillClass(challenge.track);

    document.getElementById("modal-difficulty").textContent = challenge.difficulty;
    document.getElementById("modal-difficulty").className = "pill " + difficultyPillClass(challenge.difficulty);

    document.getElementById("modal-title").textContent = challenge.name;
    document.getElementById("modal-description").textContent = challenge.shortDescription;
    document.getElementById("modal-objective").textContent = d.objective;
    document.getElementById("modal-tools").textContent = d.tools;
    document.getElementById("modal-produce").textContent = d.produce;
    document.getElementById("modal-time").textContent = d.estimatedTime;
    document.getElementById("modal-result").textContent = d.expectedResult;

    var skillsList = document.getElementById("modal-skills");
    skillsList.innerHTML = "";
    d.skills.forEach(function (skill) {
      var li = document.createElement("li");
      li.className = "skill-chip";
      li.textContent = skill;
      skillsList.appendChild(li);
    });

    var overlay = document.getElementById("modal-overlay");
    overlay.hidden = false;
    // Added on the next frame so the CSS transition actually plays,
    // instead of jumping straight from [hidden] to its open state.
    requestAnimationFrame(function () {
      overlay.classList.add("is-open");
    });

    document.getElementById("modal-close").focus();
  }

  function closeModal() {
    var overlay = document.getElementById("modal-overlay");
    overlay.classList.remove("is-open");
    window.setTimeout(function () {
      overlay.hidden = true;
    }, 200);
  }

  function initModal() {
    // One listener on the grid's parent handles every current and
    // future "View Challenge" button, even after renderChallenges()
    // rebuilds the cards from scratch on every filter change.
    document.getElementById("challenge-grid-section").addEventListener("click", function (e) {
      var btn = e.target.closest(".view-challenge-btn");
      if (!btn) return;
      var challenge = findChallengeById(btn.dataset.challengeId);
      if (challenge) openModal(challenge);
    });

    document.getElementById("modal-close").addEventListener("click", closeModal);

    var overlay = document.getElementById("modal-overlay");
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !overlay.hidden) closeModal();
    });
  }

  renderChallenges();
  initFilters();
  initModal();
})();
