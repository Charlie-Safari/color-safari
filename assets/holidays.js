const celebrations = [
  {
    month: 0, day: 1, name: "New Year’s Day", icon: "spark", color: "yellow",
    scope: "Gregorian calendar · celebrated in many countries",
    description: "A fresh page for a new year: fireworks, wishes, and celebrations that take different shapes around the world.",
    source: "https://www.opm.gov/frequently-asked-questions/pay-and-leave-faq/pay-administration/what-are-federal-holidays",
    sourceName: "U.S. Office of Personnel Management",
  },
  {
    month: 1, day: 14, name: "Valentine’s Day", icon: "heart", color: "pink",
    scope: "Love and friendship · celebrated in many countries",
    description: "Hearts, handmade cards, and small ways to show someone you care. Valentine traditions vary from place to place.",
    source: "https://www.loc.gov/item/today-in-history/february-14/",
    sourceName: "Library of Congress",
  },
  {
    month: 2, day: 8, name: "International Women’s Day", icon: "flower", color: "lilac",
    scope: "United Nations international observance",
    description: "Celebrate the achievements of women and girls, and imagine a world with equal opportunities for everyone.",
    source: "https://www.un.org/en/observances/womens-day",
    sourceName: "United Nations",
  },
  {
    month: 3, day: 22, name: "Earth Day", icon: "earth", color: "green",
    scope: "Worldwide environmental observance",
    description: "A day for our shared planet: forests, creatures, rivers, and the everyday things we can do to care for them.",
    source: "https://www.earthday.org/history/",
    sourceName: "EARTHDAY.ORG",
  },
  {
    month: 4, day: 15, name: "International Day of Families", icon: "heart", color: "peach",
    scope: "United Nations international observance",
    description: "Families come in many shapes. This day puts family life, care, and the wellbeing of children in the spotlight.",
    source: "https://www.un.org/en/events/familyday/index.shtml",
    sourceName: "United Nations",
  },
  {
    month: 5, day: 8, name: "World Oceans Day", icon: "wave", color: "blue",
    scope: "United Nations international observance",
    description: "Dive into the world’s shared ocean and discover why its creatures, habitats, and health matter to all of us.",
    source: "https://www.unesco.org/en/days/oceans",
    sourceName: "UNESCO",
  },
  {
    month: 6, day: 30, name: "International Day of Friendship", icon: "flower", color: "pink",
    scope: "United Nations international observance",
    description: "Friendship can build bridges between people, communities, and cultures. There is always room for another friend.",
    source: "https://www.un.org/en/observances/friendship-day",
    sourceName: "United Nations",
  },
  {
    month: 7, day: 12, name: "International Youth Day", icon: "spark", color: "yellow",
    scope: "United Nations international observance",
    description: "A celebration of young people’s ideas, voices, and contributions to the world we share.",
    source: "https://www.un.org/development/desa/youth/what-we-do-/international-youth-day.html",
    sourceName: "United Nations",
  },
  {
    month: 8, day: 21, name: "International Day of Peace", icon: "leaf", color: "mint",
    scope: "United Nations international observance",
    description: "A day devoted to peace and nonviolence, with an invitation for people and communities to care for one another.",
    source: "https://www.un.org/en/events/peaceday/",
    sourceName: "United Nations",
  },
  {
    month: 9, day: 31, name: "Halloween", icon: "pumpkin", color: "peach",
    scope: "Cultural celebration · customs vary by country",
    description: "Costumes, carved pumpkins, and a little playful spookiness. Many communities celebrate with parties and trick-or-treating.",
    source: "https://www.loc.gov/item/today-in-history/october-31/",
    sourceName: "Library of Congress",
  },
  {
    month: 10,
    day: (year) => 22 + ((4 - new Date(year, 10, 1).getDay() + 7) % 7),
    name: "Thanksgiving", icon: "leaf", color: "peach",
    scope: "United States · fourth Thursday in November",
    description: "In the United States, many families and friends gather to share a meal and give thanks. Other countries have their own thanksgiving traditions and dates.",
    source: "https://www.opm.gov/frequently-asked-questions/pay-and-leave-faq/pay-administration/what-are-federal-holidays",
    sourceName: "U.S. Office of Personnel Management",
  },
  {
    month: 11, day: 25, name: "Christmas", icon: "tree", color: "green",
    scope: "Christian holiday · December 25 observance",
    description: "For Christians who celebrate on December 25, Christmas marks the birth of Jesus. Many communities also share festive traditions of lights, gifts, and gathering.",
    source: "https://www.opm.gov/frequently-asked-questions/pay-and-leave-faq/pay-administration/what-are-federal-holidays",
    sourceName: "U.S. Office of Personnel Management",
  },
];

