"use strict";

const svgNamespace = "http://www.w3.org/2000/svg";
const medalTypes = [
  { key: "Gold", emoji: "🥇", label: "Gold", className: "gold", color: "#e5b323" },
  { key: "Silver", emoji: "🥈", label: "Silver", className: "silver", color: "#93aab6" },
  { key: "Bronze", emoji: "🥉", label: "Bronze", className: "bronze", color: "#bd7951" }
];
const countryPalette = ["#129ed0", "#f0bd20", "#e36b4e", "#2a9d77", "#8969ba", "#e38c38", "#3978a8", "#dd6992", "#718b4b", "#7d6b5c"];
const historicalMilestones = [
  {
    year: 1896,
    title: "Athens: women are excluded",
    text: "Women were not permitted to compete at the first modern Olympic Games. The participation chart begins at zero for women, showing how the program started as an all-male institution."
  },
  {
    year: 1900,
    title: "Paris: women enter the Games",
    text: "Women first competed at the Olympics in 1900, in a small set of sports including tennis and golf. The dataset records the start of women’s official Olympic participation."
  },
  {
    year: 1928,
    title: "Amsterdam: athletics and gymnastics open",
    text: "Women’s athletics and gymnastics were added to the Summer program. The expansion was limited and controversial, but marked a major change in the range of events open to women."
  },
  {
    year: 1960,
    title: "Rome: the women’s 800 metres returns",
    text: "The 800 metres returned to the women’s Olympic athletics program after being removed following the 1928 Games. The change expanded women’s access to distance running."
  },
  {
    year: 1972,
    title: "Munich and Title IX",
    text: "The United States enacted Title IX in 1972, prohibiting sex discrimination in federally funded education. It was not an Olympic rule, but it helped expand U.S. school and college opportunities that fed into elite sport."
  },
  {
    year: 1984,
    title: "Los Angeles: the women’s marathon debuts",
    text: "The women’s marathon became an Olympic event for the first time. Its inclusion made the program’s assumptions about women’s endurance visible—and changed them."
  },
  {
    year: 1996,
    title: "Atlanta: women’s team sports grow",
    text: "Women’s football and softball debuted at the Summer Games. More team events meant more routes into Olympic competition and a larger overall field."
  },
  {
    year: 2004,
    title: "Athens: women’s wrestling debuts",
    text: "Women’s freestyle wrestling joined the Olympic program, adding another combat sport that had previously been closed to women."
  },
  {
    year: 2012,
    title: "London: every delegation includes women",
    text: "For the first time, every participating national Olympic committee sent at least one female athlete. Women’s boxing also debuted, completing women’s participation across the sports on the Summer program."
  },
  {
    year: 2016,
    title: "Rio: the field nears parity",
    text: "Women made up 45.5% of athlete-event wins in the Rio 2016 records in this dataset. That is a share of wins, not a count of unique athletes."
  }
];

const elements = {
  dataStatus: document.getElementById("dataStatus"),
  editionCount: document.getElementById("editionCount"),
  editionRange: document.getElementById("editionRange"),
  editionPosition: document.getElementById("editionPosition"),
  firstEditionLabel: document.getElementById("firstEditionLabel"),
  lastEditionLabel: document.getElementById("lastEditionLabel"),
  playButton: document.getElementById("playButton"),
  playLabel: document.getElementById("playLabel"),
  playIcon: document.querySelector(".play-icon"),
  selectedSeason: document.getElementById("selectedSeason"),
  selectedYear: document.getElementById("selectedYear"),
  selectedCity: document.getElementById("selectedCity"),
  womenShare: document.getElementById("womenShare"),
  womenEntries: document.getElementById("womenEntries"),
  menEntries: document.getElementById("menEntries"),
  womenSports: document.getElementById("womenSports"),
  menSports: document.getElementById("menSports"),
  programTitle: document.getElementById("programTitle"),
  sportGrid: document.getElementById("sportGrid"),
  storyYear: document.getElementById("storyYear"),
  storyTitle: document.getElementById("storyTitle"),
  storyText: document.getElementById("storyText"),
  tapestryGrid: document.getElementById("tapestryGrid"),
  tapestryEdition: document.getElementById("tapestryEdition"),
  tapestryNote: document.getElementById("tapestryNote"),
  womenProgressToggle: document.getElementById("womenProgressToggle"),
  flameChart: document.getElementById("flameChart"),
  flameHeading: document.getElementById("flameHeading"),
  alluvialChart: document.getElementById("alluvialChart"),
  swarmChart: document.getElementById("swarmChart"),
  swarmEdition: document.getElementById("swarmEdition"),
  swarmChartTitle: document.getElementById("swarmChartTitle"),
  swarmLegend: document.getElementById("swarmLegend"),
  swarmNote: document.getElementById("swarmNote"),
  cartogramGrid: document.getElementById("cartogramGrid"),
  cartogramEdition: document.getElementById("cartogramEdition"),
  cartogramMeasure: document.getElementById("cartogramMeasure"),
  medalHeading: document.getElementById("medalHeading"),
  medalChart: document.getElementById("medalChart"),
  tooltip: document.getElementById("tooltip"),

  // View Navigation
  tabExplorerBtn: document.getElementById("tabExplorerBtn"),
  tabCompareBtn: document.getElementById("tabCompareBtn"),
  explorerView: document.getElementById("explorerView"),
  compareView: document.getElementById("compareView"),

  // Comparison Selectors & Delta Banner
  compareSelectA: document.getElementById("compareSelectA"),
  compareSelectB: document.getElementById("compareSelectB"),
  summaryEraA: document.getElementById("summaryEraA"),
  summaryEraB: document.getElementById("summaryEraB"),
  deltaHeadline: document.getElementById("deltaHeadline"),
  deltaNarrative: document.getElementById("deltaNarrative"),
  deltaShare: document.getElementById("deltaShare"),
  deltaShareSub: document.getElementById("deltaShareSub"),
  deltaEntries: document.getElementById("deltaEntries"),
  deltaEntriesSub: document.getElementById("deltaEntriesSub"),
  deltaSports: document.getElementById("deltaSports"),
  deltaSportsSub: document.getElementById("deltaSportsSub"),
  deltaNations: document.getElementById("deltaNations"),
  deltaNationsSub: document.getElementById("deltaNationsSub"),

  // Comparison Visualizations
  compareFlameA: document.getElementById("compareFlameA"),
  compareFlameB: document.getElementById("compareFlameB"),
  compareFlameTitleA: document.getElementById("compareFlameTitleA"),
  compareFlameTitleB: document.getElementById("compareFlameTitleB"),
  compareTapestryA: document.getElementById("compareTapestryA"),
  compareTapestryB: document.getElementById("compareTapestryB"),
  compareTapestryTitleA: document.getElementById("compareTapestryTitleA"),
  compareTapestryTitleB: document.getElementById("compareTapestryTitleB"),
  compareTapestryNoteA: document.getElementById("compareTapestryNoteA"),
  compareTapestryNoteB: document.getElementById("compareTapestryNoteB"),
  compareTapestryToggle: document.getElementById("compareTapestryToggle"),
  compareSwarmA: document.getElementById("compareSwarmA"),
  compareSwarmB: document.getElementById("compareSwarmB"),
  compareSwarmTitleA: document.getElementById("compareSwarmTitleA"),
  compareSwarmTitleB: document.getElementById("compareSwarmTitleB"),
  scoreColA: document.getElementById("scoreColA"),
  scoreColB: document.getElementById("scoreColB"),
  scoreboardBody: document.getElementById("scoreboardBody")
};

let gamesData;
let currentYearIndex = 0;
let currentSeason = "Summer";
let seasonEditions = [];
let tapestryWomenFocused = false;
let flameGender = "all";
let cartogramGender = "all";
let medalGender = "all";
let medalScope = "edition";
const chartScopes = { tapestry: "edition", flame: "edition", swarm: "edition", cartogram: "edition" };
let playbackTimer = null;
let tooltipTarget = null;

// Comparison State
let compareYearA = (function() {
  try { return Number(localStorage.getItem("compareYearA")) || 1900; } catch (e) { return 1900; }
})();
let compareYearB = (function() {
  try { return Number(localStorage.getItem("compareYearB")) || 2016; } catch (e) { return 2016; }
})();
let compareFlameGender = "all";
let compareTapestryHighlight = true;

const sportIcons = {
  Aeronautics: "✈️",
  Alpinism: "🧗",
  Archery: "🏹",
  "Art Competitions": "🎨",
  Athletics: "🏃",
  Badminton: "🏸",
  Baseball: "⚾",
  Basketball: "🏀",
  "Basque Pelota": "🎾",
  "Beach Volleyball": "🏐",
  Boxing: "🥊",
  Canoeing: "🛶",
  Cricket: "🏏",
  Croquet: "🏏",
  Cycling: "🚴",
  Diving: "🤿",
  Equestrianism: "🏇",
  Fencing: "🤺",
  Football: "⚽",
  Golf: "⛳",
  Gymnastics: "🤸",
  Handball: "🤾",
  Hockey: "🏑",
  "Jeu De Paume": "🎾",
  Judo: "🥋",
  Lacrosse: "🥍",
  "Modern Pentathlon": "🏇",
  Motorboating: "🚤",
  Polo: "🏇",
  Racquets: "🎾",
  "Rhythmic Gymnastics": "🤸",
  Roque: "🏏",
  Rowing: "🚣",
  Rugby: "🏉",
  "Rugby Sevens": "🏉",
  Sailing: "⛵",
  Shooting: "🎯",
  Softball: "🥎",
  Swimming: "🏊",
  "Synchronized Swimming": "🏊",
  "Table Tennis": "🏓",
  Taekwondo: "🥋",
  Tennis: "🎾",
  Trampolining: "🤸",
  Triathlon: "🏊",
  "Tug-Of-War": "🪢",
  Volleyball: "🏐",
  "Water Polo": "🤽",
  Weightlifting: "🏋️",
  Wrestling: "🤼"
};

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted) {
      if (character === '"' && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
    } else if (character === '"' && field.length === 0) {
      quoted = true;
    } else if (character === ",") {
      row.push(field);
      field = "";
    } else if (character === "\n" || character === "\r") {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      row.push(field);
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = "";
    } else {
      field += character;
    }
  }
  if (field.length || row.length) {
    row.push(field);
    if (row.some((cell) => cell.length > 0)) rows.push(row);
  }
  return rows;
}

