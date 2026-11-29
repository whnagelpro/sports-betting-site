const PARLAY_ODDS_URLS = {
  nba: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=1553479471&single=true&output=csv",
  nhl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=959803781&single=true&output=csv",
  mlb: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=989861231&single=true&output=csv",
  nfl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=1933017030&single=true&output=csv"
};

const PARLAY_PROPS_URLS = {
  nba: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=590324617&single=true&output=csv",
  nhl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=1839953184&single=true&output=csv",
  mlb: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=1502960090&single=true&output=csv",
  nfl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=2077637558&single=true&output=csv"
};

const PARLAY_SCHEDULE_URLS = {
  nba: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=1724367340&single=true&output=csv",
  nhl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=2048323486&single=true&output=csv",
  mlb: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=314629327&single=true&output=csv",
  nfl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=1131205016&single=true&output=csv"
};

const parlayLegs = [];
const parlayCache = {};
let parlayDirectMatch = null;

function sameParlayBook(vendor, book) {
  const clean = (value) => String(value || "").toLowerCase().replace(/[\s_-]/g, "");
  return clean(vendor) === clean(book);
}

function legMatchesDirect(leg, lock) {
  if (!lock) return false;
  if (lock.game && String(leg.gameId) !== String(lock.game)) return false;
  if (lock.book && !sameParlayBook(leg.vendor, lock.book)) return false;
  if (lock.market && String(leg.market || "").toLowerCase() !== lock.market.toLowerCase()) return false;
  if (lock.side && String(leg.rawSide || leg.side || "").toLowerCase() !== lock.side.toLowerCase()) return false;
  if (lock.player && String(leg.playerId || "") !== lock.player && String(leg.player || "").toLowerCase() !== lock.player.toLowerCase()) return false;
  if (lock.prop && String(leg.prop || "").toLowerCase() !== lock.prop.toLowerCase()) return false;
  return Boolean(lock.game || lock.player || lock.prop);
}

function parlayClamp(value, low, high) {
  return Math.min(high, Math.max(low, value));
}

function parlayNumber(value) {
  if (value === null || value === undefined || String(value).trim() === "") return null;
  const number = Number(String(value).replace("%", ""));
  return Number.isFinite(number) ? number : null;
}

function parlayPercent(value) {
  const number = parlayNumber(value);
  if (number === null) return null;
  return number > 1 ? number / 100 : number;
}

function americanToDecimal(odds) {
  const price = Number(odds);
  if (!Number.isFinite(price) || price === 0) return null;
  return price > 0 ? 1 + price / 100 : 1 + 100 / Math.abs(price);
}

function decimalToAmerican(decimal) {
  if (!Number.isFinite(decimal) || decimal <= 1) return null;
  const profit = decimal - 1;
  return profit >= 1 ? Math.round(profit * 100) : Math.round(-100 / profit);
}

function impliedProbability(odds) {
  const price = Number(odds);
  if (!Number.isFinite(price) || price === 0) return null;
  return price > 0 ? 100 / (price + 100) : Math.abs(price) / (Math.abs(price) + 100);
}

function vigFree(sideOdds, otherOdds) {
  const side = impliedProbability(sideOdds);
  const other = impliedProbability(otherOdds);
  if (side === null || other === null || side + other === 0) return null;
  return side / (side + other);
}

function blendProbability(model, history, games) {
  if (!Number.isFinite(model)) return null;
  if (!Number.isFinite(games) || games < 5 || !Number.isFinite(history)) return model;
  return parlayClamp(model * 0.7 + history * 0.3, 0.001, 0.999);
}

function parseParlayCSV(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  const source = String(text || "").replace(/^\uFEFF/, "");
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"') {
        if (source[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        cell += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (char !== "\r") {
      cell += char;
    }
  }
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  if (!rows.length) return [];
  const headers = rows[0].map(header => header.trim());
  return rows.slice(1).filter(values => values.some(value => String(value).trim() !== "")).map(values => {
    const record = {};
    headers.forEach((header, index) => {
      record[header] = values[index] || "";
    });
    return record;
  });
}

async function loadParlayCSV(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return parseParlayCSV(await response.text());
}

function parlayToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Phoenix" }).format(new Date());
}

function parlayDate(value) {
  const raw = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  const match = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (!match) return "";
  return `${match[3]}-${match[1].padStart(2, "0")}-${match[2].padStart(2, "0")}`;
}

