/* ============================================================
   VISION Schedule Data — edit this file each week
   ============================================================

   HOW TO UPDATE:
   1. Change WEEK_LABEL to the new date range (e.g. "Oct 17 & 18")
   2. Update saturday[] and sunday[] session entries as needed
   3. The page refreshes automatically — no other files to touch.

   TIME FORMAT: "H:MM AM – H:MM AM PDT"
   TIME_IST:   "H:MM – H:MM PM IST"   (auto-shown alongside PDT)
   YEAR:  "1" | "2" | "both"
   NOTE:  optional short note shown as a highlight under the row
============================================================ */

const SCHEDULE = {

  weekLabel: "Winter Break · Term 2 starts Jan 9, 2027",

  // When set, replaces the Saturday/Sunday tables with an announcement.
  announcement: {
    title: "Term 2 starts Saturday, Jan 9, 2027",
    text:  "Winter break: Dec 25 – Jan 3. No classes until Term 2 begins. More details to follow soon.",
  },

  saturday: [],

  sunday: [],

};

/* ============================================================
   RENDERING — no need to edit below this line
============================================================ */

(function () {

  // ── helpers ───────────────────────────────────────────────
  function yearBadge(year) {
    if (year === "both") return '<span class="badge badge-both">Both Years</span>';
    if (year === "1")    return '<span class="badge badge-y1">Year 1</span>';
    if (year === "2")    return '<span class="badge badge-y2">Year 2</span>';
    return "";
  }

  function buildRows(sessions, filter) {
    return sessions
      .filter(s => filter === "all" || s.year === filter || s.year === "both")
      .map(s => `
        <div class="sched-row fade-in${s.note ? ' has-note' : ''}">
          <div class="sched-time">
            <span class="time-pdt">${s.time}</span>
            ${s.timeIST ? `<span class="time-ist">${s.timeIST}</span>` : ''}
          </div>
          <div class="sched-subject">${s.subject}</div>
          <div class="sched-teacher${s.teacher === 'TBD' ? ' tbd' : s.teacher === 'Classes Cancelled' ? ' cancelled' : ''}">${s.teacher}</div>
          <div class="sched-year">${yearBadge(s.year)}</div>
          ${s.note ? `<div class="sched-note">${s.note}</div>` : ''}
        </div>`)
      .join("");
  }

  function renderDay(dayLabel, sessions, filter, containerId) {
    const rows = buildRows(sessions, filter);
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = rows
      ? `<div class="day-label">${dayLabel}</div><div class="sched-table">${rows}</div>`
      : `<div class="day-label">${dayLabel}</div><p class="no-sessions">No sessions this day for the selected year.</p>`;
  }

  function renderAll(filter) {
    if (SCHEDULE.announcement) {
      const a = SCHEDULE.announcement;
      document.getElementById("sat-container").innerHTML =
        `<div class="announcement fade-in"><h2>${a.title}</h2><p>${a.text}</p></div>`;
      document.getElementById("sun-container").innerHTML = "";
      requestAnimationFrame(() => {
        document.querySelectorAll(".fade-in").forEach(el => el.classList.add("visible"));
      });
      return;
    }
    renderDay("Saturday", SCHEDULE.saturday, filter, "sat-container");
    renderDay("Sunday",   SCHEDULE.sunday,   filter, "sun-container");

    // fade-in trigger
    requestAnimationFrame(() => {
      document.querySelectorAll(".fade-in").forEach(el => el.classList.add("visible"));
    });
  }

  // ── tab switching ─────────────────────────────────────────
  document.addEventListener("DOMContentLoaded", () => {

    // inject week label
    const wl = document.getElementById("week-label");
    if (wl) wl.textContent = SCHEDULE.weekLabel;

    // default view
    renderAll("all");

    // tab buttons
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderAll(btn.dataset.year);
      });
    });
  });

})();