function readDataset(csvText) {
  const rows = parseCsv(csvText);
  if (rows.length < 2) throw new Error("The athlete-events dataset is empty.");
  const headers = rows[0].map((header, index) => index === 0 ? header.replace(/^\uFEFF/, "") : header);
  const columns = new Map(headers.map((header, index) => [header, index]));
  const required = ["Name", "Sex", "Age", "Team", "NOC", "Year", "Season", "City", "Sport", "Event", "Medal", "region"];
  const missing = required.filter((header) => !columns.has(header));
  if (missing.length) throw new Error(`The dataset is missing required columns: ${missing.join(", ")}.`);

  const games = new Map();
  const allSports = new Set();
  let recordCount = 0;
  const value = (row, column) => row[columns.get(column)] || "";

  rows.slice(1).forEach((row) => {
    const year = Number(value(row, "Year"));
    const season = value(row, "Season");
    const sport = value(row, "Sport");
    const sex = value(row, "Sex");
    if (!Number.isFinite(year) || season !== "Summer" || !sport || (sex !== "F" && sex !== "M")) return;
    const key = `${year}|${season}`;
    if (!games.has(key)) {
      games.set(key, {
        key,
        year,
        season,
        city: value(row, "City"),
        entries: { F: 0, M: 0 },
        sports: new Map(),
        medals: [],
        countries: new Map()
      });
    }
    const game = games.get(key);
    recordCount += 1;
    game.entries[sex] += 1;
    allSports.add(sport);
    if (!game.sports.has(sport)) game.sports.set(sport, { F: 0, M: 0 });
    game.sports.get(sport)[sex] += 1;

    const medal = value(row, "Medal");
    if (!medalTypes.some((type) => type.key === medal)) return;
    const country = value(row, "region") || value(row, "Team") || value(row, "NOC") || "Unknown";
    const ageText = value(row, "Age");
    const ageValue = ageText ? Number(ageText) : NaN;
    const medalEntry = {
      athlete: value(row, "Name") || "Unknown athlete",
      country,
      noc: value(row, "NOC"),
      sport,
      event: value(row, "Event"),
      sex,
      medal,
      age: Number.isFinite(ageValue) ? ageValue : null,
      year
    };
    game.medals.push(medalEntry);

    if (!game.countries.has(country)) {
      game.countries.set(country, {
        F: { Gold: 0, Silver: 0, Bronze: 0 },
        M: { Gold: 0, Silver: 0, Bronze: 0 }
      });
    }
    game.countries.get(country)[sex][medal] += 1;
  });

  const editions = Array.from(games.values()).sort((a, b) => a.year - b.year);
  const allYears = { countries: new Map(), medals: [] };
  editions.forEach((game) => {
    game.medals.forEach((entry) => allYears.medals.push(entry));
    game.countries.forEach((medals, country) => {
      if (!allYears.countries.has(country)) {
        allYears.countries.set(country, {
          F: { Gold: 0, Silver: 0, Bronze: 0 },
          M: { Gold: 0, Silver: 0, Bronze: 0 }
        });
      }
      const totals = allYears.countries.get(country);
      ["F", "M"].forEach((sex) => {
        medalTypes.forEach((type) => { totals[sex][type.key] += medals[sex][type.key]; });
      });
    });
  });
  const sports = Array.from(allSports).sort((a, b) => a.localeCompare(b));
  return { games, editions, sports, allYears, recordCount };
}

function formatNumber(value) {
  return value.toLocaleString("en-US");
}

function getCurrentGame() {
  return seasonEditions[currentYearIndex];
}

function getChartData(chart, game) {
  return chartScopes[chart] === "all" ? gamesData.allYears : game;
}

function getChartScopeLabel(chart, game) {
  if (chartScopes[chart] !== "all") return gameLabel(game);
  const firstYear = gamesData.editions[0].year;
  const lastYear = gamesData.editions[gamesData.editions.length - 1].year;
  return `All years · ${firstYear}–${lastYear}`;
}

function getGenderName(gender) {
  if (gender === "F") return "women";
  if (gender === "M") return "men";
  return "all";
}

function getCountryMedals(game, gender) {
  return Array.from(game.countries, ([country, medals]) => {
    const totals = gender === "all" ? {
      Gold: medals.F.Gold + medals.M.Gold,
      Silver: medals.F.Silver + medals.M.Silver,
      Bronze: medals.F.Bronze + medals.M.Bronze
    } : medals[gender];
    return { country, totals, total: medalTypes.reduce((sum, type) => sum + totals[type.key], 0) };
  }).filter((item) => item.total > 0)
    .sort((a, b) => b.total - a.total || a.country.localeCompare(b.country));
}

function appendSvg(parent, name, attributes) {
  const element = document.createElementNS(svgNamespace, name);
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
  parent.appendChild(element);
  return element;
}

function makeSvg(container, width, height, label) {
  container.replaceChildren();
  const svg = document.createElementNS(svgNamespace, "svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", label);
  svg.setAttribute("preserveAspectRatio", "xMinYMin meet");
  container.appendChild(svg);
  return svg;
}

function appendSvgText(svg, x, y, text, className, anchor) {
  const element = appendSvg(svg, "text", { x, y, class: className || "", "text-anchor": anchor || "start" });
  element.textContent = text;
  return element;
}

function gameLabel(game) {
  return `${game.city} ${game.year} · ${game.season}`;
}

function showTooltip(event, target) {
  if (!target || !target.dataset.tip) return;
  tooltipTarget = target;
  elements.tooltip.textContent = target.dataset.tip;
  elements.tooltip.hidden = false;
  positionTooltip(event);
}

function positionTooltip(event) {
  if (elements.tooltip.hidden) return;
  const margin = 12;
  const bounds = elements.tooltip.getBoundingClientRect();
  elements.tooltip.style.left = `${Math.max(margin, Math.min(event.clientX + 14, window.innerWidth - bounds.width - margin))}px`;
  elements.tooltip.style.top = `${Math.max(margin, Math.min(event.clientY + 14, window.innerHeight - bounds.height - margin))}px`;
}

function hideTooltip() {
  tooltipTarget = null;
  elements.tooltip.hidden = true;
}

function initializeTooltip() {
  document.addEventListener("pointerover", (event) => {
    const target = event.target.closest("[data-tip]");
    if (target) showTooltip(event, target);
  });
  document.addEventListener("pointermove", (event) => {
    if (tooltipTarget && event.target.closest("[data-tip]") === tooltipTarget) positionTooltip(event);
  });
  document.addEventListener("pointerout", (event) => {
    if (tooltipTarget && !event.relatedTarget?.closest?.("[data-tip]")) hideTooltip();
  });
  document.addEventListener("focusin", (event) => {
    const target = event.target.closest("[data-tip]");
    if (target) {
      const bounds = target.getBoundingClientRect();
      showTooltip({ clientX: bounds.left + bounds.width / 2, clientY: bounds.top }, target);
    }
  });
  document.addEventListener("focusout", (event) => {
    if (tooltipTarget === event.target) hideTooltip();
  });
}

function renderEditionPicker() {
  if (elements.editionCount) elements.editionCount.textContent = String(gamesData.editions.length);
  currentYearIndex = 0;
  updateSeasonEditions();
}

function updateSeasonEditions(targetYear) {
  seasonEditions = gamesData.editions;
  const targetIndex = targetYear === undefined ? -1 : seasonEditions.findIndex((game) => game.year === targetYear);
  currentYearIndex = targetIndex >= 0 ? targetIndex : 0;
  if (elements.editionRange) {
    elements.editionRange.max = String(Math.max(0, seasonEditions.length - 1));
    elements.editionRange.value = String(currentYearIndex);
  }
  if (elements.firstEditionLabel) elements.firstEditionLabel.textContent = String(seasonEditions[0].year);
  if (elements.lastEditionLabel) elements.lastEditionLabel.textContent = String(seasonEditions[seasonEditions.length - 1].year);
}

function changeSeason(season, targetYear) {
  updateSeasonEditions(targetYear);
  renderAllSelectedEdition();
}

function renderMilestones() {
  const rail = document.getElementById("milestoneRail");
  if (!rail) return;
  rail.replaceChildren();
  historicalMilestones.forEach((milestone) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "milestone-chip";
    button.dataset.year = String(milestone.year);
    button.innerHTML = `<strong>${milestone.year}</strong><span>${milestone.title.split(":").slice(1).join(":").trim()}</span>`;
    button.addEventListener("click", () => {
      changeSeason("Summer", milestone.year);
      document.getElementById("participation").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    rail.appendChild(button);
  });
}

function renderStory(game) {
  if (!elements.storyYear || !elements.storyTitle || !elements.storyText) return;
  let milestone = historicalMilestones[0];
  for (const candidate of historicalMilestones) {
    if (candidate.year <= game.year) milestone = candidate;
    else break;
  }
  elements.storyYear.textContent = String(milestone.year);
  elements.storyTitle.textContent = milestone.title;
  const prefix = game.year === milestone.year && game.season === "Summer"
    ? `${game.city} ${game.year}: `
    : `For ${game.year} ${game.season}, the nearest earlier Summer milestone is ${milestone.year}: `;
  elements.storyText.textContent = `${prefix}${milestone.text}`;
  document.querySelectorAll(".milestone-chip").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.year) === milestone.year);
  });
}