function isFinalStatus(status) {
  const value = String(status || "").trim().toLowerCase();
  return ["final", "complete", "completed", "postponed", "cancelled", "canceled"].includes(value);
}

function parlayGameHasStarted(status) {
  if (typeof gameHasStarted === "function") return gameHasStarted(status);
  const value = String(status || "").trim().toLowerCase();
  if (!value || value === "scheduled" || value === "pregame" || value === "delayed") return false;
  if (/^\d{1,2}:\d{2}/.test(value)) return false;
  return true;
}

async function parlaySlate(league) {
  const key = `slate-${league}`;
  if (parlayCache[key]) return parlayCache[key];
  const schedule = new Map();
  if (PARLAY_SCHEDULE_URLS[league]) {
    const rows = await loadParlayCSV(PARLAY_SCHEDULE_URLS[league]);
    rows.forEach(row => {
      const id = String(row["Game Id"] || "").trim();
      if (!id) return;
      schedule.set(id, isFinalStatus(row.Status) || parlayGameHasStarted(row.Status) ? "closed" : "open");
    });
  }
  const boardDates = new Map();
  for (const url of [PARLAY_ODDS_URLS[league], PARLAY_PROPS_URLS[league]].filter(Boolean)) {
    const rows = await loadParlayCSV(url);
    rows.forEach(row => {
      const id = String(row["Game Id"] || "").trim();
      const date = parlayDate(row["Game Date"]);
      if (!id || !date) return;
      const existing = boardDates.get(id);
      if (!existing || date > existing) boardDates.set(id, date);
    });
  }
  const slate = { schedule, boardDates, today: parlayToday() };
  parlayCache[key] = slate;
  return slate;
}

function parlayGameIsClosed(slate, gameId) {
  const status = slate.schedule.get(gameId);
  if (status === "open") return false;
  if (status === "closed") return true;
  const date = slate.boardDates.get(gameId);
  return !(date && date >= slate.today);
}

function parlayLegName(leg) {
  const parts = leg.player
    ? [leg.league, leg.player, leg.prop, leg.side, leg.line]
    : [leg.league, leg.matchup, leg.market, leg.side, leg.line];
  return parts.map(part => String(part || "").trim()).filter(part => part && part !== "—").join(" ");
}

async function unavailableGameIds(league) {
  const key = `${league}-unavailable`;
  if (parlayCache[key]) return parlayCache[key];
  const slate = await parlaySlate(league);
  const ids = new Set();
  slate.schedule.forEach((status, id) => {
    if (status === "closed") ids.add(id);
  });
  parlayCache[key] = ids;
  return ids;
}