const doodles = {
  spark: '<path d="m24 5 4.5 12.5L42 19l-10 8 3 14-11-7-11 7 3-14-10-8 13.5-1.5Z"/><path d="M6 6v6m-3-3h6M40 34v7m-3-3h6"/>',
  heart: '<path d="M24 41C15 34 5 27 5 17 5 5 20 4 24 14 28 4 43 5 43 17c0 10-10 17-19 24Z"/>',
  flower: '<path d="M24 15C12-1 3 14 15 22 0 25 8 41 20 33c1 17 19 12 16 0 17 4 18-14 3-14C44 5 28 1 24 15Z"/><circle cx="25" cy="25" r="7"/>',
  earth: '<circle cx="24" cy="24" r="19"/><path d="m10 12 10 1 4 7-6 4 2 7-8 4m19-29-2 8 6 6 8-1m-9 7-7 1-2 8 5 7"/>',
  wave: '<path d="M4 31c6-2 6-10 14-10 3-12 19-15 23-4-7-3-12 1-10 6 1 6 9 8 13 7M4 38c5 0 5 4 10 4s5-4 10-4 5 4 10 4 5-4 10-4"/>',
  leaf: '<path d="M40 6C16 3 4 15 11 30 26 41 40 29 40 6Z"/><path d="M6 43 32 16m-15 17-1-10m8 1 10 1"/>',
  pumpkin: '<path d="m24 13 2-8 7 1-5 8"/><path d="M24 14C4 6 0 37 16 42c5 1 6-1 8-1s3 2 8 1C48 37 44 6 24 14Z"/><path d="M24 14c-10 7-10 21-4 28m4-28c10 7 10 21 4 28"/>',
  tree: '<path d="m24 4 11 13h-5l10 12h-7l11 12H4l11-12H8l10-12h-5Z"/><path d="M20 41v5h8v-5M14 28l19 4m-14-16 10 3"/>',
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function doodle(icon, className = "") {
  return `<svg class="holiday-doodle ${className}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${doodles[icon] || doodles.spark}</svg>`;
}

function monthCelebrations(year, month) {
  return celebrations.filter((item) => item.month === month).map((item) => ({
    ...item, day: typeof item.day === "function" ? item.day(year) : item.day,
  }));
}

/** Mount a local-time, dependency-free holiday calendar into an empty host. */
export function mountHolidays(host) {
  if (!host || typeof host.addEventListener !== "function") {
    throw new TypeError("mountHolidays requires a DOM host element.");
  }

  const now = new Date();
  let year = now.getFullYear();
  let month = now.getMonth();
  let selectedDay = monthCelebrations(year, month)[0].day;
  const months = Array.from({ length: 12 }, (_, index) =>
    new Intl.DateTimeFormat(undefined, { month: "long" }).format(new Date(2020, index, 1)));
  const weekdayFormatter = new Intl.DateTimeFormat(undefined, { weekday: "short" });
  const weekdayLongFormatter = new Intl.DateTimeFormat(undefined, { weekday: "long" });
  const weekdays = Array.from({ length: 7 }, (_, index) => new Date(2020, 5, 7 + index));
  const dateFormatter = new Intl.DateTimeFormat(undefined, { dateStyle: "full" });

  function detailMarkup() {
    const selected = monthCelebrations(year, month).filter((item) => item.day === selectedDay);
    const date = dateFormatter.format(new Date(year, month, selectedDay));
    if (!selected.length) {
      return `<div class="holiday-empty-detail">${doodle("spark")}<p class="holiday-detail-date">${escapeHTML(date)}</p><h4 class="holiday-detail-title">A fresh page for today</h4><p>Pick a marked date to discover a celebration.</p><p class="holiday-coming-soon">Book ideas coming soon</p></div>`;
    }
    return selected.map((item) => `<article class="holiday-celebration holiday-color-${item.color}">
      <div class="holiday-celebration-icon">${doodle(item.icon)}</div>
      <p class="holiday-detail-date">${escapeHTML(date)}</p>
      <h4 class="holiday-detail-title">${escapeHTML(item.name)}</h4>
      <p class="holiday-scope">${escapeHTML(item.scope)}</p>
      <p class="holiday-description">${escapeHTML(item.description)}</p>
      <p class="holiday-coming-soon">Book ideas coming soon</p>
      <a class="holiday-source" href="${escapeHTML(item.source)}" target="_blank" rel="noopener noreferrer">Explore with ${escapeHTML(item.sourceName)}</a>
    </article>`).join("");
  }

  function render(focusKey) {
    const entries = monthCelebrations(year, month);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstWeekday = new Date(year, month, 1).getDay();
    const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
    const today = new Date();
    const currentYear = today.getFullYear();
    const yearStart = Math.min(currentYear - 10, year - 5);
    const yearEnd = Math.max(currentYear + 10, year + 5);
    const cells = Array.from({ length: totalCells }, (_, index) => {
      const day = index - firstWeekday + 1;
      if (day < 1 || day > daysInMonth) return '<td class="holiday-cell holiday-cell-empty" aria-hidden="true"></td>';
      const events = entries.filter((item) => item.day === day);
      const isToday = year === today.getFullYear() && month === today.getMonth() && day === today.getDate();
      const label = `${dateFormatter.format(new Date(year, month, day))}${events.length ? `: ${events.map((event) => event.name).join(", ")}` : ""}`;
      return `<td class="holiday-cell"><button type="button" class="holiday-day${events.length ? ` holiday-day-marked holiday-color-${events[0].color}` : ""}" data-holiday-day="${day}" aria-label="${escapeHTML(label)}" aria-pressed="${day === selectedDay}"${isToday ? ' aria-current="date"' : ""}><span class="holiday-day-number">${day}</span>${events.length ? doodle(events[0].icon, "holiday-day-icon") : ""}${isToday ? '<span class="holiday-today-dot" aria-hidden="true"></span>' : ""}</button></td>`;
    });
    const rows = [];
    for (let index = 0; index < cells.length; index += 7) rows.push(`<tr>${cells.slice(index, index + 7).join("")}</tr>`);
    host.innerHTML = `<section class="holiday-calendar" aria-label="Holidays calendar">
      <div class="holiday-intro"><p class="holiday-kicker">A year of little celebrations</p><h3 class="holiday-wordart" aria-label="Holidays">${[..."Holidays"].map((letter, index) => `<span class="holiday-letter holiday-letter-${index}" aria-hidden="true">${letter}</span>`).join("")}</h3><p>Turn the page to a new month. Find something to celebrate.</p></div>
      <div class="holiday-layout"><div class="holiday-sheet">
        <div class="holiday-binding" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <div class="holiday-controls"><button type="button" class="holiday-nav" data-holiday-action="previous" aria-label="Previous month">Prev</button>
          <div class="holiday-selectors"><label class="holiday-select-label"><span class="holiday-visually-hidden">Month</span><select class="holiday-select holiday-month-select" data-holiday-month>${months.map((name, index) => `<option value="${index}"${index === month ? " selected" : ""}>${escapeHTML(name)}</option>`).join("")}</select></label><label class="holiday-select-label"><span class="holiday-visually-hidden">Year</span><select class="holiday-select holiday-year-select" data-holiday-year>${Array.from({ length: yearEnd - yearStart + 1 }, (_, index) => yearStart + index).map((value) => `<option value="${value}"${value === year ? " selected" : ""}>${value}</option>`).join("")}</select></label></div>
          <button type="button" class="holiday-nav" data-holiday-action="next" aria-label="Next month">Next</button>
        </div>
        <div class="holiday-month-caption"><span class="holiday-tap-note">Tap a doodle date!</span><button type="button" class="holiday-today" data-holiday-action="today">Back to today</button></div>
        <table class="holiday-table"><caption class="holiday-visually-hidden">${escapeHTML(months[month])} ${year}. Marked dates have a celebration.</caption><thead><tr>${weekdays.map((date) => `<th scope="col"><abbr title="${escapeHTML(weekdayLongFormatter.format(date))}">${escapeHTML(weekdayFormatter.format(date))}</abbr></th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table>
        <p class="holiday-calendar-key"><span aria-hidden="true">✳</span> Doodles mark celebrations <span class="holiday-key-dot" aria-hidden="true"></span> Today</p>
      </div><div class="holiday-discover"><div class="holiday-detail" data-holiday-detail aria-live="polite" aria-atomic="true">${detailMarkup()}</div><div class="holiday-month-picks"><h4 class="holiday-picks-heading">On this month’s page</h4>${entries.map((item) => `<button type="button" class="holiday-pick holiday-color-${item.color}" data-holiday-day="${item.day}" aria-pressed="${item.day === selectedDay}">${doodle(item.icon)}<span><span class="holiday-pick-date">${escapeHTML(months[month])} ${item.day}</span><span class="holiday-pick-name">${escapeHTML(item.name)}</span></span></button>`).join("")}</div></div></div>
      <p class="holiday-footnote">A growing collection of cultural holidays and international observances. Local traditions and dates can differ.</p>
    </section>`;
    if (focusKey) host.querySelector(focusKey)?.focus({ preventScroll: true });
  }

  function selectDay(day, focus = false) {
    selectedDay = day;
    host.querySelectorAll("[data-holiday-day]").forEach((button) => {
      button.setAttribute("aria-pressed", String(Number(button.dataset.holidayDay) === selectedDay));
    });
    host.querySelector("[data-holiday-detail]").innerHTML = detailMarkup();
    if (focus) host.querySelector(`.holiday-day[data-holiday-day="${day}"]`)?.focus({ preventScroll: true });
  }

  function handleClick(event) {
    const button = event.target.closest("button");
    if (!button || !host.contains(button)) return;
    if (button.dataset.holidayDay) {
      selectDay(Number(button.dataset.holidayDay));
      return;
    }
    const action = button.dataset.holidayAction;
    if (!action) return;
    if (action === "today") {
      const today = new Date();
      year = today.getFullYear();
      month = today.getMonth();
      selectedDay = today.getDate();
    } else {
      const nextMonth = new Date(year, month + (action === "next" ? 1 : -1), 1);
      year = nextMonth.getFullYear();
      month = nextMonth.getMonth();
      selectedDay = monthCelebrations(year, month)[0].day;
    }
    render(`[data-holiday-action="${action}"]`);
  }

  function handleChange(event) {
    if (event.target.matches("[data-holiday-month]")) month = Number(event.target.value);
    else if (event.target.matches("[data-holiday-year]")) year = Number(event.target.value);
    else return;
    selectedDay = monthCelebrations(year, month)[0].day;
    render(event.target.matches("[data-holiday-month]") ? "[data-holiday-month]" : "[data-holiday-year]");
  }

  host.addEventListener("click", handleClick);
  host.addEventListener("change", handleChange);
  render();
  return () => {
    host.removeEventListener("click", handleClick);
    host.removeEventListener("change", handleChange);
    host.replaceChildren();
  };
}
