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
  tapestrySummaryPills: document.getElementById("tapestrySummaryPills"),
  womenProgressToggle: document.getElementById("womenProgressToggle"),
  milestoneSelect: document.getElementById("milestoneSelect"),
  prevMilestoneBtn: document.getElementById("prevMilestoneBtn"),
  nextMilestoneBtn: document.getElementById("nextMilestoneBtn"),
  sportFilterBar: document.getElementById("sportFilterBar"),
  sportFilterLabel: document.getElementById("sportFilterLabel"),
  clearSportFilterBtn: document.getElementById("clearSportFilterBtn"),
  alluvialChart: document.getElementById("alluvialChart"),
  swarmChart: document.getElementById("swarmChart"),
  swarmEdition: document.getElementById("swarmEdition"),
  swarmChartTitle: document.getElementById("swarmChartTitle"),
  swarmLegend: document.getElementById("swarmLegend"),
  swarmNote: document.getElementById("swarmNote"),
  nationsEdition: document.getElementById("nationsEdition"),
  nationsSubtitle: document.getElementById("nationsSubtitle"),
  nationsFootnote: document.getElementById("nationsFootnote"),
  cartogramGrid: document.getElementById("cartogramGrid"),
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
  compareSportsDiffSubtitle: document.getElementById("compareSportsDiffSubtitle"),
  compareSportsDiffBody: document.getElementById("compareSportsDiffBody"),
  compareSportSelect: document.getElementById("compareSportSelect"),
  compareClearSportBtn: document.getElementById("compareClearSportBtn"),
  compareTapestryA: document.getElementById("compareTapestryA"),
  compareTapestryB: document.getElementById("compareTapestryB"),
  compareTapestryTitleA: document.getElementById("compareTapestryTitleA"),
  compareTapestryTitleB: document.getElementById("compareTapestryTitleB"),
  compareTapestryNoteA: document.getElementById("compareTapestryNoteA"),
  compareTapestryNoteB: document.getElementById("compareTapestryNoteB"),
  compareTapestryToggle: document.getElementById("compareTapestryToggle"),
  compareSwarmSubtitle: document.getElementById("compareSwarmSubtitle"),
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
let selectedSport = null;
let sportVisibility = "active";
let nationsView = "bars";
let nationsGender = "all";
const chartScopes = { tapestry: "edition", swarm: "edition", nations: "edition" };
let playbackTimer = null;
let tooltipTarget = null;

// Comparison State
let compareYearA = (function() {
  try { return Number(localStorage.getItem("compareYearA")) || 1900; } catch (e) { return 1900; }
})();
let compareYearB = (function() {
  try { return Number(localStorage.getItem("compareYearB")) || 2016; } catch (e) { return 2016; }
})();
let compareSelectedSport = "all";
let compareShowShared = false;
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
  const sportFirstWomenYear = new Map();
  editions.forEach((game) => {
    game.sports.forEach((counts, sport) => {
      if (counts.F > 0 && !sportFirstWomenYear.has(sport)) {
        sportFirstWomenYear.set(sport, game.year);
      }
    });
  });
  return { games, editions, sports, allYears, sportFirstWomenYear, recordCount };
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

function getFilteredMedals(data, sportFilter) {
  const medals = (data && data.medals) ? data.medals : [];
  if (!sportFilter || sportFilter === "all") return medals;
  return medals.filter((entry) => entry.sport === sportFilter);
}

function getCountryMedals(game, gender, sportFilter) {
  if (sportFilter && sportFilter !== "all") {
    const map = new Map();
    getFilteredMedals(game, sportFilter).forEach((entry) => {
      if (gender !== "all" && entry.sex !== gender) return;
      if (!map.has(entry.country)) {
        map.set(entry.country, { Gold: 0, Silver: 0, Bronze: 0 });
      }
      map.get(entry.country)[entry.medal] += 1;
    });
    return Array.from(map, ([country, totals]) => ({
      country,
      totals,
      total: medalTypes.reduce((sum, type) => sum + totals[type.key], 0)
    })).filter((item) => item.total > 0)
      .sort((a, b) => b.total - a.total || a.country.localeCompare(b.country));
  }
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
  if (!elements.milestoneSelect) return;
  elements.milestoneSelect.replaceChildren();
  historicalMilestones.forEach((milestone) => {
    const opt = document.createElement("option");
    opt.value = String(milestone.year);
    const subtitle = milestone.title.includes(":")
      ? milestone.title.split(":").slice(1).join(":").trim()
      : milestone.title;
    opt.textContent = `${milestone.year} · ${subtitle}`;
    elements.milestoneSelect.appendChild(opt);
  });
}

function getActiveMilestoneIndex(year) {
  let idx = 0;
  for (let i = 0; i < historicalMilestones.length; i += 1) {
    if (historicalMilestones[i].year <= year) idx = i;
    else break;
  }
  return idx;
}