function oddsLegsFromRow(row, league) {
  const away = row["Away Team"] || "Away";
  const home = row["Home Team"] || "Home";
  const gameId = String(row["Game Id"] || "").trim();
  const vendor = row.Vendor || "";
  const matchup = `${away} at ${home}`;
  const totalSample = Math.min(parlayNumber(row["Away Cover Games"]) || 0, parlayNumber(row["Home Cover Games"]) || 0);
  const totalRate = parlayPercent(row["Total Over Rate"]);
  const overProb = blendProbability(parlayNumber(row["Poisson Prob Total Over"]), totalRate, totalSample);
  const underProb = blendProbability(parlayNumber(row["Poisson Prob Total Under"]), totalRate === null ? null : 1 - totalRate, totalSample);
  const awaySpreadProb = blendProbability(vigFree(row["Spread Away Odds"], row["Spread Home Odds"]), parlayPercent(row["Away Cover Rate"]), parlayNumber(row["Away Cover Games"]));
  const homeSpreadProb = blendProbability(vigFree(row["Spread Home Odds"], row["Spread Away Odds"]), parlayPercent(row["Home Cover Rate"]), parlayNumber(row["Home Cover Games"]));
  const awayMlProb = blendProbability(parlayNumber(row["Vig-Free Prob Away ML"]), null, 0);
  const homeMlProb = blendProbability(parlayNumber(row["Vig-Free Prob Home ML"]), null, 0);
  const totalOverRate = parlayPercent(row["Total Over Rate"]);
  const legs = [
    ["Total Over", row["Total Over Odds"], overProb, row["Total Model Confidence"], row["Total Risk Score"], `${matchup} over ${row["Total Value"]}`, totalOverRate, "Total Best Side", "Over", "Total Sportacular Score"],
    ["Total Under", row["Total Under Odds"], underProb, row["Total Model Confidence"], row["Total Risk Score"], `${matchup} under ${row["Total Value"]}`, totalOverRate === null ? null : 1 - totalOverRate, "Total Best Side", "Under", "Total Sportacular Score"],
    ["Spread Away", row["Spread Away Odds"], awaySpreadProb, row["Spread Model Confidence"], row["Spread Risk Score"], `${away} ${row["Spread Away Value"]}`, parlayPercent(row["Away Cover Rate"]), "Spread Best Side", "Away", "Spread Sportacular Score"],
    ["Spread Home", row["Spread Home Odds"], homeSpreadProb, row["Spread Model Confidence"], row["Spread Risk Score"], `${home} ${row["Spread Home Value"]}`, parlayPercent(row["Home Cover Rate"]), "Spread Best Side", "Home", "Spread Sportacular Score"],
    ["Moneyline Away", row["Moneyline Away Odds"], awayMlProb, row["Moneyline Model Confidence"], row["Moneyline Risk Score"], `${away} moneyline`, null, "Moneyline Best Side", "Away", "Moneyline Sportacular Score"],
    ["Moneyline Home", row["Moneyline Home Odds"], homeMlProb, row["Moneyline Model Confidence"], row["Moneyline Risk Score"], `${home} moneyline`, null, "Moneyline Best Side", "Home", "Moneyline Sportacular Score"]
  ];
  return legs.filter(leg => {
    const bestSide = String(row[leg[7]] || "").trim().toLowerCase();
    return bestSide && bestSide !== "no play" && americanToDecimal(leg[1]);
  }).map(leg => {
    const hitRate = leg[6];
    const boardScore = String(row[leg[7]] || "") === leg[8] ? parlayNumber(row[leg[9]]) : null;
    const book = parlayBook(vendor);
    const market = leg[0].startsWith("Total") ? "Total" : leg[0].startsWith("Spread") ? "Spread" : "Moneyline";
    const rawSide = leg[8];
    const sideLabel = market === "Total" ? rawSide : (rawSide === "Away" ? away : home);
    const lineValue = market === "Total"
      ? row["Total Value"]
      : market === "Spread"
        ? (rawSide === "Away" ? row["Spread Away Value"] : row["Spread Home Value"])
        : "";
    const line = lineValue === undefined || lineValue === null || String(lineValue).trim() === "" ? "—" : String(lineValue);
    return {
      key: `${league}|${gameId}|${vendor}|${leg[0]}`,
      league: league.toUpperCase(),
      gameId,
      vendor,
      kind: "odds",
      matchup,
      player: "",
      market,
      prop: "",
      side: sideLabel,
      rawSide,
      line,
      book,
      label: `${matchup} ${market} ${sideLabel} ${line} ${book}`.toLowerCase(),
      odds: Number(leg[1]),
      probability: Number.isFinite(leg[2]) ? leg[2] : null,
      confidence: parlayNumber(leg[3]),
      risk: parlayNumber(leg[4]),
      hitRate: Number.isFinite(hitRate) ? hitRate : null,
      boardScore
    };
  });
}

function propLegsFromRow(row, league) {
  if (String(row["Best Side"] || "").trim().toLowerCase() === "no play") return [];
  const gameId = String(row["Game Id"] || "").trim();
  const player = row["Player Name"] || "Player";
  const propType = row["Prop Type"] || "Prop";
  const line = row["Line Value"] || "";
  const vendor = row.Vendor || "";
  const overProb = parlayNumber(row["Model Prob Over"]);
  const underProb = parlayNumber(row["Model Prob Under"]);
  const confidence = parlayNumber(row["Model Confidence"]);
  const risk = parlayNumber(row["Risk Score"]);
  const legs = [];
  if (americanToDecimal(row["Over Odds"])) {
    legs.push({ side: "Over", odds: Number(row["Over Odds"]), probability: overProb });
  }
  if (americanToDecimal(row["Under Odds"])) {
    legs.push({ side: "Under", odds: Number(row["Under Odds"]), probability: underProb });
  }
  if (!legs.length && americanToDecimal(row.Odds)) {
    const side = row["Best Side"] && row["Best Side"] !== "No Play" ? row["Best Side"] : "Over";
    legs.push({
      side,
      odds: Number(row.Odds),
      probability: side.toLowerCase() === "under" ? underProb : (parlayNumber(row["Best Model Probability"]) || overProb)
    });
  }
  const overRate = parlayPercent(row["Line Hit Rate"]);
  const boardSide = String(row["Best Side"] || "");
  const boardScore = parlayNumber(row["Sportacular Score"]);
  const book = parlayBook(vendor);
  const shownLine = String(line || "").trim() || "—";
  return legs.map(leg => ({
    key: `${league}|${gameId}|${row["Player Id"] || player}|${propType}|${line}|${vendor}|${leg.side}`,
    league: league.toUpperCase(),
    gameId,
    vendor,
    kind: "prop",
    matchup: "",
    player,
    playerId: String(row["Player Id"] || ""),
    market: "",
    prop: propType,
    side: leg.side,
    rawSide: leg.side,
    line: shownLine,
    book,
    label: `${player} ${propType} ${shownLine} ${leg.side} ${book}`.toLowerCase(),
    odds: leg.odds,
    probability: Number.isFinite(leg.probability) ? leg.probability : null,
    confidence,
    risk,
    hitRate: overRate === null ? null : (leg.side === "Under" ? 1 - overRate : overRate),
    boardScore: boardSide === leg.side ? boardScore : null
  }));
}