function renderParticipation(game) {
  if (!elements.explorerView || !game) return;
  const women = game.entries.F;
  const men = game.entries.M;
  const total = women + men;
  const femaleShare = total ? (women / total) * 100 : 0;
  const womenSportCount = Array.from(game.sports.values()).filter((counts) => counts.F > 0).length;
  const menSportCount = Array.from(game.sports.values()).filter((counts) => counts.M > 0).length;
  const activeSportCount = Array.from(game.sports.values()).filter((counts) => counts.F > 0 || counts.M > 0).length;

  if (elements.selectedSeason) elements.selectedSeason.textContent = "Summer Olympic Games";
  if (elements.selectedYear) elements.selectedYear.textContent = String(game.year);
  if (elements.selectedCity) elements.selectedCity.textContent = game.city;
  if (elements.womenShare) elements.womenShare.textContent = `${femaleShare.toFixed(1)}%`;
  if (elements.womenEntries) elements.womenEntries.textContent = formatNumber(women);
  if (elements.menEntries) elements.menEntries.textContent = formatNumber(men);
  if (elements.womenSports) elements.womenSports.textContent = String(womenSportCount);
  if (elements.menSports) elements.menSports.textContent = String(menSportCount);
  if (elements.programTitle) {
    const inactiveSportCount = gamesData.sports.length - activeSportCount;
    elements.programTitle.textContent = `${game.year} · ${game.city} · ${activeSportCount} sports (${womenSportCount} with women) · ${inactiveSportCount} inactive`;
  }
  if (elements.editionPosition) elements.editionPosition.textContent = `Edition ${currentYearIndex + 1} of ${seasonEditions.length}`;
  if (elements.editionRange) elements.editionRange.value = String(currentYearIndex);
  if (elements.sportGrid) renderSportGrid(game);
  renderStory(game);
}

function renderSportGrid(game) {
  if (!elements.sportGrid) return;
  elements.sportGrid.replaceChildren();

  // Partition sports into active (highlighted in this edition) and inactive (not contested)
  const sportsWithData = gamesData.sports.map((sport) => {
    const counts = game.sports.get(sport) || { F: 0, M: 0 };
    const active = counts.F > 0 || counts.M > 0;
    return { sport, counts, active };
  });

  // Sort: active/highlighted sports at top in alphabetical order, inactive sports at bottom in alphabetical order
  sportsWithData.sort((a, b) => {
    if (a.active !== b.active) {
      return a.active ? -1 : 1; // active at top, inactive at bottom
    }
    return a.sport.localeCompare(b.sport); // alphabetical order A-Z
  });

  sportsWithData.forEach(({ sport, counts, active }, index) => {
    const tile = document.createElement("div");
    const womenOnly = counts.F > 0 && counts.M === 0;
    const menOnly = counts.M > 0 && counts.F === 0;
    const shared = counts.F > 0 && counts.M > 0;
    tile.className = `sport-tile ${active ? "active" : "inactive"}${womenOnly ? " women-only" : ""}${menOnly ? " men-only" : ""}${shared ? " shared" : ""}`;
    tile.style.animationDelay = `${Math.min(index * 6, 200)}ms`;
    const status = womenOnly
      ? "Women-only events"
      : menOnly
        ? "Men-only events"
        : shared
          ? "Women’s and men’s events"
          : "Not contested in this edition";
    tile.dataset.tip = `${sport} · ${status}${active ? ` · ${formatNumber(counts.F)} women, ${formatNumber(counts.M)} men` : ""}`;
    tile.setAttribute("role", "img");
    tile.setAttribute("aria-label", tile.dataset.tip);
    tile.tabIndex = 0;
    const icon = document.createElement("span");
    icon.className = "sport-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = sportIcons[sport] || "🎽";
    const name = document.createElement("span");
    name.className = "sport-name";
    name.textContent = sport;
    tile.append(icon, name);
    elements.sportGrid.appendChild(tile);
  });
}

function drawTapestryInto(container, noteEl, data, highlightWomen) {
  if (!container || !data) return;
  container.replaceChildren();
  container.classList.toggle("women-focused", highlightWomen);
  const sortedMedals = (data.medals || []).slice().sort((a, b) => {
    if (highlightWomen && a.sex !== b.sex) return a.sex === "F" ? -1 : 1;
    return medalTypes.findIndex((type) => type.key === a.medal) - medalTypes.findIndex((type) => type.key === b.medal);
  });
  const medalSummary = { Gold: 0, Silver: 0, Bronze: 0 };
  const highlightedSummary = { Gold: 0, Silver: 0, Bronze: 0 };
  let highlightedCount = 0;
  let fadedCount = 0;
  const squares = document.createDocumentFragment();
  sortedMedals.forEach((entry) => {
    medalSummary[entry.medal] += 1;
    if (entry.sex === "F") {
      highlightedSummary[entry.medal] += 1;
      highlightedCount += 1;
    } else {
      fadedCount += 1;
    }
    const square = document.createElement("span");
    square.className = `medal-square ${entry.medal.toLowerCase()}`;
    square.dataset.sex = entry.sex;
    square.dataset.tip = `${entry.athlete} · ${entry.sport} · ${entry.country} · ${entry.medal}`;
    square.setAttribute("role", "img");
    square.setAttribute("aria-label", square.dataset.tip);
    square.tabIndex = 0;
    squares.appendChild(square);
  });
  container.appendChild(squares);
  if (noteEl) {
    noteEl.textContent = highlightWomen
      ? `${formatNumber(highlightedCount)} highlighted women’s medals won (${formatNumber(highlightedSummary.Gold)} gold, ${formatNumber(highlightedSummary.Silver)} silver, ${formatNumber(highlightedSummary.Bronze)} bronze); ${formatNumber(fadedCount)} men’s medals won faded.`
      : `${formatNumber(sortedMedals.length)} medals won (${formatNumber(medalSummary.Gold)} gold, ${formatNumber(medalSummary.Silver)} silver, ${formatNumber(medalSummary.Bronze)} bronze).`;
  }
}

function renderTapestry(game) {
  if (!elements.tapestryGrid) return;
  const data = getChartData("tapestry", game);
  if (elements.tapestryEdition) elements.tapestryEdition.textContent = getChartScopeLabel("tapestry", game);
  drawTapestryInto(elements.tapestryGrid, elements.tapestryNote, data, tapestryWomenFocused);
}

function drawCompareMedalTotalsInto(container, noteEl, game, highlightWomen) {
  if (!container || !game) return;
  container.replaceChildren();

  const womenSummary = { Gold: 0, Silver: 0, Bronze: 0, Total: 0 };
  const menSummary = { Gold: 0, Silver: 0, Bronze: 0, Total: 0 };
  const allSummary = { Gold: 0, Silver: 0, Bronze: 0, Total: 0 };

  (game.medals || []).forEach((entry) => {
    if (entry.medal && allSummary[entry.medal] !== undefined) {
      allSummary[entry.medal] += 1;
      allSummary.Total += 1;
      if (entry.sex === "F") {
        womenSummary[entry.medal] += 1;
        womenSummary.Total += 1;
      } else if (entry.sex === "M") {
        menSummary[entry.medal] += 1;
        menSummary.Total += 1;
      }
    }
  });

  const displayCounts = highlightWomen ? womenSummary : allSummary;

  const row = document.createElement("div");
  row.className = "compare-medal-row";

  medalTypes.forEach((type) => {
    const stat = document.createElement("div");
    stat.className = `compare-medal-stat ${type.className}`;

    const icon = document.createElement("span");
    icon.className = "compare-medal-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = type.emoji;

    const numbers = document.createElement("div");
    numbers.className = "compare-medal-numbers";

    const count = document.createElement("strong");
    count.className = "compare-medal-count";
    count.textContent = formatNumber(displayCounts[type.key]);

    const name = document.createElement("span");
    name.className = "compare-medal-name";
    name.textContent = `${type.label}${highlightWomen ? " (Women)" : ""}`;

    numbers.append(count, name);
    stat.append(icon, numbers);
    row.appendChild(stat);
  });

  container.appendChild(row);

  if (noteEl) {
    noteEl.textContent = highlightWomen
      ? `${formatNumber(womenSummary.Total)} highlighted women’s medals won (${formatNumber(womenSummary.Gold)} gold, ${formatNumber(womenSummary.Silver)} silver, ${formatNumber(womenSummary.Bronze)} bronze); ${formatNumber(menSummary.Total)} men’s medals won.`
      : `${formatNumber(allSummary.Total)} medals won (${formatNumber(allSummary.Gold)} gold, ${formatNumber(allSummary.Silver)} silver, ${formatNumber(allSummary.Bronze)} bronze).`;
  }
}

function renderCompareTapestry(gameA, gameB, highlightWomen) {
  if (elements.compareTapestryTitleA) elements.compareTapestryTitleA.textContent = `${gameA.year} ${gameA.city}`;
  if (elements.compareTapestryTitleB) elements.compareTapestryTitleB.textContent = `${gameB.year} ${gameB.city}`;
  drawCompareMedalTotalsInto(elements.compareTapestryA, elements.compareTapestryNoteA, gameA, highlightWomen);
  drawCompareMedalTotalsInto(elements.compareTapestryB, elements.compareTapestryNoteB, gameB, highlightWomen);
}

