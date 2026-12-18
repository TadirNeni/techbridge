/* ============================================================
   TechBridge — roadmap.js
   Task 4: Interactive Internship Roadmap.

   Lets a visitor switch between the Data Analytics and Web
   Development tracks and see that track's 8-task journey,
   without reloading the page. Everything here is plain,
   framework-free JavaScript.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- 1. Data: arrays of task objects ----------
     Each track is an array; each task in it is an object with the
     same five fields, so both tracks can be rendered by one
     function regardless of which is selected. */

  var dataAnalyticsTasks = [
    {
      number: 1,
      title: "Data Cleaning Basics",
      day: 1,
      description: "Clean a messy dataset using Google Sheets or Excel. Identify and fix duplicate rows, blank cells, inconsistent formatting, and incorrect data types.",
      difficulty: "Beginner"
    },
    {
      number: 2,
      title: "Formulas & Pivot Tables",
      day: 4,
      description: "Use spreadsheet formulas and Pivot Tables to answer questions and extract useful insights from a dataset.",
      difficulty: "Beginner"
    },
    {
      number: 3,
      title: "Data Visualization",
      day: 8,
      description: "Create charts and a simple dashboard that communicate useful insights from a dataset.",
      difficulty: "Beginner → Intermediate"
    },
    {
      number: 4,
      title: "Introduction to SQL",
      day: 11,
      description: "Practice basic SQL queries and use them to answer real-world questions about data.",
      difficulty: "Beginner → Intermediate"
    },
    {
      number: 5,
      title: "SQL Joins & Aggregations",
      day: 15,
      description: "Use JOIN, GROUP BY and aggregate functions such as COUNT, SUM and AVG to analyze information across multiple tables.",
      difficulty: "Intermediate"
    },
    {
      number: 6,
      title: "Lookup Functions & Data Wrangling",
      day: 19,
      description: "Use VLOOKUP or XLOOKUP to combine related datasets and handle data mismatches.",
      difficulty: "Intermediate"
    },
    {
      number: 7,
      title: "Mini Analysis Project",
      day: 22,
      description: "Complete a small end-to-end analysis involving data cleaning, formulas, Pivot Tables, charts and recommendations.",
      difficulty: "Intermediate"
    },
    {
      number: 8,
      title: "Capstone Project",
      day: 26,
      description: "Complete a larger project combining spreadsheet analysis and SQL using at least two related tables.",
      difficulty: "Intermediate"
    }
  ];

  var webDevelopmentTasks = [
    {
      number: 1,
      title: "Build the TechBridge Homepage",
      day: 1,
      description: "Create the first version of the TechBridge website using HTML and CSS.",
      difficulty: "Beginner"
    },
    {
      number: 2,
      title: "Build the TechBridge Programs Experience",
      day: 4,
      description: "Create a Programs experience presenting TechBridge's available learning programs.",
      difficulty: "Beginner"
    },
    {
      number: 3,
      title: "Build the Internship Tasks Experience",
      day: 8,
      description: "Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.",
      difficulty: "Beginner → Intermediate"
    },
    {
      number: 4,
      title: "Build an Interactive Internship Roadmap",
      day: 11,
      description: "Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks.",
      difficulty: "Beginner → Intermediate"
    },
    {
      number: 5,
      title: "Build the Intern Registration Experience",
      day: 15,
      description: "Create a professional registration and onboarding interface for TechBridge interns.",
      difficulty: "Intermediate"
    },
    {
      number: 6,
      title: "Build the Task Submission System",
      day: 19,
      description: "Create an interface through which interns can prepare and submit their task work.",
      difficulty: "Intermediate"
    },
    {
      number: 7,
      title: "Build the Intern Dashboard",
      day: 22,
      description: "Create a dashboard where an intern can view their profile, progress, tasks and submissions.",
      difficulty: "Intermediate"
    },
    {
      number: 8,
      title: "Build the Complete TechBridge Internship Platform",
      day: 26,
      description: "Combine the different components created during the internship into a complete TechBridge platform.",
      difficulty: "Intermediate"
    }
  ];

  // Keyed object so a track name (a string from a button's data-track
  // attribute) can look up its array directly, instead of an if/else chain.
  var tracks = {
    "data-analytics": {
      label: "Data Analytics",
      tasks: dataAnalyticsTasks
    },
    "web-development": {
      label: "Web Development",
      tasks: webDevelopmentTasks
    }
  };

  // 2. Variable holding the currently selected track. This is the
  // one piece of state the whole page reacts to.
  var currentTrack = "web-development";

  /* ---------- Helpers ---------- */

  // Maps a difficulty string to the CSS class that colors its pill.
  // Plain conditional logic — no framework data-binding involved.
  function difficultyPillClass(difficulty) {
    if (difficulty === "Beginner") {
      return "pill--diff-beginner";
    } else if (difficulty === "Intermediate") {
      return "pill--diff-intermediate";
    } else {
      return "pill--diff-dual"; // "Beginner → Intermediate"
    }
  }

  // Builds the DOM for one task object and returns it, ready to append.
  function buildTaskElement(task) {
    // Note: deliberately no "reveal" class here. That scroll-triggered
    // fade-in (see script.js) is wired up once, on page load, via an
    // IntersectionObserver — elements created afterwards (like these,
    // rebuilt on every track switch) would never get observed and
    // would stay stuck invisible. A plain, immediate render is also
    // just the better fit for a toggle switch anyway.
    var item = document.createElement("div");
    item.className = "timeline__item";

    var node = document.createElement("span");
    node.className = "timeline__node";
    node.style.setProperty("--node-color", "#167a60");
    item.appendChild(node);

    var top = document.createElement("div");
    top.className = "timeline__top";
    top.innerHTML =
      '<span class="pill pill--day">Day ' + task.day + '</span>' +
      '<span class="pill ' + difficultyPillClass(task.difficulty) + '">' + task.difficulty + '</span>';
    item.appendChild(top);

    var taskNo = document.createElement("p");
    taskNo.className = "timeline__task-no";
    taskNo.textContent = "Task " + task.number;
    item.appendChild(taskNo);

    var title = document.createElement("h3");
    title.className = "timeline__title";
    title.textContent = task.title;
    item.appendChild(title);

    var desc = document.createElement("p");
    desc.className = "timeline__desc";
    desc.textContent = task.description;
    item.appendChild(desc);

    return item;
  }

  // 7. DOM manipulation: clears the timeline container and rebuilds it
  // from the given track's task array.
  function renderTrack(trackKey) {
    var track = tracks[trackKey];
    var container = document.getElementById("timeline-container");
    var titleEl = document.getElementById("journey-title");
    var labelEl = document.getElementById("current-track-label");

    if (!track || !container) {
      return;
    }

    // Rebuild the list from scratch each time — simplest way to
    // guarantee the DOM always matches the selected track's data.
    container.innerHTML = "";
    track.tasks.forEach(function (task) {
      container.appendChild(buildTaskElement(task));
    });

    titleEl.textContent = "The " + track.label + " roadmap";
    labelEl.textContent = track.label;

    // Keep the toggle buttons' pressed state in sync with the data.
    var buttons = document.querySelectorAll(".track-toggle__btn");
    buttons.forEach(function (btn) {
      var isActive = btn.getAttribute("data-track") === trackKey;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  /* ---------- 5. Event listeners ---------- */

  function initTrackToggle() {
    var buttons = document.querySelectorAll(".track-toggle__btn");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var selected = btn.getAttribute("data-track");
        if (selected === currentTrack) {
          return; // already showing this track, nothing to do
        }
        currentTrack = selected;
        renderTrack(currentTrack);
      });
    });
  }

  // Initial render, using whatever currentTrack starts as.
  initTrackToggle();
  renderTrack(currentTrack);
})();