function scoreParlay(legs) {
  if (!legs.length) return null;
  const decimal = legs.reduce((product, leg) => product * americanToDecimal(leg.odds), 1);
  const american = decimalToAmerican(decimal);
  const hasModel = legs.every(leg => Number.isFinite(leg.probability));
  const probability = hasModel ? legs.reduce((product, leg) => product * leg.probability, 1) : null;
  const implied = decimal > 0 ? 1 / decimal : null;
  const ev = probability === null ? null : probability * (decimal - 1) - (1 - probability);
  const priceEdge = probability === null || implied === null ? null : probability - implied;
  const confidences = legs.map(leg => leg.confidence).filter(value => Number.isFinite(value));
  const risks = legs.map(leg => leg.risk).filter(value => Number.isFinite(value));
  const confidence = confidences.length === legs.length ? Math.min(...confidences) : null;
  const risk = risks.length === legs.length ? risks.reduce((sum, value) => sum + value, 0) / risks.length : null;
  let score = null;
  if (ev !== null && priceEdge !== null && confidence !== null && risk !== null) {
    const edge = parlayClamp((priceEdge / 0.15) * 100, 0, 100) * 0.75 + parlayClamp((ev / 0.25) * 100, 0, 100) * 0.25;
    score = parlayClamp((edge * 0.55 + parlayClamp(confidence, 0, 100) * 0.25 + (100 - parlayClamp(risk, 0, 100)) * 0.15) / 0.95, 0, 100);
  }
  const play = score !== null && ev >= 0.05 && probability >= 0.52 && priceEdge >= 0.03 && confidence >= 50 && score >= 55;
  return { decimal, american, probability, implied, ev, priceEdge, confidence, risk, score, side: play ? "Play" : "No Play" };
}

function parlayBook(vendor) {
  const value = String(vendor || "").trim();
  const names = {
    draftkings: "DraftKings",
    fanduel: "FanDuel",
    betmgm: "BetMGM",
    caesars: "Caesars",
    kalshi: "Kalshi",
    pointsbet: "PointsBet",
    betrivers: "BetRivers",
    espnbet: "ESPN BET"
  };
  return names[value.toLowerCase().replace(/[\s_-]/g, "")] || value || "—";
}

function formatOdds(odds) {
  const price = Number(odds);
  if (!Number.isFinite(price)) return "";
  return price > 0 ? `+${Math.round(price)}` : `${Math.round(price)}`;
}

function formatPercent(value) {
  return Number.isFinite(value) ? `${(value * 100).toFixed(1)}%` : "—";
}

function formatSigned(value) {
  return Number.isFinite(value) ? value.toFixed(3) : "—";
}

function parlayText(value) {
  return String(value ?? "")
    .replace(/&/g, "&")
    .replace(/</g, "<")
    .replace(/>/g, ">");
}