function drawFlameInto(container, data, gender, label, idPrefix) {
  if (!container || !data || !data.medals) return;
  const filtered = data.medals.filter((entry) => gender === "all" || entry.sex === gender);
  const countryCounts = new Map();
  const sportCounts = new Map();
  const edges = new Map();
  filtered.forEach((entry) => {
    countryCounts.set(entry.country, (countryCounts.get(entry.country) || 0) + 1);
    sportCounts.set(entry.sport, (sportCounts.get(entry.sport) || 0) + 1);
    const key = `${entry.country}\u0000${entry.sport}`;
    edges.set(key, (edges.get(key) || 0) + 1);
  });
  const countries = Array.from(countryCounts, ([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 9);
  const sports = Array.from(sportCounts, ([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 8);
  const countryNames = new Set(countries.map((item) => item.name));
  const sportNames = new Set(sports.map((item) => item.name));

  const svg = makeSvg(container, 900, 720, `Radial country-to-sport medal connections for ${label}, filtered to ${getGenderName(gender)}.`);

  const defs = appendSvg(svg, "defs", {});
  const glowId = `${idPrefix}_glow`;
  const auraId = `${idPrefix}_aura`;
  const allGradId = `${idPrefix}_all`;
  const womenGradId = `${idPrefix}_women`;
  const menGradId = `${idPrefix}_men`;

  const glow = appendSvg(defs, "filter", { id: glowId, x: "-60%", y: "-60%", width: "220%", height: "220%" });
  appendSvg(glow, "feGaussianBlur", { stdDeviation: "3", result: "blur" });
  const merge = appendSvg(glow, "feMerge", {});
  appendSvg(merge, "feMergeNode", { in: "blur" });
  appendSvg(merge, "feMergeNode", { in: "SourceGraphic" });

  const auraGradient = appendSvg(defs, "linearGradient", { id: auraId, x1: "20%", y1: "100%", x2: "80%", y2: "0%" });
  appendSvg(auraGradient, "stop", { offset: "0%", "stop-color": "#ff9d24" });
  appendSvg(auraGradient, "stop", { offset: "55%", "stop-color": "#ff5439" });
  appendSvg(auraGradient, "stop", { offset: "100%", "stop-color": "#ffe36b" });

  const allGradient = appendSvg(defs, "linearGradient", { id: allGradId, x1: "0%", y1: "100%", x2: "100%", y2: "0%" });
  appendSvg(allGradient, "stop", { offset: "0%", "stop-color": "#ffb02e" });
  appendSvg(allGradient, "stop", { offset: "55%", "stop-color": "#ff5b35" });
  appendSvg(allGradient, "stop", { offset: "100%", "stop-color": "#ffd45b" });

  const womenGradient = appendSvg(defs, "linearGradient", { id: womenGradId, x1: "0%", y1: "100%", x2: "100%", y2: "0%" });
  appendSvg(womenGradient, "stop", { offset: "0%", "stop-color": "#22c8ff" });
  appendSvg(womenGradient, "stop", { offset: "100%", "stop-color": "#bf7aff" });

  const menGradient = appendSvg(defs, "linearGradient", { id: menGradId, x1: "0%", y1: "100%", x2: "100%", y2: "0%" });
  appendSvg(menGradient, "stop", { offset: "0%", "stop-color": "#ffe36b" });
  appendSvg(menGradient, "stop", { offset: "100%", "stop-color": "#ff8038" });

  const gradient = gender === "F" ? womenGradId : gender === "M" ? menGradId : allGradId;

  const centerX = 450;
  const centerY = 310;
  const orbitRadius = 210;

  appendSvg(svg, "path", {
    d: `M ${centerX} ${centerY + 114} C ${centerX - 68} ${centerY + 48}, ${centerX - 30} ${centerY - 5}, ${centerX + 2} ${centerY - 43} C ${centerX + 29} ${centerY - 77}, ${centerX + 18} ${centerY - 111}, ${centerX - 2} ${centerY - 145} C ${centerX + 78} ${centerY - 83}, ${centerX + 99} ${centerY - 7}, ${centerX + 48} ${centerY + 48} C ${centerX + 32} ${centerY + 66}, ${centerX + 34} ${centerY + 96}, ${centerX + 53} ${centerY + 114} Z`,
    class: "flame-core"
  });
  appendSvg(svg, "circle", { cx: centerX, cy: centerY, r: orbitRadius, class: "flame-orbit" });

  // torch2.png: Hand holding Olympic torch stick.
  // The torch stick is in the top-right of torch2.png (cup center at ~71.5% width, rim at ~1.5% height).
  // Centering the top-right torch stick horizontally with the circle chart (centerX)
  // and placing the rim directly under the flame core base (centerY + 114).
  const torchSize = 430;
  const torchCupXRatio = 0.715;
  const torchCupYRatio = 0.015;
  const torchCupTargetX = centerX;
  const torchCupTargetY = centerY + 175;
  const torchX = torchCupTargetX - torchSize * torchCupXRatio;
  const torchY = torchCupTargetY - torchSize * torchCupYRatio;
  const torchOpacity = 0.8;
  appendSvg(svg, "image", {
    href: "images/torch2.png",
    "xlink:href": "images/torch2.png",
    x: String(torchX),
    y: String(torchY),
    width: String(torchSize),
    height: String(torchSize),
    opacity: String(torchOpacity),
    style: `opacity: ${torchOpacity}; mix-blend-mode: multiply; pointer-events: none;`,
    class: "flame-torch",
    "aria-hidden": "true"
  });

  appendSvgText(svg, 220, 42, "Countries", "network-heading", "middle");
  appendSvgText(svg, 680, 42, "Sports", "network-heading", "middle");
  appendSvgText(svg, centerX, centerY - 2, "Olympic", "flame-center-label", "middle");
  appendSvgText(svg, centerX, centerY + 17, "Flame", "flame-center-label", "middle");

  if (!filtered.length) {
    appendSvgText(svg, centerX, centerY + 80, `No ${getGenderName(gender)} medal records for this era.`, "empty-chart-label", "middle");
    return;
  }

  const nodePoint = (index, length, start, end) => {
    const fraction = length === 1 ? 0.5 : index / (length - 1);
    const angle = (start + (end - start) * fraction) * Math.PI / 180;
    return {
      x: centerX + Math.cos(angle) * orbitRadius,
      y: centerY + Math.sin(angle) * orbitRadius,
      angle
    };
  };

  const countriesByName = new Map(countries.map((item, index) => [
    item.name,
    { ...item, ...nodePoint(index, countries.length, 110, 250) }
  ]));
  const sportsByName = new Map(sports.map((item, index) => [
    item.name,
    { ...item, ...nodePoint(index, sports.length, 290, 430) }
  ]));
  const maxEdge = Math.max(1, ...edges.values());

  edges.forEach((count, key) => {
    const [country, sport] = key.split("\u0000");
    if (!countryNames.has(country) || !sportNames.has(sport)) return;
    const source = countriesByName.get(country);
    const target = sportsByName.get(sport);
    const controlX = centerX + (source.x + target.x - centerX * 2) * 0.14;
    const controlY = centerY + (source.y + target.y - centerY * 2) * 0.14 - 34;
    const path = appendSvg(svg, "path", {
      d: `M ${source.x} ${source.y} Q ${controlX} ${controlY} ${target.x} ${target.y}`,
      class: "flame-ribbon",
      stroke: `url(#${gradient})`,
      "stroke-width": String(Math.max(1.2, Math.min(12, 1.2 + (count / maxEdge) * 10.8))),
      "stroke-opacity": String(0.24 + (count / maxEdge) * 0.68),
      filter: `url(#${glowId})`
    });
    path.dataset.tip = `${country} · ${sport} · ${formatNumber(count)} ${getGenderName(gender)} medals won`;
    path.setAttribute("tabindex", "0");
  });

  const addNode = (item, kind) => {
    const radius = 7 + Math.sqrt(item.count / Math.max(countries[0]?.count || 1, sports[0]?.count || 1)) * 11;
    const node = appendSvg(svg, "circle", {
      cx: item.x,
      cy: item.y,
      r: radius,
      class: kind === "country" ? "flame-country-node" : "flame-sport-node",
      filter: `url(#${glowId})`
    });
    node.dataset.tip = `${item.name} · ${formatNumber(item.count)} ${getGenderName(gender)} medals won`;
    node.setAttribute("tabindex", "0");
    const labelRadius = orbitRadius + 37;
    const labelX = centerX + Math.cos(item.angle) * labelRadius;
    const labelY = centerY + Math.sin(item.angle) * labelRadius + 4;
    const anchor = labelX < centerX - 8 ? "end" : labelX > centerX + 8 ? "start" : "middle";
    appendSvgText(svg, labelX, labelY, item.name, "flame-label", anchor);
  };

  countriesByName.forEach((item) => addNode(item, "country"));
  sportsByName.forEach((item) => addNode(item, "sport"));
}

function renderFlame(game) {
  if (!elements.flameChart) return;
  const data = getChartData("flame", game);
  if (elements.flameHeading) elements.flameHeading.textContent = getChartScopeLabel("flame", game);
  drawFlameInto(elements.flameChart, data, flameGender, getChartScopeLabel("flame", game), "flameMain");
}

function renderCompareFlame(gameA, gameB, gender) {
  if (elements.compareFlameTitleA) elements.compareFlameTitleA.textContent = `${gameA.year} ${gameA.city}`;
  if (elements.compareFlameTitleB) elements.compareFlameTitleB.textContent = `${gameB.year} ${gameB.city}`;
  if (elements.compareFlameA) drawFlameInto(elements.compareFlameA, gameA, gender, `${gameA.year} ${gameA.city}`, "compareFlameA");
  if (elements.compareFlameB) drawFlameInto(elements.compareFlameB, gameB, gender, `${gameB.year} ${gameB.city}`, "compareFlameB");
}

function countryColor(name) {
  let hash = 0;
  for (let index = 0; index < name.length; index += 1) hash = (hash * 31 + name.charCodeAt(index)) | 0;
  return countryPalette[Math.abs(hash) % countryPalette.length];
}

function renderAlluvial() {
  const games = gamesData.editions.filter((game) => game.season === "Summer");
  const columnGap = 86;
  const width = Math.max(1050, 70 + (games.length - 1) * columnGap);
  const chartHeight = 520;
  const svg = makeSvg(elements.alluvialChart, width, chartHeight, "Alluvial chart showing top countries' medal wins and the changing women's medal share across Summer Olympic editions.");
  const nodesByEdition = [];
  const nodeSpecs = [];
  const ribbonSpecs = [];

  games.forEach((game, gameIndex) => {
    const x = 35 + gameIndex * columnGap;
    const countries = getCountryMedals(game, "all").slice(0, 5);
    const max = Math.max(1, ...countries.map((item) => item.total));
    const nodes = new Map();
    countries.forEach((item, rank) => {
      const centerY = 35 + rank * 57;
      const height = 8 + (item.total / max) * 34;
      const y = centerY - height / 2;
      const node = { x, y, centerY, height, country: item.country, count: item.total };
      nodes.set(item.country, node);
      nodeSpecs.push({ ...node, year: game.year });
    });
    nodesByEdition.push(nodes);

    if (gameIndex > 0) {
      const previous = nodesByEdition[gameIndex - 1];
      previous.forEach((left, country) => {
        const right = nodes.get(country);
        if (!right) return;
        const linkWidth = Math.max(1, Math.min(15, 1 + Math.min(left.count, right.count) / Math.max(1, max) * 13));
        ribbonSpecs.push({
          country,
          left,
          right,
          width: linkWidth,
          fromYear: games[gameIndex - 1].year,
          toYear: game.year
        });
      });
    }
  });

  ribbonSpecs.forEach((ribbon) => {
    const path = appendSvg(svg, "path", {
      d: `M ${ribbon.left.x + 15} ${ribbon.left.centerY} C ${ribbon.left.x + columnGap * .42} ${ribbon.left.centerY}, ${ribbon.right.x - columnGap * .42} ${ribbon.right.centerY}, ${ribbon.right.x} ${ribbon.right.centerY}`,
      fill: "none",
      stroke: countryColor(ribbon.country),
      "stroke-width": ribbon.width,
      "stroke-opacity": ".38",
      class: "alluvial-ribbon"
    });
    path.dataset.tip = `${ribbon.country} · ${ribbon.fromYear} ${formatNumber(ribbon.left.count)} → ${ribbon.toYear} ${formatNumber(ribbon.right.count)} medals won`;
  });
  nodeSpecs.forEach((node) => {
    const rect = appendSvg(svg, "rect", {
      x: node.x, y: node.y, width: 15, height: node.height,
      rx: 2,
      fill: countryColor(node.country),
      class: "alluvial-node"
    });
    rect.dataset.tip = `${node.country} · ${node.year} · ${formatNumber(node.count)} medals won`;
  });
  games.forEach((game, index) => {
    appendSvgText(svg, 35 + index * columnGap + 7, 335, String(game.year), "alluvial-year", "middle");
  });
  appendSvgText(svg, 12, 20, "Leading Nations Medal Wins", "network-heading");
  const womenSharePoints = games.map((game, index) => {
    const women = game.medals.filter((entry) => entry.sex === "F").length;
    const total = game.medals.length;
    const share = total ? women / total : 0;
    return { x: 35 + index * columnGap + 7, y: 390 + (1 - share) * 75, share, year: game.year, women, total };
  });
  const linePath = womenSharePoints.map((point, index) => `${index ? "L" : "M"} ${point.x} ${point.y}`).join(" ");
  const areaPath = `${linePath} L ${womenSharePoints[womenSharePoints.length - 1].x} 485 L ${womenSharePoints[0].x} 485 Z`;
  appendSvg(svg, "path", { d: areaPath, class: "women-share-area" });
  appendSvg(svg, "path", { d: linePath, class: "women-share-line" });
  womenSharePoints.forEach((point) => {
    const circle = appendSvg(svg, "circle", { cx: point.x, cy: point.y, r: 3.5, class: "women-share-point" });
    circle.dataset.tip = `${point.year} · ${(point.share * 100).toFixed(1)}% women’s share of medal wins (${formatNumber(point.women)} of ${formatNumber(point.total)})`;
  });
  appendSvgText(svg, 12, 372, "Women’s Medal Share", "network-heading");
  appendSvgText(svg, 22, 400, "100%", "share-axis");
  appendSvgText(svg, 22, 480, "0%", "share-axis");
}

function renderSwarmLegend() {
  elements.swarmLegend.replaceChildren();
  elements.swarmLegend.setAttribute("aria-label", "Medal types");
  medalTypes.forEach((type) => {
    const legendItem = document.createElement("span");
    legendItem.textContent = `${type.emoji} ${type.label}`;
    elements.swarmLegend.appendChild(legendItem);
  });
}

function drawSwarmChart(container, allMedalists, label, svgWidth, svgHeight, maxDisplayCap) {
  if (!container) return;
  const svg = makeSvg(container, svgWidth, svgHeight, `Age distribution of medalists across ${label}, with men above the axis and women below.`);
  const totalCount = allMedalists.length;

  if (!totalCount) {
    appendSvgText(svg, svgWidth / 2, svgHeight / 2, `No medalist age records for ${label}.`, "empty-chart-label", "middle");
    return;
  }

  let displayMedalists = allMedalists;
  if (totalCount > maxDisplayCap) {
    const groups = new Map();
    allMedalists.forEach((entry) => {
      const key = `${entry.sex}|${entry.age}|${entry.medal}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(entry);
    });
    const sampleRate = maxDisplayCap / totalCount;
    const sampled = [];
    groups.forEach((groupEntries) => {
      const targetCount = Math.max(1, Math.round(groupEntries.length * sampleRate));
      const step = groupEntries.length / targetCount;
      for (let i = 0; i < targetCount; i++) {
        const item = groupEntries[Math.min(groupEntries.length - 1, Math.floor(i * step))];
        item._cohortSize = groupEntries.length;
        sampled.push(item);
      }
    });
    displayMedalists = sampled;
  }

  const ages = allMedalists.map((e) => e.age);
  const minDataAge = Math.min(...ages);
  const maxDataAge = Math.max(...ages);
  const minAge = Math.max(10, Math.floor(minDataAge / 5) * 5);
  const maxAge = Math.min(75, Math.max(minAge + 30, Math.ceil(maxDataAge / 5) * 5));

  const xLeft = 75;
  const xRight = svgWidth - 35;
  const xForAge = (age) => xLeft + ((age - minAge) / Math.max(1, maxAge - minAge)) * (xRight - xLeft);

  const ageGroups = { M: new Map(), F: new Map() };
  displayMedalists.forEach((entry) => {
    const map = ageGroups[entry.sex];
    if (!map.has(entry.age)) map.set(entry.age, []);
    map.get(entry.age).push(entry);
  });

  let maxCountAtAnyAge = 0;
  ["M", "F"].forEach((sex) => {
    ageGroups[sex].forEach((entries) => {
      if (entries.length > maxCountAtAnyAge) maxCountAtAnyAge = entries.length;
    });
  });

  let dotRadius = 3.2;
  let baseVerticalStep = 6.0;
  if (maxCountAtAnyAge > 80) {
    dotRadius = 2.0;
    baseVerticalStep = 3.6;
  } else if (maxCountAtAnyAge > 40) {
    dotRadius = 2.4;
    baseVerticalStep = 4.4;
  } else if (maxCountAtAnyAge > 18) {
    dotRadius = 2.8;
    baseVerticalStep = 5.2;
  }

  function getLanes(count) {
    if (count <= 12) return 1;
    if (count <= 28) return 2;
    if (count <= 60) return 3;
    if (count <= 100) return 4;
    return 5;
  }

  const centerY = svgHeight / 2;
  const menBaselineY = centerY - 14;
  const womenBaselineY = centerY + 14;
  const maxAvailableHeight = centerY - 44;

  appendSvg(svg, "rect", {
    x: xLeft - 15,
    y: centerY - 13,
    width: (xRight - xLeft) + 30,
    height: 26,
    rx: 4,
    fill: "#eef5f8",
    class: "swarm-axis-band"
  });

  appendSvg(svg, "line", {
    x1: xLeft - 10,
    y1: centerY,
    x2: xRight + 10,
    y2: centerY,
    class: "swarm-midline"
  });

  appendSvgText(svg, 16, 45, "Men", "swarm-group-label");
  appendSvgText(svg, 16, 60, "↑ Outward", "swarm-sublabel");
  appendSvgText(svg, 16, svgHeight - 45, "Women", "swarm-group-label");
  appendSvgText(svg, 16, svgHeight - 30, "↓ Outward", "swarm-sublabel");

  const menAges = allMedalists.filter((e) => e.sex === "M").map((e) => e.age);
  const womenAges = allMedalists.filter((e) => e.sex === "F").map((e) => e.age);
  const getMedian = (arr) => {
    if (!arr.length) return null;
    const sorted = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  };
  const menMedian = getMedian(menAges);
  const womenMedian = getMedian(womenAges);

  if (menMedian !== null) {
    const medX = xForAge(menMedian);
    appendSvg(svg, "line", {
      x1: medX, y1: 28, x2: medX, y2: centerY - 15,
      class: "swarm-median-line men"
    });
    appendSvgText(svg, medX, 22, `Median: ${menMedian.toFixed(1)} yrs`, "swarm-median-label men", "middle");
  }

  if (womenMedian !== null) {
    const medX = xForAge(womenMedian);
    appendSvg(svg, "line", {
      x1: medX, y1: centerY + 15, x2: medX, y2: svgHeight - 28,
      class: "swarm-median-line women"
    });
    appendSvgText(svg, medX, svgHeight - 14, `Median: ${womenMedian.toFixed(1)} yrs`, "swarm-median-label women", "middle");
  }

  const dotsContainer = document.createDocumentFragment();
  const medalOrder = { Bronze: 1, Silver: 2, Gold: 3 };

  ["M", "F"].forEach((sex) => {
    const isMen = sex === "M";
    const baselineY = isMen ? menBaselineY : womenBaselineY;
    const direction = isMen ? -1 : 1;

    ageGroups[sex].forEach((entries, age) => {
      entries.sort((a, b) => medalOrder[a.medal] - medalOrder[b.medal]);

      const count = entries.length;
      const numLanes = getLanes(count);
      const rows = Math.ceil(count / numLanes);

      let dy = baseVerticalStep;
      if (rows * baseVerticalStep > maxAvailableHeight) {
        dy = Math.max(2.2, maxAvailableHeight / rows);
      }

      entries.forEach((entry, i) => {
        const row = Math.floor(i / numLanes);
        const lane = i % numLanes;

        let dx = 0;
        if (numLanes === 2) {
          dx = (lane === 0 ? -2.2 : 2.2);
        } else if (numLanes === 3) {
          dx = (lane - 1) * 3.3;
        } else if (numLanes === 4) {
          dx = (lane - 1.5) * 2.8;
        } else if (numLanes === 5) {
          dx = (lane - 2) * 2.6;
        }

        const stagger = (row % 2 === 1 && numLanes > 1) ? (lane % 2 === 0 ? 0.8 : -0.8) : 0;
        const cx = xForAge(age) + dx + stagger;
        const cy = baselineY + direction * (row * dy + (dotRadius * 0.8));

        const medalColor = medalTypes.find((t) => t.key === entry.medal)?.color || "#e5b323";
        const circle = appendSvg(dotsContainer, "circle", {
          cx: cx.toFixed(1),
          cy: cy.toFixed(1),
          r: dotRadius.toFixed(1),
          fill: medalColor,
          class: "swarm-dot",
          tabindex: "0"
        });

        const yearLabel = entry.year ? ` · ${entry.year}` : "";
        const cohortTip = entry._cohortSize ? ` (1 of ${formatNumber(entry._cohortSize)} at age ${entry.age})` : "";
        circle.dataset.tip = `${entry.athlete}${yearLabel} · age ${entry.age} · ${entry.country} · ${entry.sport} · ${entry.medal}${cohortTip}`;
        circle.setAttribute("aria-label", circle.dataset.tip);
      });
    });
  });

  svg.appendChild(dotsContainer);

  const tickStep = maxAge - minAge > 45 ? 10 : 5;
  const firstTick = Math.ceil(minAge / tickStep) * tickStep;
  for (let age = firstTick; age <= maxAge; age += tickStep) {
    const x = xForAge(age);
    appendSvg(svg, "line", { x1: x, y1: centerY - 6, x2: x, y2: centerY + 6, class: "axis-tick" });
    appendSvgText(svg, x, centerY + 5, String(age), "axis-label", "middle");
  }
  appendSvgText(svg, (xLeft + xRight) / 2, centerY + 20, "Athlete age (years)", "axis-caption", "middle");
}

function renderSwarm(game) {
  if (!elements.swarmChart) return;
  const isAllYears = chartScopes.swarm === "all";
  const data = getChartData("swarm", game);
  const label = getChartScopeLabel("swarm", game);
  if (elements.swarmEdition) elements.swarmEdition.textContent = label;
  renderSwarmLegend();

  const allMedalists = data.medals.filter((entry) => entry.age !== null);
  const totalCount = allMedalists.length;

  if (isAllYears) {
    if (elements.swarmChartTitle) elements.swarmChartTitle.textContent = "Who wins, and at what age? · All years";
    if (elements.swarmNote) elements.swarmNote.textContent = `All-time distribution of ${formatNumber(totalCount)} medal wins across 120 years. Sampled proportionately across age, gender, and medal type to preserve individual dot clarity and true distribution shape without overcrowding.`;
  } else {
    if (elements.swarmChartTitle) elements.swarmChartTitle.textContent = "Who wins, and at what age?";
    if (elements.swarmNote) elements.swarmNote.textContent = `Athlete ages recorded at ${label}. Dots build outward from the central age axis to reveal peak performance age clusters.`;
  }

  drawSwarmChart(elements.swarmChart, allMedalists, label, 1000, 520, 2500);
}

function renderCompareSwarm(gameA, gameB) {
  if (elements.compareSwarmTitleA) elements.compareSwarmTitleA.textContent = `${gameA.year} ${gameA.city}`;
  if (elements.compareSwarmTitleB) elements.compareSwarmTitleB.textContent = `${gameB.year} ${gameB.city}`;
  if (elements.compareSwarmA) {
    drawSwarmChart(elements.compareSwarmA, gameA.medals.filter((e) => e.age !== null), `${gameA.year} ${gameA.city}`, 850, 360, 2500);
  }
  if (elements.compareSwarmB) {
    drawSwarmChart(elements.compareSwarmB, gameB.medals.filter((e) => e.age !== null), `${gameB.year} ${gameB.city}`, 850, 360, 2500);
  }
}

function renderCartogram(game) {
  if (!elements.cartogramGrid || !game) return;
  const data = getChartData("cartogram", game);
  if (elements.cartogramEdition) elements.cartogramEdition.textContent = getChartScopeLabel("cartogram", game);
  if (elements.cartogramMeasure) elements.cartogramMeasure.textContent = `${cartogramGender === "F" ? "Women’s" : cartogramGender === "M" ? "Men’s" : "All"} medals won`;
  const countries = getCountryMedals(data, cartogramGender).slice(0, 32);
  elements.cartogramGrid.replaceChildren();
  if (!countries.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No medals won for this selection.";
    elements.cartogramGrid.appendChild(empty);
    return;
  }
  const max = countries[0].total;
  countries.forEach((item, index) => {
    const side = Math.max(54, Math.round(44 + Math.sqrt(item.total / max) * 140));
    const tile = document.createElement("div");
    tile.className = "cartogram-tile";
    tile.style.setProperty("--tile-size", `${side}px`);
    tile.style.setProperty("--tile-color", countryColor(item.country));
    tile.style.animationDelay = `${index * 24}ms`;
    tile.dataset.tip = `${item.country} · ${formatNumber(item.total)} ${getGenderName(cartogramGender)} medals won`;
    tile.innerHTML = `<strong></strong><span></span>`;
    tile.querySelector("strong").textContent = item.country;
    tile.querySelector("span").textContent = formatNumber(item.total);
    elements.cartogramGrid.appendChild(tile);
  });
}

function renderMedals(game) {
  if (!elements.medalChart || !game) return;
  const medalData = medalScope === "all" ? gamesData.allYears : game;
  if (elements.medalHeading) {
    elements.medalHeading.textContent = medalScope === "all"
      ? `All years · ${gamesData.editions[0].year}–${gamesData.editions[gamesData.editions.length - 1].year}`
      : gameLabel(game);
  }
  const countries = getCountryMedals(medalData, medalGender).slice(0, 10);
  elements.medalChart.replaceChildren();
  if (!countries.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = `No ${getGenderName(medalGender)} medals won for ${medalScope === "all" ? "all years" : "this edition"}.`;
    elements.medalChart.appendChild(empty);
    return;
  }
  const maximum = countries[0].total;
  countries.forEach((country, index) => {
    const row = document.createElement("div");
    row.className = "medal-row";
    row.style.animationDelay = `${index * 35}ms`;
    const name = document.createElement("span");
    name.className = "country-name";
    name.textContent = country.country;
    const stack = document.createElement("div");
    stack.className = "medal-stack";
    stack.setAttribute("role", "img");
    stack.setAttribute("aria-label", `${country.country}: ${country.totals.Gold} gold, ${country.totals.Silver} silver, ${country.totals.Bronze} bronze`);
    medalTypes.forEach((type) => {
      const segment = document.createElement("span");
      segment.className = `medal-segment ${type.className}`;
      segment.style.width = `${(country.totals[type.key] / maximum) * 100}%`;
      stack.appendChild(segment);
    });
    const breakdown = document.createElement("div");
    breakdown.className = "medal-breakdown";
    medalTypes.forEach((type) => {
      const value = document.createElement("span");
      value.dataset.tip = `${country.country} · ${formatNumber(country.totals[type.key])} ${type.label}`;
      value.innerHTML = `<i aria-hidden="true">${type.emoji}</i><span>${formatNumber(country.totals[type.key])}</span>`;
      breakdown.appendChild(value);
    });
    const total = document.createElement("span");
    total.className = "medal-total";
    const number = document.createElement("strong");
    number.textContent = formatNumber(country.total);
    total.append(number, document.createTextNode(" total"));
    row.append(name, stack, breakdown, total);
    elements.medalChart.appendChild(row);
  });
}

function renderAllSelectedEdition() {
  if (!elements.explorerView) return;
  const game = getCurrentGame();
  if (!game) return;
  renderParticipation(game);
  if (chartScopes.tapestry === "edition") renderTapestry(game);
  if (elements.flameChart && chartScopes.flame === "edition") renderFlame(game);
  if (chartScopes.swarm === "edition") renderSwarm(game);
  if (chartScopes.cartogram === "edition") renderCartogram(game);
  if (medalScope === "edition") renderMedals(game);
}

function selectEdition(index) {
  currentYearIndex = Math.max(0, Math.min(index, seasonEditions.length - 1));
  renderAllSelectedEdition();
}

function getEditionByYear(year) {
  if (!seasonEditions || !seasonEditions.length) {
    if (gamesData && gamesData.editions) seasonEditions = gamesData.editions;
    else return null;
  }
  return seasonEditions.find((g) => g.year === year) || seasonEditions[0];
}

function populateCompareSelects() {
  if (!elements.compareSelectA || !elements.compareSelectB) return;
  elements.compareSelectA.replaceChildren();
  elements.compareSelectB.replaceChildren();

  seasonEditions.forEach((game) => {
    const optA = document.createElement("option");
    optA.value = String(game.year);
    optA.textContent = `${game.year} ${game.city}`;
    if (game.year === compareYearA) optA.selected = true;
    elements.compareSelectA.appendChild(optA);

    const optB = document.createElement("option");
    optB.value = String(game.year);
    optB.textContent = `${game.year} ${game.city}`;
    if (game.year === compareYearB) optB.selected = true;
    elements.compareSelectB.appendChild(optB);
  });
}

function updatePresetButtonsState() {
  document.querySelectorAll(".preset-chip").forEach((btn) => {
    const eraA = Number(btn.dataset.eraA);
    const eraB = Number(btn.dataset.eraB);
    const matches = eraA === compareYearA && eraB === compareYearB;
    btn.classList.toggle("active", matches);
  });
}

function renderScoreboard(gameA, gameB) {
  if (!elements.scoreboardBody || !gameA || !gameB) return;
  elements.scoreboardBody.replaceChildren();
  if (elements.scoreColA) elements.scoreColA.textContent = `${gameA.year} ${gameA.city}`;
  if (elements.scoreColB) elements.scoreColB.textContent = `${gameB.year} ${gameB.city}`;

  const totalEntriesA = gameA.entries.F + gameA.entries.M;
  const totalEntriesB = gameB.entries.F + gameB.entries.M;
  const shareA = totalEntriesA ? (gameA.entries.F / totalEntriesA) * 100 : 0;
  const shareB = totalEntriesB ? (gameB.entries.F / totalEntriesB) * 100 : 0;
  const diffShare = shareB - shareA;

  const diffEntriesF = gameB.entries.F - gameA.entries.F;
  const diffEntriesM = gameB.entries.M - gameA.entries.M;
  const diffEntriesTotal = totalEntriesB - totalEntriesA;

  const sportsA_F = Array.from(gameA.sports.values()).filter((c) => c.F > 0).length;
  const sportsB_F = Array.from(gameB.sports.values()).filter((c) => c.F > 0).length;
  const diffSportsF = sportsB_F - sportsA_F;

  const sportsA_M = Array.from(gameA.sports.values()).filter((c) => c.M > 0).length;
  const sportsB_M = Array.from(gameB.sports.values()).filter((c) => c.M > 0).length;
  const diffSportsM = sportsB_M - sportsA_M;

  const totalSportsA = Array.from(gameA.sports.values()).filter((c) => c.F > 0 || c.M > 0).length;
  const totalSportsB = Array.from(gameB.sports.values()).filter((c) => c.F > 0 || c.M > 0).length;
  const diffTotalSports = totalSportsB - totalSportsA;

  const nationsA_F = Array.from(gameA.countries.values()).filter((c) => (c.F.Gold + c.F.Silver + c.F.Bronze) > 0).length;
  const nationsB_F = Array.from(gameB.countries.values()).filter((c) => (c.F.Gold + c.F.Silver + c.F.Bronze) > 0).length;
  const diffNationsF = nationsB_F - nationsA_F;

  const nationsTotalA = gameA.countries.size;
  const nationsTotalB = gameB.countries.size;
  const diffNationsTotal = nationsTotalB - nationsTotalA;

  const medalsTotalA = gameA.medals.length;
  const medalsTotalB = gameB.medals.length;
  const diffMedalsTotal = medalsTotalB - medalsTotalA;

  const getMedian = (arr) => {
    if (!arr.length) return null;
    const sorted = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  };
  const womenAgesA = gameA.medals.filter((e) => e.sex === "F" && e.age !== null).map((e) => e.age);
  const womenAgesB = gameB.medals.filter((e) => e.sex === "F" && e.age !== null).map((e) => e.age);
  const menAgesA = gameA.medals.filter((e) => e.sex === "M" && e.age !== null).map((e) => e.age);
  const menAgesB = gameB.medals.filter((e) => e.sex === "M" && e.age !== null).map((e) => e.age);

  const womenMedianA = getMedian(womenAgesA);
  const womenMedianB = getMedian(womenAgesB);
  const menMedianA = getMedian(menAgesA);
  const menMedianB = getMedian(menAgesB);

  const rows = [
    {
      metric: "Women’s Share of Medals Won",
      valA: `${shareA.toFixed(1)}%`,
      valB: `${shareB.toFixed(1)}%`,
      diff: `${diffShare >= 0 ? "+" : ""}${diffShare.toFixed(1)}%`,
      kind: diffShare > 0 ? "pos" : diffShare < 0 ? "neg" : "neutral"
    },
    {
      metric: "Women’s Medals Won",
      valA: formatNumber(gameA.entries.F),
      valB: formatNumber(gameB.entries.F),
      diff: `${diffEntriesF >= 0 ? "+" : ""}${formatNumber(diffEntriesF)}`,
      kind: diffEntriesF > 0 ? "pos" : diffEntriesF < 0 ? "neg" : "neutral"
    },
    {
      metric: "Men’s Medals Won",
      valA: formatNumber(gameA.entries.M),
      valB: formatNumber(gameB.entries.M),
      diff: `${diffEntriesM >= 0 ? "+" : ""}${formatNumber(diffEntriesM)}`,
      kind: "neutral"
    },
    {
      metric: "Total Medals Won",
      valA: formatNumber(totalEntriesA),
      valB: formatNumber(totalEntriesB),
      diff: `${diffEntriesTotal >= 0 ? "+" : ""}${formatNumber(diffEntriesTotal)}`,
      kind: "neutral"
    },
    {
      metric: "Sports with Women’s Events",
      valA: String(sportsA_F),
      valB: String(sportsB_F),
      diff: `${diffSportsF >= 0 ? "+" : ""}${diffSportsF}`,
      kind: diffSportsF > 0 ? "pos" : diffSportsF < 0 ? "neg" : "neutral"
    },
    {
      metric: "Sports with Men’s Events",
      valA: String(sportsA_M),
      valB: String(sportsB_M),
      diff: `${diffSportsM >= 0 ? "+" : ""}${diffSportsM}`,
      kind: "neutral"
    },
    {
      metric: "Total Sports Contested",
      valA: String(totalSportsA),
      valB: String(totalSportsB),
      diff: `${diffTotalSports >= 0 ? "+" : ""}${diffTotalSports}`,
      kind: "neutral"
    },
    {
      metric: "Nations with Women Medalists",
      valA: String(nationsA_F),
      valB: String(nationsB_F),
      diff: `${diffNationsF >= 0 ? "+" : ""}${diffNationsF}`,
      kind: diffNationsF > 0 ? "pos" : diffNationsF < 0 ? "neg" : "neutral"
    },
    {
      metric: "Total Medal-Winning Nations",
      valA: String(nationsTotalA),
      valB: String(nationsTotalB),
      diff: `${diffNationsTotal >= 0 ? "+" : ""}${diffNationsTotal}`,
      kind: "neutral"
    },
    {
      metric: "Total Medal Wins",
      valA: formatNumber(medalsTotalA),
      valB: formatNumber(medalsTotalB),
      diff: `${diffMedalsTotal >= 0 ? "+" : ""}${formatNumber(diffMedalsTotal)}`,
      kind: "neutral"
    },
    {
      metric: "Female Medalist Median Age",
      valA: womenMedianA !== null ? `${womenMedianA.toFixed(1)} yrs` : "—",
      valB: womenMedianB !== null ? `${womenMedianB.toFixed(1)} yrs` : "—",
      diff: (womenMedianA !== null && womenMedianB !== null)
        ? `${womenMedianB - womenMedianA >= 0 ? "+" : ""}${(womenMedianB - womenMedianA).toFixed(1)} yrs`
        : "—",
      kind: "neutral"
    },
    {
      metric: "Male Medalist Median Age",
      valA: menMedianA !== null ? `${menMedianA.toFixed(1)} yrs` : "—",
      valB: menMedianB !== null ? `${menMedianB.toFixed(1)} yrs` : "—",
      diff: (menMedianA !== null && menMedianB !== null)
        ? `${menMedianB - menMedianA >= 0 ? "+" : ""}${(menMedianB - menMedianA).toFixed(1)} yrs`
        : "—",
      kind: "neutral"
    }
  ];

  rows.forEach((row) => {
    const tr = document.createElement("tr");
    const tdMetric = document.createElement("td");
    tdMetric.innerHTML = `<strong>${row.metric}</strong>`;
    const tdA = document.createElement("td");
    tdA.textContent = row.valA;
    const tdB = document.createElement("td");
    tdB.textContent = row.valB;
    const tdDiff = document.createElement("td");
    if (row.kind === "pos") {
      tdDiff.innerHTML = `<span class="score-badge-pos">${row.diff}</span>`;
    } else if (row.kind === "neg") {
      tdDiff.innerHTML = `<span class="score-badge-neg">${row.diff}</span>`;
    } else {
      tdDiff.innerHTML = `<span class="score-badge-neutral">${row.diff}</span>`;
    }
    tr.append(tdMetric, tdA, tdB, tdDiff);
    elements.scoreboardBody.appendChild(tr);
  });
}

function renderComparison() {
  if (!elements.compareView) return;
  const gameA = getEditionByYear(compareYearA);
  const gameB = getEditionByYear(compareYearB);
  if (!gameA || !gameB) return;

  // 1. Selector box summaries
  if (elements.summaryEraA) {
    const totalA = gameA.entries.F + gameA.entries.M;
    const shareA = totalA ? ((gameA.entries.F / totalA) * 100).toFixed(1) : "0.0";
    elements.summaryEraA.innerHTML = `<span><strong>${formatNumber(totalA)}</strong> medals won (${shareA}% by women)</span> · <span><strong>${gameA.sports.size}</strong> sports</span> · <span><strong>${gameA.countries.size}</strong> medal nations</span>`;
  }
  if (elements.summaryEraB) {
    const totalB = gameB.entries.F + gameB.entries.M;
    const shareB = totalB ? ((gameB.entries.F / totalB) * 100).toFixed(1) : "0.0";
    elements.summaryEraB.innerHTML = `<span><strong>${formatNumber(totalB)}</strong> medals won (${shareB}% by women)</span> · <span><strong>${gameB.sports.size}</strong> sports</span> · <span><strong>${gameB.countries.size}</strong> medal nations</span>`;
  }

  // 2. Statistical deltas for Hero Delta Banner
  const totalA = gameA.entries.F + gameA.entries.M;
  const totalB = gameB.entries.F + gameB.entries.M;
  const shareA = totalA ? (gameA.entries.F / totalA) * 100 : 0;
  const shareB = totalB ? (gameB.entries.F / totalB) * 100 : 0;
  const diffShare = shareB - shareA;

  const diffEntries = gameB.entries.F - gameA.entries.F;

  const sportsA_F = Array.from(gameA.sports.values()).filter((c) => c.F > 0).length;
  const sportsB_F = Array.from(gameB.sports.values()).filter((c) => c.F > 0).length;
  const diffSports = sportsB_F - sportsA_F;

  const nationsA_F = Array.from(gameA.countries.values()).filter((c) => (c.F.Gold + c.F.Silver + c.F.Bronze) > 0).length;
  const nationsB_F = Array.from(gameB.countries.values()).filter((c) => (c.F.Gold + c.F.Silver + c.F.Bronze) > 0).length;
  const diffNations = nationsB_F - nationsA_F;

  if (elements.deltaShare) elements.deltaShare.textContent = `${diffShare >= 0 ? "+" : ""}${diffShare.toFixed(1)}%`;
  if (elements.deltaShareSub) elements.deltaShareSub.textContent = `${shareA.toFixed(1)}% → ${shareB.toFixed(1)}%`;

  if (elements.deltaEntries) elements.deltaEntries.textContent = `${diffEntries >= 0 ? "+" : ""}${formatNumber(diffEntries)}`;
  if (elements.deltaEntriesSub) elements.deltaEntriesSub.textContent = `${formatNumber(gameA.entries.F)} → ${formatNumber(gameB.entries.F)}`;

  if (elements.deltaSports) elements.deltaSports.textContent = `${diffSports >= 0 ? "+" : ""}${diffSports}`;
  if (elements.deltaSportsSub) elements.deltaSportsSub.textContent = `${sportsA_F} → ${sportsB_F}`;

  if (elements.deltaNations) elements.deltaNations.textContent = `${diffNations >= 0 ? "+" : ""}${diffNations}`;
  if (elements.deltaNationsSub) elements.deltaNationsSub.textContent = `${nationsA_F} → ${nationsB_F}`;

  const spanYears = Math.abs(gameB.year - gameA.year);
  if (elements.deltaHeadline) {
    elements.deltaHeadline.textContent = `From ${shareA.toFixed(1)}% to ${shareB.toFixed(1)}%: How the Field Transformed Across ${spanYears} Years`;
  }
  if (elements.deltaNarrative) {
    elements.deltaNarrative.textContent = `Between ${gameA.city} ${gameA.year} and ${gameB.city} ${gameB.year}, female athlete participation shifted by ${diffShare >= 0 ? "+" : ""}${diffShare.toFixed(1)} percentage points, with women’s events expanding into ${diffSports >= 0 ? "+" : ""}${diffSports} additional sports.`;
  }

  // 3. Render comparative visualizations
  const btnA = document.getElementById("flameViewBtnA");
  if (btnA) btnA.textContent = `${gameA.year}`;
  const btnB = document.getElementById("flameViewBtnB");
  if (btnB) btnB.textContent = `${gameB.year}`;

  renderCompareFlame(gameA, gameB, compareFlameGender);
  renderCompareTapestry(gameA, gameB, compareTapestryHighlight);
  renderCompareSwarm(gameA, gameB);
  renderScoreboard(gameA, gameB);
}

function renderMilestoneRailAndAlluvial() {
  renderMilestones();
  if (elements.alluvialChart) renderAlluvial();
  else console.warn("Rising Tide chart skipped because its container is missing from the page.");
}

function stopPlayback() {
  if (playbackTimer !== null) {
    window.clearInterval(playbackTimer);
    playbackTimer = null;
  }
  if (elements.playButton) elements.playButton.setAttribute("aria-pressed", "false");
  if (elements.playLabel) elements.playLabel.textContent = "Play timeline";
  if (elements.playIcon) elements.playIcon.textContent = "▶";
}

function togglePlayback() {
  if (playbackTimer !== null) {
    stopPlayback();
    return;
  }
  if (elements.playButton) elements.playButton.setAttribute("aria-pressed", "true");
  if (elements.playLabel) elements.playLabel.textContent = "Pause timeline";
  if (elements.playIcon) elements.playIcon.textContent = "Ⅱ";
  playbackTimer = window.setInterval(() => {
    selectEdition((currentYearIndex + 1) % seasonEditions.length);
  }, 1100);
}

function setPressedButton(button, selector) {
  document.querySelectorAll(selector).forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
}

function initializeControls() {
  // Explorer-specific controls
  if (elements.explorerView) {
    // If URL hash points to compare view from old links, redirect to the standalone compare page
    if (window.location.hash === "#compare" || window.location.hash === "#era-comparison") {
      window.location.replace("compare.html");
      return;
    }

    renderEditionPicker();
    renderMilestoneRailAndAlluvial();
    if (elements.playButton) elements.playButton.addEventListener("click", togglePlayback);
    document.querySelectorAll(".season-button").forEach((button) => {
      button.addEventListener("click", () => changeSeason(button.dataset.season));
    });
    if (elements.editionRange) elements.editionRange.addEventListener("input", () => selectEdition(Number(elements.editionRange.value)));
    if (elements.womenProgressToggle) {
      elements.womenProgressToggle.addEventListener("change", () => {
        tapestryWomenFocused = elements.womenProgressToggle.checked;
        renderTapestry(getCurrentGame());
      });
    }
    document.querySelectorAll("[data-flame-gender]").forEach((button) => {
      button.addEventListener("click", () => {
        flameGender = button.dataset.flameGender;
        setPressedButton(button, "[data-flame-gender]");
        renderFlame(getCurrentGame());
      });
    });
    document.querySelectorAll("[data-map-gender]").forEach((button) => {
      button.addEventListener("click", () => {
        cartogramGender = button.dataset.mapGender;
        setPressedButton(button, "[data-map-gender]");
        renderCartogram(getCurrentGame());
      });
    });
    document.querySelectorAll("[data-medal-gender]").forEach((button) => {
      button.addEventListener("click", () => {
        medalGender = button.dataset.medalGender;
        setPressedButton(button, "[data-medal-gender]");
        renderMedals(getCurrentGame());
      });
    });
    document.querySelectorAll("[data-medal-scope]").forEach((button) => {
      button.addEventListener("click", () => {
        medalScope = button.dataset.medalScope;
        setPressedButton(button, "[data-medal-scope]");
        renderMedals(getCurrentGame());
      });
    });
    document.querySelectorAll("[data-chart-scope]").forEach((button) => {
      button.addEventListener("click", () => {
        const chart = button.dataset.chartScope;
        chartScopes[chart] = button.dataset.scope;
        setPressedButton(button, `[data-chart-scope="${chart}"]`);
        const game = getCurrentGame();
        if (chart === "tapestry") renderTapestry(game);
        else if (chart === "flame") renderFlame(game);
        else if (chart === "swarm") renderSwarm(game);
        else if (chart === "cartogram") renderCartogram(game);
      });
    });
  }

  // Tooltips work on both pages
  initializeTooltip();

  // Comparison-specific controls
  if (elements.compareView) {
    // If URL hash points to explorer from old links, redirect to index page
    if (window.location.hash === "#explorer") {
      window.location.replace("index.html");
      return;
    }

    // Comparison Selectors & Presets
    if (elements.compareSelectA) {
      elements.compareSelectA.addEventListener("change", () => {
        compareYearA = Number(elements.compareSelectA.value);
        try { localStorage.setItem("compareYearA", String(compareYearA)); } catch (e) {}
        updatePresetButtonsState();
        renderComparison();
      });
    }
    if (elements.compareSelectB) {
      elements.compareSelectB.addEventListener("change", () => {
        compareYearB = Number(elements.compareSelectB.value);
        try { localStorage.setItem("compareYearB", String(compareYearB)); } catch (e) {}
        updatePresetButtonsState();
        renderComparison();
      });
    }
    document.querySelectorAll(".preset-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        compareYearA = Number(btn.dataset.eraA);
        compareYearB = Number(btn.dataset.eraB);
        try {
          localStorage.setItem("compareYearA", String(compareYearA));
          localStorage.setItem("compareYearB", String(compareYearB));
        } catch (e) {}
        if (elements.compareSelectA) elements.compareSelectA.value = String(compareYearA);
        if (elements.compareSelectB) elements.compareSelectB.value = String(compareYearB);
        updatePresetButtonsState();
        renderComparison();
      });
    });

    // Comparative Flame Gender Filter
    document.querySelectorAll("[data-compare-flame-gender]").forEach((btn) => {
      btn.addEventListener("click", () => {
        compareFlameGender = btn.dataset.compareFlameGender;
        setPressedButton(btn, "[data-compare-flame-gender]");
        const gameA = getEditionByYear(compareYearA);
        const gameB = getEditionByYear(compareYearB);
        renderCompareFlame(gameA, gameB, compareFlameGender);
      });
    });

    // Comparative Tapestry / Medal Totals Highlight Toggle
    if (elements.compareTapestryToggle) {
      elements.compareTapestryToggle.checked = compareTapestryHighlight;
      elements.compareTapestryToggle.addEventListener("change", () => {
        compareTapestryHighlight = elements.compareTapestryToggle.checked;
        const gameA = getEditionByYear(compareYearA);
        const gameB = getEditionByYear(compareYearB);
        renderCompareTapestry(gameA, gameB, compareTapestryHighlight);
      });
    }

    // Comparative Flame View Toggle (Both / Era A / Era B)
    document.querySelectorAll("[data-flame-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.dataset.flameView;
        setPressedButton(btn, "[data-flame-view]");
        const stack = document.getElementById("compareFlameStack");
        if (stack) stack.dataset.activeView = view;
      });
    });

    // Comparative Swarm Layout Toggle (Stacked / Side-by-side)
    document.querySelectorAll("[data-swarm-layout]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const layout = btn.dataset.swarmLayout;
        setPressedButton(btn, "[data-swarm-layout]");
        const container = document.getElementById("compareSwarmContainer");
        if (container) container.dataset.layout = layout;
      });
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopPlayback();
  });
}

function setVisualizationControlsDisabled(disabled) {
  document.querySelectorAll(
    "#editionRange, #playButton, #womenProgressToggle, .season-button, [data-flame-gender], [data-map-gender], [data-medal-gender], [data-medal-scope], [data-chart-scope], .compare-select, .preset-chip, [data-compare-flame-gender], [data-flame-view], [data-swarm-layout], #compareTapestryToggle"
  ).forEach((control) => { control.disabled = disabled; });
}

async function loadData() {
  setVisualizationControlsDisabled(true);
  try {
    const response = await fetch("cleaned_athlete_events.csv");
    if (!response.ok) throw new Error(`Dataset request failed (${response.status}).`);
    await initializeDataset(await response.text());
  } catch (error) {
    if (elements.dataStatus) elements.dataStatus.textContent = `Unable to load Olympic data automatically: ${error.message}`;
    console.error(error);
  }
}

async function initializeDataset(csvText) {
  gamesData = readDataset(csvText);
  seasonEditions = gamesData.editions;
  initializeControls();

  if (elements.explorerView) {
    renderEditionPicker();
    renderMilestoneRailAndAlluvial();
    renderAllSelectedEdition();
  }

  if (elements.compareView) {
    populateCompareSelects();
    renderComparison();
  }

  setVisualizationControlsDisabled(false);
  const first = gamesData.editions[0];
  const last = gamesData.editions[gamesData.editions.length - 1];
  if (elements.dataStatus) {
    elements.dataStatus.textContent = `${formatNumber(gamesData.recordCount)} athlete records loaded · ${gamesData.editions.length} Summer Olympic editions · ${first.year}–${last.year}`;
  }
}

loadData();