function renderStory(game) {
  if (!elements.storyYear || !elements.storyTitle || !elements.storyText) return;
  const milestoneIdx = getActiveMilestoneIndex(game.year);
  const milestone = historicalMilestones[milestoneIdx];
  elements.storyYear.textContent = String(milestone.year);
  elements.storyTitle.textContent = milestone.title;
  const prefix = game.year === milestone.year && game.season === "Summer"
    ? `${game.city} ${game.year}: `
    : `Nearest milestone (${milestone.year}): `;
  elements.storyText.textContent = `${prefix}${milestone.text}`;
  if (elements.milestoneSelect) elements.milestoneSelect.value = String(milestone.year);
  if (elements.prevMilestoneBtn) elements.prevMilestoneBtn.disabled = milestoneIdx <= 0;
  if (elements.nextMilestoneBtn) elements.nextMilestoneBtn.disabled = milestoneIdx >= historicalMilestones.length - 1;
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

function updateSportFilterBar() {
  if (!elements.sportFilterBar) return;
  if (selectedSport) {
    elements.sportFilterBar.hidden = false;
    if (elements.sportFilterLabel) {
      elements.sportFilterLabel.textContent = `Filtered by sport: ${selectedSport}`;
    }
  } else {
    elements.sportFilterBar.hidden = true;
  }
}

function toggleSportFilter(sport) {
  selectedSport = selectedSport === sport ? null : sport;
  updateSportFilterBar();
  const game = getCurrentGame();
  if (!game) return;
  renderSportGrid(game);
  renderTapestry(game);
  renderSwarm(game);
  renderNations(game);
}

function renderSportGrid(game) {
  if (!elements.sportGrid) return;
  elements.sportGrid.replaceChildren();
  updateSportFilterBar();

  // Partition sports into active (highlighted in this edition) and inactive (not contested)
  const sportsWithData = gamesData.sports.map((sport) => {
    const counts = game.sports.get(sport) || { F: 0, M: 0 };
    const active = counts.F > 0 || counts.M > 0;
    const isWomenDebut = gamesData.sportFirstWomenYear && gamesData.sportFirstWomenYear.get(sport) === game.year;
    return { sport, counts, active, isWomenDebut };
  });

  // Sort: active/highlighted sports at top in alphabetical order, inactive sports at bottom in alphabetical order
  sportsWithData.sort((a, b) => {
    if (a.active !== b.active) {
      return a.active ? -1 : 1; // active at top, inactive at bottom
    }
    return a.sport.localeCompare(b.sport); // alphabetical order A-Z
  });

  const visibleSports = sportVisibility === "active"
    ? sportsWithData.filter((item) => item.active || item.sport === selectedSport)
    : sportsWithData;

  visibleSports.forEach(({ sport, counts, active, isWomenDebut }, index) => {
    const tile = document.createElement(active ? "button" : "div");
    if (active) tile.type = "button";
    const womenOnly = counts.F > 0 && counts.M === 0;
    const menOnly = counts.M > 0 && counts.F === 0;
    const shared = counts.F > 0 && counts.M > 0;
    const isSelected = selectedSport === sport;
    tile.className = `sport-tile ${active ? "active" : "inactive"}${womenOnly ? " women-only" : ""}${menOnly ? " men-only" : ""}${shared ? " shared" : ""}${isWomenDebut ? " debut-women" : ""}${isSelected ? " selected" : ""}`;
    tile.style.animationDelay = `${Math.min(index * 6, 200)}ms`;
    const status = womenOnly
      ? "Women-only events"
      : menOnly
        ? "Men-only events"
        : shared
          ? "Women’s and men’s events"
          : "Not contested in this edition";
    const debutText = isWomenDebut ? " · First edition with women" : "";
    tile.dataset.tip = `${sport} · ${status}${active ? ` · ${formatNumber(counts.F)} women, ${formatNumber(counts.M)} men entries` : ""}${debutText}${active ? " (click to filter)" : ""}`;
    tile.setAttribute("aria-label", tile.dataset.tip);
    if (active) {
      tile.setAttribute("aria-pressed", String(isSelected));
      tile.addEventListener("click", () => toggleSportFilter(sport));
    } else {
      tile.setAttribute("role", "img");
      tile.tabIndex = 0;
    }
    if (isWomenDebut) {
      const badge = document.createElement("span");
      badge.className = "sport-new-badge";
      badge.textContent = "New";
      badge.setAttribute("aria-hidden", "true");
      tile.appendChild(badge);
    }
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

function drawTapestryInto(container, noteEl, medals, highlightWomen, sportLabel) {
  if (!container) return;
  container.replaceChildren();
  container.classList.toggle("women-focused", highlightWomen);
  const sortedMedals = (medals || []).slice().sort((a, b) => {
    if (highlightWomen && a.sex !== b.sex) return a.sex === "F" ? -1 : 1;
    return medalTypes.findIndex((type) => type.key === a.medal) - medalTypes.findIndex((type) => type.key === b.medal);
  });
  const medalSummary = { Gold: 0, Silver: 0, Bronze: 0 };
  const highlightedSummary = { Gold: 0, Silver: 0, Bronze: 0 };
  let highlightedCount = 0;
  let fadedCount = 0;
  sortedMedals.forEach((entry) => {
    medalSummary[entry.medal] += 1;
    if (entry.sex === "F") {
      highlightedSummary[entry.medal] += 1;
      highlightedCount += 1;
    } else {
      fadedCount += 1;
    }
  });

  if (elements.tapestrySummaryPills) {
    elements.tapestrySummaryPills.replaceChildren();
    const activeSummary = highlightWomen ? highlightedSummary : medalSummary;
    medalTypes.forEach((type) => {
      const pill = document.createElement("span");
      pill.className = `tapestry-pill ${type.className}`;
      pill.textContent = `${type.emoji} ${formatNumber(activeSummary[type.key])}`;
      pill.dataset.tip = `${type.label}${highlightWomen ? " (Women)" : ""}: ${formatNumber(activeSummary[type.key])}`;
      elements.tapestrySummaryPills.appendChild(pill);
    });
  }

  // Scale waffle grid to <= 240 squares so high-volume views stay calm and fast
  const step = Math.max(1, Math.ceil(sortedMedals.length / 240));
  const squares = document.createDocumentFragment();
  for (let i = 0; i < sortedMedals.length; i += step) {
    const entry = sortedMedals[i];
    const square = document.createElement("span");
    square.className = `medal-square ${entry.medal.toLowerCase()}`;
    square.dataset.sex = entry.sex;
    square.dataset.tip = step === 1
      ? `${entry.athlete} · ${entry.sport} · ${entry.country} · ${entry.medal}`
      : `~${step} medalists (${entry.medal} · ${entry.sex === "F" ? "Women" : "Men"})`;
    square.setAttribute("role", "img");
    square.setAttribute("aria-label", square.dataset.tip);
    square.tabIndex = 0;
    squares.appendChild(square);
  }
  container.appendChild(squares);
  const prefix = sportLabel ? `${sportLabel}: ` : "";
  const scaleLabel = step === 1 ? "1 square = 1 medalist" : `1 square ≈ ${step} medalists`;
  if (noteEl) {
    if (!sortedMedals.length) {
      noteEl.textContent = `${prefix}No medalist records for this selection.`;
      return;
    }
    noteEl.textContent = highlightWomen
      ? `${prefix}${scaleLabel} · ${formatNumber(highlightedCount)} women’s medals (${formatNumber(fadedCount)} men’s dimmed).`
      : `${prefix}${scaleLabel} · ${formatNumber(sortedMedals.length)} total medalist records.`;
  }
}

function renderTapestry(game) {
  if (!elements.tapestryGrid) return;
  const data = getChartData("tapestry", game);
  const medals = getFilteredMedals(data, selectedSport);
  const scopeLabel = getChartScopeLabel("tapestry", game);
  if (elements.tapestryEdition) {
    elements.tapestryEdition.textContent = selectedSport ? `${scopeLabel} · ${selectedSport}` : scopeLabel;
  }
  drawTapestryInto(elements.tapestryGrid, elements.tapestryNote, medals, tapestryWomenFocused, selectedSport);
}

function drawCompareMedalTotalsInto(container, noteEl, game, highlightWomen, sportFilter) {
  if (!container || !game) return;
  container.replaceChildren();

  const womenSummary = { Gold: 0, Silver: 0, Bronze: 0, Total: 0 };
  const menSummary = { Gold: 0, Silver: 0, Bronze: 0, Total: 0 };
  const allSummary = { Gold: 0, Silver: 0, Bronze: 0, Total: 0 };

  getFilteredMedals(game, sportFilter).forEach((entry) => {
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

  const prefix = sportFilter && sportFilter !== "all" ? `${sportFilter}: ` : "";
  if (noteEl) {
    if (!allSummary.Total) {
      noteEl.textContent = `${prefix}No medalist records in ${game.year} ${game.city}.`;
      return;
    }
    noteEl.textContent = highlightWomen
      ? `${prefix}${formatNumber(womenSummary.Total)} women’s medalist records (${formatNumber(womenSummary.Gold)} gold, ${formatNumber(womenSummary.Silver)} silver, ${formatNumber(womenSummary.Bronze)} bronze); ${formatNumber(menSummary.Total)} men’s.`
      : `${prefix}${formatNumber(allSummary.Total)} medalist records (${formatNumber(allSummary.Gold)} gold, ${formatNumber(allSummary.Silver)} silver, ${formatNumber(allSummary.Bronze)} bronze).`;
  }
}

function renderCompareTapestry(gameA, gameB, highlightWomen) {
  const sportLabel = compareSelectedSport !== "all" ? ` · ${compareSelectedSport}` : "";
  if (elements.compareTapestryTitleA) elements.compareTapestryTitleA.textContent = `${gameA.year} ${gameA.city}${sportLabel}`;
  if (elements.compareTapestryTitleB) elements.compareTapestryTitleB.textContent = `${gameB.year} ${gameB.city}${sportLabel}`;
  drawCompareMedalTotalsInto(elements.compareTapestryA, elements.compareTapestryNoteA, gameA, highlightWomen, compareSelectedSport);
  drawCompareMedalTotalsInto(elements.compareTapestryB, elements.compareTapestryNoteB, gameB, highlightWomen, compareSelectedSport);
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
  const menBaselineY = centerY - 23;
  const womenBaselineY = centerY + 24;
  const maxAvailableHeight = centerY - 54;

  appendSvg(svg, "rect", {
    x: xLeft - 15,
    y: centerY - 20,
    width: (xRight - xLeft) + 30,
    height: 40,
    rx: 5,
    fill: "#f5f3ee",
    class: "swarm-axis-band"
  });

  appendSvg(svg, "line", {
    x1: xLeft - 10,
    y1: centerY - 11,
    x2: xRight + 10,
    y2: centerY - 11,
    class: "swarm-midline"
  });

  appendSvgText(svg, 16, 45, "Men", "swarm-group-label men");
  appendSvgText(svg, 16, 60, "↑ Outward", "swarm-sublabel");
  appendSvgText(svg, 16, svgHeight - 45, "Women", "swarm-group-label women");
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
      x1: medX, y1: 28, x2: medX, y2: centerY - 21,
      class: "swarm-median-line men"
    });
    appendSvgText(svg, medX, 22, `Median: ${menMedian.toFixed(1)} yrs`, "swarm-median-label men", "middle");
  } else {
    appendSvgText(svg, (xLeft + xRight) / 2, centerY * 0.52, `No male medalist records for ${label}`, "empty-chart-label", "middle");
  }

  if (womenMedian !== null) {
    const medX = xForAge(womenMedian);
    appendSvg(svg, "line", {
      x1: medX, y1: centerY + 21, x2: medX, y2: svgHeight - 28,
      class: "swarm-median-line women"
    });
    appendSvgText(svg, medX, svgHeight - 14, `Median: ${womenMedian.toFixed(1)} yrs`, "swarm-median-label women", "middle");
  } else {
    appendSvgText(svg, (xLeft + xRight) / 2, centerY + (svgHeight - centerY) * 0.5, `No female competitors in ${label} (scrub to 1900+)`, "empty-chart-label", "middle");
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
    appendSvg(svg, "line", { x1: x, y1: centerY - 14, x2: x, y2: centerY - 8, class: "axis-tick" });
    appendSvgText(svg, x, centerY + 4, String(age), "axis-label", "middle");
  }
  appendSvgText(svg, (xLeft + xRight) / 2, centerY + 16, "Athlete age (years)", "axis-caption", "middle");
}

function renderSwarm(game) {
  if (!elements.swarmChart) return;
  const isAllYears = chartScopes.swarm === "all";
  const data = getChartData("swarm", game);
  const scopeLabel = getChartScopeLabel("swarm", game);
  const label = selectedSport ? `${scopeLabel} · ${selectedSport}` : scopeLabel;
  if (elements.swarmEdition) elements.swarmEdition.textContent = label;
  renderSwarmLegend();

  const allMedalists = getFilteredMedals(data, selectedSport).filter((entry) => entry.age !== null);
  const totalCount = allMedalists.length;

  if (isAllYears) {
    if (elements.swarmChartTitle) elements.swarmChartTitle.textContent = `Who wins, and at what age? · All years${selectedSport ? ` · ${selectedSport}` : ""}`;
    if (elements.swarmNote) elements.swarmNote.textContent = `All-time distribution of ${formatNumber(totalCount)} medalist records across 120 years. Sampled proportionately across age, gender, and medal type to preserve clarity and distribution shape.`;
  } else {
    if (elements.swarmChartTitle) elements.swarmChartTitle.textContent = `Who wins, and at what age?${selectedSport ? ` · ${selectedSport}` : ""} · Men above axis, women below`;
    if (elements.swarmNote) elements.swarmNote.textContent = `Medalist ages recorded at ${label}. Dashed vertical lines mark median age per gender.`;
  }

  drawSwarmChart(elements.swarmChart, allMedalists, label, 640, 380, 2500);
}

function renderCompareSwarm(gameA, gameB) {
  const sportSuffix = compareSelectedSport !== "all" ? ` · ${compareSelectedSport}` : "";
  if (elements.compareSwarmTitleA) elements.compareSwarmTitleA.textContent = `${gameA.year} ${gameA.city}${sportSuffix}`;
  if (elements.compareSwarmTitleB) elements.compareSwarmTitleB.textContent = `${gameB.year} ${gameB.city}${sportSuffix}`;
  if (elements.compareSwarmSubtitle) {
    elements.compareSwarmSubtitle.textContent = compareSelectedSport !== "all"
      ? `Filtered to ${compareSelectedSport} · Men stacked above axis, women below; dashed vertical lines mark median ages.`
      : "Men stacked above axis, women below; dashed vertical lines mark median ages.";
  }
  if (elements.compareSwarmA) {
    const medA = getFilteredMedals(gameA, compareSelectedSport).filter((e) => e.age !== null);
    drawSwarmChart(elements.compareSwarmA, medA, `${gameA.year} ${gameA.city}${sportSuffix}`, 760, 360, 2500);
  }
  if (elements.compareSwarmB) {
    const medB = getFilteredMedals(gameB, compareSelectedSport).filter((e) => e.age !== null);
    drawSwarmChart(elements.compareSwarmB, medB, `${gameB.year} ${gameB.city}${sportSuffix}`, 760, 360, 2500);
  }
}

function renderNations(game) {
  if (!game) return;
  const data = getChartData("nations", game);
  const scopeLabel = getChartScopeLabel("nations", game);
  if (elements.nationsEdition) {
    elements.nationsEdition.textContent = selectedSport ? `${scopeLabel} · ${selectedSport}` : scopeLabel;
  }
  const genderText = nationsGender === "F" ? "Women’s" : nationsGender === "M" ? "Men’s" : "All";
  if (elements.nationsSubtitle) {
    elements.nationsSubtitle.textContent = nationsView === "bars"
      ? `Top 10 nations (${genderText.toLowerCase()}${selectedSport ? ` · ${selectedSport}` : ""}) — switch to Country Tiles for proportional area view`
      : `Top 32 nations sized by ${genderText.toLowerCase()} medalist records${selectedSport ? ` · ${selectedSport}` : ""}`;
  }

  if (elements.medalChart) elements.medalChart.hidden = nationsView !== "bars";
  if (elements.cartogramGrid) elements.cartogramGrid.hidden = nationsView !== "tiles";

  if (nationsView === "tiles") {
    const countries = getCountryMedals(data, nationsGender, selectedSport).slice(0, 32);
    elements.cartogramGrid.replaceChildren();
    if (!countries.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = `No ${getGenderName(nationsGender)} medalist records for this selection${selectedSport ? ` in ${selectedSport}` : ""}.`;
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
      tile.dataset.tip = `${item.country} · ${formatNumber(item.total)} ${getGenderName(nationsGender)} medalist records${selectedSport ? ` in ${selectedSport}` : ""}`;
      tile.innerHTML = `<strong></strong><span></span>`;
      tile.querySelector("strong").textContent = item.country;
      tile.querySelector("span").textContent = formatNumber(item.total);
      elements.cartogramGrid.appendChild(tile);
    });
    return;
  }

  if (!elements.medalChart) return;
  const countries = getCountryMedals(data, nationsGender, selectedSport).slice(0, 10);
  elements.medalChart.replaceChildren();
  if (!countries.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = `No ${getGenderName(nationsGender)} medalist records for ${chartScopes.nations === "all" ? "all years" : "this edition"}${selectedSport ? ` in ${selectedSport}` : ""}.`;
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
  if (chartScopes.swarm === "edition") renderSwarm(game);
  if (chartScopes.nations === "edition") renderNations(game);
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
      metric: "Women’s Share of Athlete Entries",
      valA: `${shareA.toFixed(1)}%`,
      valB: `${shareB.toFixed(1)}%`,
      diff: `${diffShare >= 0 ? "+" : ""}${diffShare.toFixed(1)}%`,
      kind: diffShare > 0 ? "pos" : diffShare < 0 ? "neg" : "neutral",
      highlight: true
    },
    {
      metric: "Women’s Athlete-Event Entries",
      valA: formatNumber(gameA.entries.F),
      valB: formatNumber(gameB.entries.F),
      diff: `${diffEntriesF >= 0 ? "+" : ""}${formatNumber(diffEntriesF)}`,
      kind: diffEntriesF > 0 ? "pos" : diffEntriesF < 0 ? "neg" : "neutral",
      highlight: false
    },
    {
      metric: "Men’s Athlete-Event Entries",
      valA: formatNumber(gameA.entries.M),
      valB: formatNumber(gameB.entries.M),
      diff: `${diffEntriesM >= 0 ? "+" : ""}${formatNumber(diffEntriesM)}`,
      kind: "neutral",
      highlight: false
    },
    {
      metric: "Total Athlete-Event Entries (all competitors)",
      valA: formatNumber(totalEntriesA),
      valB: formatNumber(totalEntriesB),
      diff: `${diffEntriesTotal >= 0 ? "+" : ""}${formatNumber(diffEntriesTotal)}`,
      kind: "neutral",
      highlight: false
    },
    {
      metric: "Sports with Women’s Events",
      valA: String(sportsA_F),
      valB: String(sportsB_F),
      diff: `${diffSportsF >= 0 ? "+" : ""}${diffSportsF}`,
      kind: diffSportsF > 0 ? "pos" : diffSportsF < 0 ? "neg" : "neutral",
      highlight: true
    },
    {
      metric: "Sports with Men’s Events",
      valA: String(sportsA_M),
      valB: String(sportsB_M),
      diff: `${diffSportsM >= 0 ? "+" : ""}${diffSportsM}`,
      kind: "neutral",
      highlight: false
    },
    {
      metric: "Total Sports Contested",
      valA: String(totalSportsA),
      valB: String(totalSportsB),
      diff: `${diffTotalSports >= 0 ? "+" : ""}${diffTotalSports}`,
      kind: "neutral",
      highlight: false
    },
    {
      metric: "Nations with Women Medalists",
      valA: String(nationsA_F),
      valB: String(nationsB_F),
      diff: `${diffNationsF >= 0 ? "+" : ""}${diffNationsF}`,
      kind: diffNationsF > 0 ? "pos" : diffNationsF < 0 ? "neg" : "neutral",
      highlight: true
    },
    {
      metric: "Total Medal-Winning Nations",
      valA: String(nationsTotalA),
      valB: String(nationsTotalB),
      diff: `${diffNationsTotal >= 0 ? "+" : ""}${diffNationsTotal}`,
      kind: "neutral",
      highlight: false
    },
    {
      metric: "Total Medalist Records (Gold/Silver/Bronze rows)",
      valA: formatNumber(medalsTotalA),
      valB: formatNumber(medalsTotalB),
      diff: `${diffMedalsTotal >= 0 ? "+" : ""}${formatNumber(diffMedalsTotal)}`,
      kind: "neutral",
      highlight: false
    },
    {
      metric: "Female Medalist Median Age",
      valA: womenMedianA !== null ? `${womenMedianA.toFixed(1)} yrs` : "—",
      valB: womenMedianB !== null ? `${womenMedianB.toFixed(1)} yrs` : "—",
      diff: (womenMedianA !== null && womenMedianB !== null)
        ? `${womenMedianB - womenMedianA >= 0 ? "+" : ""}${(womenMedianB - womenMedianA).toFixed(1)} yrs`
        : "—",
      kind: "neutral",
      highlight: true
    },
    {
      metric: "Male Medalist Median Age",
      valA: menMedianA !== null ? `${menMedianA.toFixed(1)} yrs` : "—",
      valB: menMedianB !== null ? `${menMedianB.toFixed(1)} yrs` : "—",
      diff: (menMedianA !== null && menMedianB !== null)
        ? `${menMedianB - menMedianA >= 0 ? "+" : ""}${(menMedianB - menMedianA).toFixed(1)} yrs`
        : "—",
      kind: "neutral",
      highlight: false
    }
  ];

  rows.forEach((row) => {
    const tr = document.createElement("tr");
    if (row.highlight) tr.className = "score-row-highlight";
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

function setCompareSportFilter(sport) {
  compareSelectedSport = sport || "all";
  if (elements.compareSportSelect) elements.compareSportSelect.value = compareSelectedSport;
  if (elements.compareClearSportBtn) elements.compareClearSportBtn.hidden = compareSelectedSport === "all";
  const gameA = getEditionByYear(compareYearA);
  const gameB = getEditionByYear(compareYearB);
  if (!gameA || !gameB) return;
  renderCompareSportsDiff(gameA, gameB);
  renderCompareTapestry(gameA, gameB, compareTapestryHighlight);
  renderCompareSwarm(gameA, gameB);
}

function renderCompareSportsDiff(gameA, gameB) {
  if (!elements.compareSportsDiffBody || !gameA || !gameB) return;
  const womenA = new Set(Array.from(gameA.sports.entries()).filter(([, c]) => c.F > 0).map(([s]) => s));
  const womenB = new Set(Array.from(gameB.sports.entries()).filter(([, c]) => c.F > 0).map(([s]) => s));
  const allContested = Array.from(new Set([...gameA.sports.keys(), ...gameB.sports.keys()])).sort((a, b) => a.localeCompare(b));

  if (compareSelectedSport !== "all" && !allContested.includes(compareSelectedSport)) {
    compareSelectedSport = "all";
  }

  if (elements.compareSportSelect) {
    elements.compareSportSelect.replaceChildren();
    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = `All sports (${allContested.length})`;
    elements.compareSportSelect.appendChild(allOpt);
    allContested.forEach((sport) => {
      const opt = document.createElement("option");
      opt.value = sport;
      opt.textContent = sport;
      elements.compareSportSelect.appendChild(opt);
    });
    elements.compareSportSelect.value = compareSelectedSport;
  }
  if (elements.compareClearSportBtn) {
    elements.compareClearSportBtn.hidden = compareSelectedSport === "all";
  }

  const newlyAdded = Array.from(womenB).filter((s) => !womenA.has(s)).sort((a, b) => a.localeCompare(b));
  const retained = Array.from(womenB).filter((s) => womenA.has(s)).sort((a, b) => a.localeCompare(b));

  if (elements.compareSportsDiffSubtitle) {
    elements.compareSportsDiffSubtitle.textContent = newlyAdded.length
      ? `${gameB.year} ${gameB.city} featured ${womenB.size} women’s sports vs. ${womenA.size} in ${gameA.year} (+${newlyAdded.length} unlocked). Click a sport pill to filter Medal Totals & Swarm.`
      : `${gameB.year} ${gameB.city} featured ${womenB.size} women’s sports vs. ${womenA.size} in ${gameA.year}. Click a sport pill to filter Medal Totals & Swarm.`;
  }

  elements.compareSportsDiffBody.replaceChildren();

  const summaryRow = document.createElement("div");
  summaryRow.className = "sports-diff-pills";

  const makeChip = (sport, badgeKind) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const isActive = compareSelectedSport === sport;
    btn.className = `diff-sport-chip ${badgeKind}${isActive ? " active" : ""}`;
    btn.setAttribute("aria-pressed", String(isActive));
    const countB = gameB.sports.get(sport)?.F || 0;
    const countA = gameA.sports.get(sport)?.F || 0;
    btn.dataset.tip = `${sport} · Women’s entries: ${formatNumber(countA)} (${gameA.year}) → ${formatNumber(countB)} (${gameB.year}) · Click to filter charts`;
    btn.innerHTML = `<span>${sportIcons[sport] || "🎽"}</span><strong></strong>`;
    btn.querySelector("strong").textContent = sport;
    btn.addEventListener("click", () => {
      setCompareSportFilter(compareSelectedSport === sport ? "all" : sport);
    });
    return btn;
  };

  if (newlyAdded.length) {
    const groupLabel = document.createElement("span");
    groupLabel.className = "diff-group-label unlocked";
    groupLabel.textContent = `Unlocked in ${gameB.year} (+${newlyAdded.length}):`;
    summaryRow.appendChild(groupLabel);
    newlyAdded.forEach((sport) => summaryRow.appendChild(makeChip(sport, "unlocked")));
  }

  if (retained.length) {
    if (compareShowShared || !newlyAdded.length) {
      const groupLabel = document.createElement("span");
      groupLabel.className = "diff-group-label shared";
      groupLabel.textContent = `Also in ${gameA.year} (${retained.length}):`;
      summaryRow.appendChild(groupLabel);
      retained.forEach((sport) => summaryRow.appendChild(makeChip(sport, "shared")));
    }
    if (newlyAdded.length) {
      const toggleShared = document.createElement("button");
      toggleShared.type = "button";
      toggleShared.className = "toggle-shared-btn";
      toggleShared.textContent = compareShowShared
        ? `Hide shared sports (${retained.length})`
        : `+ Show ${retained.length} shared sports`;
      toggleShared.addEventListener("click", () => {
        compareShowShared = !compareShowShared;
        renderCompareSportsDiff(gameA, gameB);
      });
      summaryRow.appendChild(toggleShared);
    }
  }

  if (!newlyAdded.length && !retained.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = `Neither ${gameA.year} nor ${gameB.year} included women’s events.`;
    elements.compareSportsDiffBody.appendChild(empty);
  } else {
    elements.compareSportsDiffBody.appendChild(summaryRow);
  }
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
    elements.summaryEraA.innerHTML = `<span><strong>${formatNumber(totalA)}</strong> entries (${shareA}% women)</span> · <span><strong>${gameA.sports.size}</strong> sports</span> · <span><strong>${gameA.countries.size}</strong> medal nations</span>`;
  }
  if (elements.summaryEraB) {
    const totalB = gameB.entries.F + gameB.entries.M;
    const shareB = totalB ? ((gameB.entries.F / totalB) * 100).toFixed(1) : "0.0";
    elements.summaryEraB.innerHTML = `<span><strong>${formatNumber(totalB)}</strong> entries (${shareB}% women)</span> · <span><strong>${gameB.sports.size}</strong> sports</span> · <span><strong>${gameB.countries.size}</strong> medal nations</span>`;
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

  const spanYears = Math.abs(gameB.year - gameA.year);
  const diffPts = `${diffShare >= 0 ? "+" : ""}${diffShare.toFixed(1)} pts`;
  const diffEntStr = `${diffEntries >= 0 ? "+" : ""}${formatNumber(diffEntries)}`;
  const diffSpStr = `${diffSports >= 0 ? "+" : ""}${diffSports}`;
  const diffNatStr = `${diffNations >= 0 ? "+" : ""}${diffNations}`;

  if (elements.deltaShare) elements.deltaShare.textContent = diffPts;
  if (elements.deltaShareSub) elements.deltaShareSub.textContent = `${shareA.toFixed(1)}% → ${shareB.toFixed(1)}%`;
  if (elements.deltaEntries) elements.deltaEntries.textContent = diffEntStr;
  if (elements.deltaEntriesSub) elements.deltaEntriesSub.textContent = `${formatNumber(gameA.entries.F)} → ${formatNumber(gameB.entries.F)}`;
  if (elements.deltaSports) elements.deltaSports.textContent = diffSpStr;
  if (elements.deltaSportsSub) elements.deltaSportsSub.textContent = `${sportsA_F} → ${sportsB_F} sports`;
  if (elements.deltaNations) elements.deltaNations.textContent = diffNatStr;
  if (elements.deltaNationsSub) elements.deltaNationsSub.textContent = `${nationsA_F} → ${nationsB_F} nations`;

  if (elements.deltaHeadline) {
    elements.deltaHeadline.textContent = gameA.year === gameB.year
      ? `${gameA.city} ${gameA.year}: ${shareA.toFixed(1)}% of athlete entries were women`
      : `${gameA.city} ${gameA.year} vs. ${gameB.city} ${gameB.year} (${spanYears} years apart)`;
  }
  if (elements.deltaNarrative) {
    if (gameA.year === gameB.year) {
      elements.deltaNarrative.textContent = `Baseline view with ${formatNumber(gameA.entries.F)} women’s entries across ${sportsA_F} sports (${nationsA_F} medal-winning nations). Select a second year to contrast changes over time.`;
    } else {
      const shareVerb = diffShare >= 0 ? "rose" : "shifted";
      elements.deltaNarrative.textContent = `Women’s entry share ${shareVerb} from ${shareA.toFixed(1)}% to ${shareB.toFixed(1)}% across ${sportsB_F} contested sports. See the key gains on the right and the full breakdown in the Scoreboard below.`;
    }
  }

  // 3. Render comparative visualizations
  renderCompareSportsDiff(gameA, gameB);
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
  }, 3000);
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
    if (elements.milestoneSelect) {
      elements.milestoneSelect.addEventListener("change", () => {
        changeSeason("Summer", Number(elements.milestoneSelect.value));
      });
    }
    if (elements.prevMilestoneBtn) {
      elements.prevMilestoneBtn.addEventListener("click", () => {
        const game = getCurrentGame();
        if (!game) return;
        const idx = getActiveMilestoneIndex(game.year);
        if (idx > 0) changeSeason("Summer", historicalMilestones[idx - 1].year);
      });
    }
    if (elements.nextMilestoneBtn) {
      elements.nextMilestoneBtn.addEventListener("click", () => {
        const game = getCurrentGame();
        if (!game) return;
        const idx = getActiveMilestoneIndex(game.year);
        if (idx < historicalMilestones.length - 1) changeSeason("Summer", historicalMilestones[idx + 1].year);
      });
    }
    if (elements.womenProgressToggle) {
      elements.womenProgressToggle.addEventListener("change", () => {
        tapestryWomenFocused = elements.womenProgressToggle.checked;
        renderTapestry(getCurrentGame());
      });
    }
    if (elements.clearSportFilterBtn) {
      elements.clearSportFilterBtn.addEventListener("click", () => {
        if (selectedSport) toggleSportFilter(selectedSport);
      });
    }
    document.querySelectorAll("[data-sport-visibility]").forEach((button) => {
      button.addEventListener("click", () => {
        sportVisibility = button.dataset.sportVisibility;
        setPressedButton(button, "[data-sport-visibility]");
        renderSportGrid(getCurrentGame());
      });
    });
    document.querySelectorAll("[data-nations-view]").forEach((button) => {
      button.addEventListener("click", () => {
        nationsView = button.dataset.nationsView;
        setPressedButton(button, "[data-nations-view]");
        renderNations(getCurrentGame());
      });
    });
    document.querySelectorAll("[data-nations-gender]").forEach((button) => {
      button.addEventListener("click", () => {
        nationsGender = button.dataset.nationsGender;
        setPressedButton(button, "[data-nations-gender]");
        renderNations(getCurrentGame());
      });
    });
    document.querySelectorAll("[data-chart-scope]").forEach((button) => {
      button.addEventListener("click", () => {
        const chart = button.dataset.chartScope;
        chartScopes[chart] = button.dataset.scope;
        setPressedButton(button, `[data-chart-scope="${chart}"]`);
        const game = getCurrentGame();
        if (chart === "tapestry") renderTapestry(game);
        else if (chart === "swarm") renderSwarm(game);
        else if (chart === "nations") renderNations(game);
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

    // Comparative Sport Filter Dropdown & Clear Button
    if (elements.compareSportSelect) {
      elements.compareSportSelect.addEventListener("change", () => {
        setCompareSportFilter(elements.compareSportSelect.value);
      });
    }
    if (elements.compareClearSportBtn) {
      elements.compareClearSportBtn.addEventListener("click", () => {
        setCompareSportFilter("all");
      });
    }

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
    "#editionRange, #playButton, #milestoneSelect, #prevMilestoneBtn, #nextMilestoneBtn, #womenProgressToggle, #clearSportFilterBtn, [data-sport-visibility], [data-nations-view], [data-nations-gender], [data-chart-scope], .compare-select, #compareSportSelect, .preset-chip, #compareClearSportBtn, [data-swarm-layout], #compareTapestryToggle"
  ).forEach((control) => { control.disabled = disabled; });
}

function hydratePreloadedDataset(raw) {
  const games = new Map();
  const allSports = new Set(raw.sports || []);
  const allYears = { countries: new Map(), medals: [] };
  const editions = (raw.editions || []).map((ed) => {
    const sports = new Map(Object.entries(ed.sports || {}));
    const countries = new Map(Object.entries(ed.countries || {}));
    const medals = (ed.medals || []).map((m) => ({
      athlete: m[0],
      country: m[1],
      noc: m[2],
      sport: m[3],
      event: m[4],
      sex: m[5],
      medal: m[6],
      age: m[7],
      year: ed.year
    }));
    medals.forEach((entry) => allYears.medals.push(entry));
    countries.forEach((medalsObj, country) => {
      if (!allYears.countries.has(country)) {
        allYears.countries.set(country, {
          F: { Gold: 0, Silver: 0, Bronze: 0 },
          M: { Gold: 0, Silver: 0, Bronze: 0 }
        });
      }
      const totals = allYears.countries.get(country);
      ["F", "M"].forEach((sex) => {
        medalTypes.forEach((type) => { totals[sex][type.key] += medalsObj[sex][type.key]; });
      });
    });
    const gameObj = {
      key: ed.key,
      year: ed.year,
      season: ed.season,
      city: ed.city,
      entries: ed.entries,
      sports,
      medals,
      countries
    };
    games.set(ed.key, gameObj);
    return gameObj;
  });

  const sports = Array.from(allSports).sort((a, b) => a.localeCompare(b));
  const sportFirstWomenYear = new Map();
  editions.forEach((game) => {
    game.sports.forEach((counts, sport) => {
      if (counts.F > 0 && !sportFirstWomenYear.has(sport)) {
        sportFirstWomenYear.set(sport, game.year);
      }
    });
  });

  return {
    games,
    editions,
    sports,
    allYears,
    sportFirstWomenYear,
    recordCount: raw.recordCount || 0
  };
}

const DATASET_CACHE_DB = "olympicsDashboardDB";
const DATASET_CACHE_STORE = "datasets";
const DATASET_CACHE_KEY = "summer_v21";

function openDatasetCache() {
  return new Promise((resolve) => {
    if (!window.indexedDB) { resolve(null); return; }
    try {
      const req = window.indexedDB.open(DATASET_CACHE_DB, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(DATASET_CACHE_STORE)) {
          req.result.createObjectStore(DATASET_CACHE_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (e) { resolve(null); }
  });
}

async function readCachedDataset() {
  const db = await openDatasetCache();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(DATASET_CACHE_STORE, "readonly");
      const req = tx.objectStore(DATASET_CACHE_STORE).get(DATASET_CACHE_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    } catch (e) { resolve(null); }
  });
}

async function writeCachedDataset(payload) {
  const db = await openDatasetCache();
  if (!db) return;
  try {
    const tx = db.transaction(DATASET_CACHE_STORE, "readwrite");
    tx.objectStore(DATASET_CACHE_STORE).put(payload, DATASET_CACHE_KEY);
  } catch (e) {}
}

function dehydrateDataset(data) {
  return {
    recordCount: data.recordCount,
    sports: data.sports,
    editions: data.editions.map((ed) => ({
      key: ed.key,
      year: ed.year,
      season: ed.season,
      city: ed.city,
      entries: ed.entries,
      sports: Object.fromEntries(ed.sports),
      countries: Object.fromEntries(ed.countries),
      medals: ed.medals.map((m) => [m.athlete, m.country, m.noc, m.sport, m.event, m.sex, m.medal, m.age])
    }))
  };
}

async function loadData() {
  setVisualizationControlsDisabled(true);
  try {
    if (window.PRELOADED_OLYMPICS_DATA) {
      await initializeDataset(null, window.PRELOADED_OLYMPICS_DATA);
      return;
    }
    const cached = await readCachedDataset();
    if (cached) {
      await initializeDataset(null, cached);
      return;
    }
    const response = await fetch("cleaned_athlete_events.csv");
    if (!response.ok) throw new Error(`Dataset request failed (${response.status}).`);
    await initializeDataset(await response.text(), null);
    if (gamesData) writeCachedDataset(dehydrateDataset(gamesData));
  } catch (error) {
    if (elements.dataStatus) elements.dataStatus.textContent = `Unable to load Olympic data automatically: ${error.message}`;
    console.error(error);
  }
}

async function initializeDataset(csvText, preloadedRaw) {
  gamesData = preloadedRaw ? hydratePreloadedDataset(preloadedRaw) : readDataset(csvText);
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