function parlayLegCells(leg, mode) {
  const shared = `
    <td>${formatOdds(leg.odds) || "—"}</td>
    <td>${parlayText(leg.book || "—")}</td>
    <td>${formatPercent(leg.hitRate)}</td>
    <td>${Number.isFinite(leg.boardScore) ? leg.boardScore.toFixed(1) : "—"}</td>
  `;
  const league = parlayText(leg.league || "—");
  if (mode === "odds") {
    return `<td>${league}</td><td>${parlayText(leg.matchup || "—")}</td><td>${parlayText(leg.market || "—")}</td><td>${parlayText(leg.side || "—")}</td><td>${parlayText(leg.line || "—")}</td>${shared}`;
  }
  if (mode === "props") {
    return `<td>${league}</td><td>${parlayText(leg.player || "—")}</td><td>${parlayText(leg.prop || "—")}</td><td>${parlayText(leg.side || "—")}</td><td>${parlayText(leg.line || "—")}</td>${shared}`;
  }
  return `<td>${league}</td><td>${parlayText(leg.matchup || "—")}</td><td>${parlayText(leg.player || "—")}</td><td>${parlayText(leg.market || "—")}</td><td>${parlayText(leg.prop || "—")}</td><td>${parlayText(leg.side || "—")}</td><td>${parlayText(leg.line || "—")}</td>${shared}`;
}

function parlayBookNames(legs) {
  const names = [];
  legs.forEach(leg => {
    const book = String(leg.book || "").trim();
    if (!book || book === "—") return;
    if (!names.some(name => name.toLowerCase() === book.toLowerCase())) names.push(book);
  });
  return names;
}

function renderSlip() {
  const slip = document.getElementById("parlay-slip");
  const summary = document.getElementById("parlay-summary");
  const warning = document.getElementById("parlay-correlation");
  const booksNote = document.getElementById("parlay-books");
  if (!parlayLegs.length) {
    slip.innerHTML = "<p class='parlay-note'>No legs yet.</p>";
    summary.innerHTML = "";
    warning.hidden = true;
    if (booksNote) booksNote.hidden = true;
    return;
  }
  slip.innerHTML = `
    <div class="odds-table-wrap">
      <table class="odds-table">
        <thead>
          <tr>
            <th>League</th>
            <th>Matchup</th>
            <th>Player</th>
            <th>Market</th>
            <th>Prop</th>
            <th>Side</th>
            <th>Line</th>
            <th>Odds</th>
            <th>Book</th>
            <th>Hit Rate</th>
            <th>Score</th>
            <th>Remove</th>
          </tr>
        </thead>
        <tbody>
          ${parlayLegs.map((leg, index) => `
            <tr>
              ${parlayLegCells(leg, "slip")}
              <td><button type="button" data-remove="${index}">Remove</button></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
  const games = parlayLegs.map(leg => leg.gameId).filter(Boolean);
  warning.hidden = new Set(games).size === games.length;
  const bookNames = parlayBookNames(parlayLegs);
  if (booksNote) {
    booksNote.hidden = bookNames.length < 2;
    booksNote.textContent = bookNames.length < 2
      ? ""
      : `These legs are not all at the same book: ${bookNames.join(", ")}. A parlay has to be placed at one book.`;
  }
  const result = scoreParlay(parlayLegs);
  const hitRates = parlayLegs.map(leg => leg.hitRate).filter(value => Number.isFinite(value));
  const combinedHitRate = hitRates.length === parlayLegs.length ? hitRates.reduce((product, value) => product * value, 1) : null;
  summary.innerHTML = `
    <div class="odds-table-wrap">
      <table class="odds-table odds-summary-table">
        <tbody>
          <tr><th scope="row">Parlay odds</th><td>${formatOdds(result.american)}</td></tr>
          <tr><th scope="row">Decimal odds</th><td>${result.decimal.toFixed(2)}</td></tr>
          <tr><th scope="row">Implied probability</th><td>${formatPercent(result.implied)}</td></tr>
          <tr><th scope="row">Model probability</th><td>${formatPercent(result.probability)}</td></tr>
          <tr><th scope="row">Combined hit rate</th><td>${formatPercent(combinedHitRate)}</td></tr>
          <tr><th scope="row">Expected value</th><td>${formatSigned(result.ev)}</td></tr>
          <tr><th scope="row">Price edge</th><td>${formatPercent(result.priceEdge)}</td></tr>
          <tr><th scope="row">Sportacular Score</th><td>${Number.isFinite(result.score) ? result.score.toFixed(1) : "—"}</td></tr>
          <tr><th scope="row">Result</th><td class="${result.side === "Play" ? "play" : "no-play"}">${result.side}</td></tr>
        </tbody>
      </table>
    </div>
  `;
}

const PARLAY_SAVE_KEY = "sportacular-parlay-slip";
let parlaySavedSnapshot = "[]";

function parlaySlipSnapshot(legs = parlayLegs) {
  return JSON.stringify(legs);
}

function rememberParlaySave(legs = parlayLegs) {
  parlaySavedSnapshot = parlaySlipSnapshot(legs);
}

function noteParlaySaveState() {
  if (parlaySlipSnapshot() === parlaySavedSnapshot) {
    const status = document.getElementById("parlay-save-status");
    if (status && status.textContent === "Not saved yet.") parlaySaveStatus("");
    return;
  }
  parlaySaveStatus("Not saved yet.");
}

function parlaySaveStatus(message) {
  const status = document.getElementById("parlay-save-status");
  if (!status) return;
  status.hidden = !message;
  status.textContent = message || "";
}

async function currentParlayUser() {
  if (typeof supabaseClient === "undefined" || !supabaseClient?.auth) return null;
  const { data } = await supabaseClient.auth.getSession();
  return data?.session?.user || null;
}

function accountSlip(user) {
  const metadata = user?.user_metadata || {};
  if (!Object.prototype.hasOwnProperty.call(metadata, "sportacular_parlay_slip")) return null;
  return Array.isArray(metadata.sportacular_parlay_slip) ? metadata.sportacular_parlay_slip : [];
}

async function writeAccountSlip(legs) {
  const { error } = await supabaseClient.auth.updateUser({
    data: { sportacular_parlay_slip: legs }
  });
  if (error) throw error;
}

async function saveParlaySlip() {
  if (!parlayLegs.length) {
    parlaySaveStatus("Add a leg before saving.");
    return;
  }
  localStorage.setItem(PARLAY_SAVE_KEY, JSON.stringify(parlayLegs));
  const user = await currentParlayUser();
  if (!user) {
    rememberParlaySave();
    parlaySaveStatus("Saved on this browser. Sign in to keep this slip on your account.");
    return;
  }
  try {
    await writeAccountSlip(parlayLegs);
    rememberParlaySave();
    parlaySaveStatus("Saved to your account. These legs will be here when you sign in.");
  } catch (error) {
    parlaySaveStatus("Saved on this browser. The account save did not go through.");
  }
}

async function clearSavedParlaySlip() {
  localStorage.removeItem(PARLAY_SAVE_KEY);
  const user = await currentParlayUser();
  if (!user || accountSlip(user) === null) return;
  try {
    await writeAccountSlip([]);
  } catch (error) {
    console.error("Parlay clear failed:", error);
  }
}

async function currentBoardLegs(league) {
  const key = `board-legs-${league}`;
  if (parlayCache[key]) return parlayCache[key];
  const [oddsRows, propRows] = await Promise.all([
    PARLAY_ODDS_URLS[league] ? loadParlayCSV(PARLAY_ODDS_URLS[league]) : Promise.resolve([]),
    PARLAY_PROPS_URLS[league] ? loadParlayCSV(PARLAY_PROPS_URLS[league]) : Promise.resolve([])
  ]);
  const board = {
    odds: oddsRows.flatMap(row => oddsLegsFromRow(row, league)),
    props: propRows.flatMap(row => propLegsFromRow(row, league))
  };
  parlayCache[key] = board;
  return board;
}

function savedOddSide(leg) {
  if (leg.rawSide) return String(leg.rawSide).trim().toLowerCase();
  const piece = String(leg.key || "").split("|").pop() || "";
  return String(piece.split(" ").pop() || "").trim().toLowerCase();
}

function sameSavedOdd(saved, fresh) {
  if (saved.key && saved.key === fresh.key) return true;
  return String(saved.gameId) === String(fresh.gameId)
    && sameParlayBook(saved.vendor, fresh.vendor)
    && String(saved.market || "").trim().toLowerCase() === String(fresh.market || "").trim().toLowerCase()
    && savedOddSide(saved) === String(fresh.rawSide || "").trim().toLowerCase();
}

function sameSavedProp(saved, fresh) {
  const playerMatch = saved.playerId
    ? String(saved.playerId) === String(fresh.playerId)
    : String(saved.player || "").trim().toLowerCase() === String(fresh.player || "").trim().toLowerCase();
  return playerMatch
    && String(saved.gameId) === String(fresh.gameId)
    && sameParlayBook(saved.vendor, fresh.vendor)
    && String(saved.prop || "").trim().toLowerCase() === String(fresh.prop || "").trim().toLowerCase()
    && String(saved.rawSide || saved.side || "").trim().toLowerCase() === String(fresh.rawSide || fresh.side || "").trim().toLowerCase();
}

async function loadSavedParlaySlip() {
  try {
    const user = await currentParlayUser();
    const stored = accountSlip(user);
    const source = stored === null
      ? JSON.parse(localStorage.getItem(PARLAY_SAVE_KEY) || "[]")
      : stored;
    const fromAccount = stored !== null;
    if (!Array.isArray(source)) return;
    if (!source.length) {
      if (fromAccount) localStorage.removeItem(PARLAY_SAVE_KEY);
      return;
    }
    const legs = source.filter(leg => leg && leg.key && americanToDecimal(leg.odds));
    if (!legs.length) return;
    const leagues = [...new Set(legs.map(leg => String(leg.league || "").trim().toLowerCase()).filter(league => PARLAY_SCHEDULE_URLS[league]))];
    const slates = {};
    await Promise.all(leagues.map(async league => {
      slates[league] = await parlaySlate(league);
    }));
    const kept = [];
    const removed = [];
    legs.forEach(leg => {
      const league = String(leg.league || "").trim().toLowerCase();
      const gameId = String(leg.gameId || "").trim();
      const closed = Boolean(gameId && slates[league] && parlayGameIsClosed(slates[league], gameId));
      if (closed) removed.push(leg);
      else kept.push(leg);
    });
    const boardLeagues = [...new Set(kept.map(leg => String(leg.league || "").trim().toLowerCase()).filter(league => PARLAY_ODDS_URLS[league]))];
    const boards = {};
    await Promise.all(boardLeagues.map(async league => {
      boards[league] = await currentBoardLegs(league);
    }));
    const refreshed = [];
    const missing = [];
    let oddsChanged = false;
    kept.forEach(leg => {
      const league = String(leg.league || "").trim().toLowerCase();
      if (!leg.gameId || !boards[league]) {
        refreshed.push(leg);
        return;
      }
      const board = boards[league];
      const isProp = leg.kind === "prop" || Boolean(leg.player);
      const match = isProp
        ? board.props.find(item => sameSavedProp(leg, item))
        : board.odds.find(item => sameSavedOdd(leg, item));
      if (!match) {
        missing.push(leg);
        return;
      }
      if (Number(match.odds) !== Number(leg.odds) || String(match.line) !== String(leg.line)) oddsChanged = true;
      refreshed.push(match);
    });
    parlayLegs.splice(0, parlayLegs.length, ...refreshed);
    localStorage.setItem(PARLAY_SAVE_KEY, JSON.stringify(refreshed));
    rememberParlaySave(refreshed);
    if (fromAccount && (removed.length || missing.length || oddsChanged)) {
      try {
        await writeAccountSlip(refreshed);
      } catch (error) {
        console.error("Parlay account update failed:", error);
      }
    }
    renderSlip();
    const notes = [];
    if (removed.length) notes.push(`Removed because the game has started or is final: ${removed.map(parlayLegName).join("; ")}.`);
    if (missing.length) notes.push(`Removed because the bet is no longer posted: ${missing.map(parlayLegName).join("; ")}.`);
    if (!notes.length) notes.push(oddsChanged ? "Saved slip loaded. Odds updated from the current board." : "Saved slip loaded.");
    parlaySaveStatus(notes.join(" "));
  } catch (error) {
    console.error("Parlay load failed:", error);
  }
}

function addLeg(leg) {
  if (parlayLegs.some(existing => existing.key === leg.key)) return;
  parlayLegs.push(leg);
  renderSlip();
  noteParlaySaveState();
}

async function findLegs() {
  const league = document.getElementById("parlay-league").value;
  const board = document.getElementById("parlay-board").value;
  const query = document.getElementById("parlay-search").value.trim().toLowerCase();
  const status = document.getElementById("parlay-search-status");
  const results = document.getElementById("parlay-results");
  status.textContent = "Loading open legs...";
  results.innerHTML = "";
  try {
    const unavailable = await unavailableGameIds(league);
    const today = parlayToday();
    const direct = parlayDirectMatch;
    parlayDirectMatch = null;
    const rows = await loadParlayCSV(board === "odds" ? PARLAY_ODDS_URLS[league] : PARLAY_PROPS_URLS[league]);
    const openRows = rows.filter(row => {
      const gameId = String(row["Game Id"] || "").trim();
      const date = parlayDate(row["Game Date"]);
      return (!date || date >= today) && (!gameId || !unavailable.has(gameId));
    });
    const legs = openRows.flatMap(row => board === "odds" ? oddsLegsFromRow(row, league) : propLegsFromRow(row, league));
    const textMatches = legs.filter(leg => !query || leg.label.toLowerCase().includes(query));
    const directMatches = direct ? legs.filter(leg => legMatchesDirect(leg, direct)) : [];
    const matches = (directMatches.length ? directMatches : textMatches).slice(0, 24);
    if (matches.length === 1) {
      const already = parlayLegs.some(existing => existing.key === matches[0].key);
      addLeg(matches[0]);
      status.textContent = already ? "Already on the slip." : "Added to the slip.";
      return;
    }
    status.textContent = matches.length ? `${matches.length} legs ready. Choose one to add.` : "No upcoming legs matched. Games that have already started stay off the parlay.";
    results.innerHTML = matches.length ? `
      <div class="odds-table-wrap pin-last-col">
        <table class="odds-table">
          <thead>
            <tr>
              <th>League</th>
              ${board === "odds"
                ? "<th>Matchup</th><th>Market</th>"
                : "<th>Player</th><th>Prop</th>"}
              <th>Side</th>
              <th>Line</th>
              <th>Odds</th>
              <th>Book</th>
              <th>Hit Rate</th>
              <th>Score</th>
              <th>Add</th>
            </tr>
          </thead>
          <tbody>
            ${matches.map((leg, index) => `
              <tr>
                ${parlayLegCells(leg, board === "odds" ? "odds" : "props")}
                <td><button type="button" data-add="${index}">Add</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    ` : "";
    results.querySelectorAll("[data-add]").forEach(button => {
      button.addEventListener("click", () => addLeg(matches[Number(button.dataset.add)]));
    });
  } catch (error) {
    status.textContent = `The board could not be loaded. You can still type a leg. ${error.message}`;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  if (!document.getElementById("parlay-slip")) return;
  document.getElementById("parlay-search-btn").addEventListener("click", findLegs);
  document.getElementById("parlay-search").addEventListener("keydown", event => {
    if (event.key === "Enter") findLegs();
  });
  const parlayQuery = new URLSearchParams(window.location.search);
  await loadSavedParlaySlip();
  const requestedSearch = parlayQuery.get("q");
  if (requestedSearch || parlayQuery.get("game") || parlayQuery.get("player")) {
    const leagueSelect = document.getElementById("parlay-league");
    const boardSelect = document.getElementById("parlay-board");
    const searchInput = document.getElementById("parlay-search");
    if (leagueSelect && parlayQuery.get("league")) leagueSelect.value = parlayQuery.get("league");
    if (boardSelect && parlayQuery.get("board")) boardSelect.value = parlayQuery.get("board");
    if (searchInput && requestedSearch) searchInput.value = requestedSearch;
    parlayDirectMatch = {
      game: parlayQuery.get("game") || "",
      market: parlayQuery.get("market") || "",
      side: parlayQuery.get("side") || "",
      book: parlayQuery.get("book") || "",
      player: parlayQuery.get("player") || "",
      prop: parlayQuery.get("prop") || ""
    };
    findLegs();
  }
  document.getElementById("parlay-save").addEventListener("click", saveParlaySlip);
  document.getElementById("parlay-clear").addEventListener("click", async () => {
    parlayLegs.length = 0;
    await clearSavedParlaySlip();
    rememberParlaySave([]);
    parlaySaveStatus("Slip cleared.");
    renderSlip();
  });
  document.getElementById("parlay-slip").addEventListener("click", event => {
    const button = event.target.closest("[data-remove]");
    if (!button) return;
    parlayLegs.splice(Number(button.dataset.remove), 1);
    renderSlip();
    noteParlaySaveState();
  });
  document.getElementById("parlay-manual").addEventListener("submit", event => {
    event.preventDefault();
    const odds = Number(document.getElementById("manual-odds").value);
    if (!americanToDecimal(odds)) return;
    const probability = parlayNumber(document.getElementById("manual-prob").value);
    const description = document.getElementById("manual-label").value.trim();
    addLeg({
      key: `manual|${Date.now()}`,
      league: "MANUAL",
      gameId: "",
      kind: "manual",
      matchup: description,
      player: "",
      market: "",
      prop: "",
      side: "",
      line: "",
      book: "",
      label: description.toLowerCase(),
      odds,
      probability: probability !== null && probability > 1 ? probability / 100 : probability,
      confidence: null,
      risk: null
    });
    event.target.reset();
  });
  renderSlip();
});
