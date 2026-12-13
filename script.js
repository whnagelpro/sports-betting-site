const SUPABASE_URL = "https://mbnptpnxmbeccqqfbtnd.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ibnB0cG54bWJlY2NxcWZidG5kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxODE4MTcsImV4cCI6MjA5MDc1NzgxN30.deQoUkejk1NtRGxCY-CtJSX65qREdXqYpPwxLjpI7b4";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

console.log("SCRIPT VERSION TEST - 7:50 AM");

let CURRENT_USER = null;
let CURRENT_USER_PROFILE = null;
let CURRENT_USER_TIER = "Rookie";
let CURRENT_TEAM_TRENDS = [];

const DATA_CACHE = {
  games: {},
  props: {}
};

const NBA_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=1553479471&single=true&output=csv";
const NBA_ROSTERS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=2086896815&single=true&output=csv";
const NBA_SCHEDULE_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=1724367340&single=true&output=csv";
const NBA_TRENDS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=1458653646&single=true&output=csv";
const NBA_TEAM_GAME_LOGS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=572928850&single=true&output=csv";
const NBA_TEAM_SEASON_STATS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=1732528649&single=true&output=csv";
const NBA_TEAM_TRENDS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=133740316&single=true&output=csv";
const NHL_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=959803781&single=true&output=csv";
const NHL_PLAYERS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=445713385&single=true&output=csv";
const NHL_SCHEDULE_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=2048323486&single=true&output=csv";
const NHL_TRENDS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=620239444&single=true&output=csv";
const NHL_TEAM_GAME_LOGS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=593607447&single=true&output=csv";
const NHL_TEAM_SEASON_STATS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=1859902621&single=true&output=csv";
const NHL_TEAM_TRENDS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=482198043&single=true&output=csv";
const MLB_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=989861231&single=true&output=csv";
const MLB_ROSTERS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=71053884&single=true&output=csv";
const MLB_SCHEDULE_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=314629327&single=true&output=csv";
const MLB_TRENDS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=1443511953&single=true&output=csv";
const MLB_TEAM_GAME_LOGS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=1820985984&single=true&output=csv";
const MLB_TEAM_SEASON_STATS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=1542865210&single=true&output=csv";
const MLB_TEAM_TRENDS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=2103952049&single=true&output=csv";
const MLB_TOP_PLAYER_TRENDS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=111828453&single=true&output=csv";
const MLB_TOP_TEAM_TRENDS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=1644397014&single=true&output=csv";
const NFL_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=1933017030&single=true&output=csv";
const NFL_ROSTERS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=1700733763&single=true&output=csv";
const NFL_SCHEDULE_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=1131205016&single=true&output=csv";
const NFL_TRENDS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=1953623841&single=true&output=csv";
const NFL_TEAM_GAME_LOGS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=1231176215&single=true&output=csv";
const NFL_TEAM_SEASON_STATS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=1207032232&single=true&output=csv";
const NFL_TEAM_TRENDS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=40257281&single=true&output=csv";

const NBA_PROPS_PREMIUM_URL = "/.netlify/functions/nba-props-premium";
const NBA_PROPS_TEASER_URL = "/.netlify/functions/nba-props-teaser";
const NBA_PROPS_SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=590324617&single=true&output=csv";
const NHL_PROPS_PREMIUM_URL = "/.netlify/functions/nhl-props-premium";
const NHL_PROPS_TEASER_URL = "/.netlify/functions/nhl-props-teaser";
const MLB_PROPS_PREMIUM_URL = "/.netlify/functions/mlb-props-premium";
const MLB_PROPS_TEASER_URL = "/.netlify/functions/mlb-props-teaser";
const NFL_PROPS_PREMIUM_URL = "/.netlify/functions/nfl-props-premium";
const NFL_PROPS_TEASER_URL = "/.netlify/functions/nfl-props-teaser";
const NFL_PROPS_SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=2077637558&single=true&output=csv";

const TEAM_PROFILE_CONFIG = {

  nfl: {
    seasonStats: NFL_TEAM_SEASON_STATS_CSV_URL,
    teamTrends: NFL_TEAM_TRENDS_CSV_URL,
    schedule: NFL_SCHEDULE_CSV_URL,
    teamGameLogs: NFL_TEAM_GAME_LOGS_CSV_URL
  },

  nba: {
    seasonStats: NBA_TEAM_SEASON_STATS_CSV_URL,
    teamTrends: NBA_TEAM_TRENDS_CSV_URL,
    schedule: NBA_SCHEDULE_CSV_URL,
    teamGameLogs: NBA_TEAM_GAME_LOGS_CSV_URL
  },

  nhl: {
    seasonStats: NHL_TEAM_SEASON_STATS_CSV_URL,
    teamTrends: NHL_TEAM_TRENDS_CSV_URL,
    schedule: NHL_SCHEDULE_CSV_URL,
    teamGameLogs: NHL_TEAM_GAME_LOGS_CSV_URL
  },

  mlb: {
    seasonStats: MLB_TEAM_SEASON_STATS_CSV_URL,
    teamTrends: MLB_TEAM_TRENDS_CSV_URL,
    schedule: MLB_SCHEDULE_CSV_URL,
    teamGameLogs: MLB_TEAM_GAME_LOGS_CSV_URL
  }

};

const TIER_RULES = {
  Rookie: {
    maxRankingsPerGame: 5,
    showPlayerProps: false,
    showGameOdds: true,
    maxPropsToShow: 0,
    showTopBet: false,
    showLeaderboardCount: 3
  },
  Veteran: {
    maxRankingsPerGame: 5,
    showPlayerProps: false,
    showGameOdds: true,
    maxPropsToShow: 0,
    showTopBet: false,
    showLeaderboardCount: 5
  },
  "All-Star": {
    maxRankingsPerGame: 99,
    showPlayerProps: true,
    showGameOdds: true,
    maxPropsToShow: 10,
    showTopBet: false,
    showLeaderboardCount: 7
  },
  "Hall-of-Famer": {
    maxRankingsPerGame: 99,
    showPlayerProps: true,
    showGameOdds: true,
    maxPropsToShow: 25,
    showTopBet: true,
    showLeaderboardCount: 12
  },
  Legend: {
    maxRankingsPerGame: 99,
    showPlayerProps: true,
    showGameOdds: true,
    maxPropsToShow: 99999,
    showTopBet: true,
    showLeaderboardCount: 20
  }
};

const ODDS_PAGE_CONFIG = {
  nba: {
    csvUrl: NBA_CSV_URL,
    containerId: "nba-bets-container",
    leaderboardId: "nba-leaderboard",
    summaryId: "nba-odds-filter-summary",
    sportsbookFilterId: "nba-sportsbook-filter",
    gameFilterId: "nba-game-filter",
    tierFilterId: "nba-tier-filter",
    resetButtonId: "nba-odds-reset-filters",
    seeButtonId: "nba-see-odds-btn",
    lastUpdatedId: "nba-last-updated",
    emptyLabel: "NBA"
  },

  nhl: {
    csvUrl: NHL_CSV_URL,
    containerId: "nhl-bets-container",
    leaderboardId: "nhl-leaderboard",
    summaryId: "nhl-odds-filter-summary",
    sportsbookFilterId: "nhl-sportsbook-filter",
    gameFilterId: "nhl-game-filter",
    tierFilterId: "nhl-tier-filter",
    resetButtonId: "nhl-odds-reset-filters",
    seeButtonId: "nhl-see-odds-btn",
    lastUpdatedId: "nhl-last-updated",
    emptyLabel: "NHL"
  },

  mlb: {
    csvUrl: MLB_CSV_URL,
    containerId: "mlb-bets-container",
    leaderboardId: "mlb-leaderboard",
    summaryId: "mlb-odds-filter-summary",
    sportsbookFilterId: "mlb-sportsbook-filter",
    gameFilterId: "mlb-game-filter",
    tierFilterId: "mlb-tier-filter",
    resetButtonId: "mlb-odds-reset-filters",
    seeButtonId: "mlb-see-odds-btn",
    lastUpdatedId: "mlb-last-updated",
    emptyLabel: "MLB"
  },

  nfl: {
    csvUrl: NFL_CSV_URL,
    containerId: "nfl-bets-container",
    leaderboardId: "nfl-leaderboard",
    summaryId: "nfl-odds-filter-summary",
    sportsbookFilterId: "nfl-sportsbook-filter",
    gameFilterId: "nfl-game-filter",
    tierFilterId: "nfl-tier-filter",
    resetButtonId: "nfl-odds-reset-filters",
    seeButtonId: "nfl-see-odds-btn",
    lastUpdatedId: "nfl-last-updated",
    emptyLabel: "NFL"
  }
};

const PROPS_PAGE_CONFIG = {
  nba: {
    csvUrl: NBA_PROPS_SHEET_URL,
    teaserUrl: NBA_PROPS_TEASER_URL,
    containerId: "nba-props-container",
    leaderboardId: "nba-props-leaderboard",
    summaryId: "nba-props-filter-summary",
    gameFilterId: "nba-props-game-filter",
    propTypeFilterId: "nba-prop-type-filter",
    playerFilterId: "nba-player-filter",
    sportsbookFilterId: "nba-props-sportsbook-filter",
    sortFilterId: "nba-props-sort-filter",
    resetButtonId: "nba-props-reset-filters",
    lastUpdatedId: "nba-props-last-updated",
    emptyLabel: "NBA"
  },

  nhl: {
    csvUrl: NHL_PROPS_PREMIUM_URL,
    teaserUrl: NHL_PROPS_TEASER_URL,
    containerId: "nhl-props-container",
    leaderboardId: "nhl-props-leaderboard",
    summaryId: "nhl-props-filter-summary",
    gameFilterId: "nhl-props-game-filter",
    propTypeFilterId: "nhl-prop-type-filter",
    playerFilterId: "nhl-player-filter",
    sportsbookFilterId: "nhl-props-sportsbook-filter",
    sortFilterId: "nhl-props-sort-filter",
    resetButtonId: "nhl-props-reset-filters",
    lastUpdatedId: "nhl-props-last-updated",
    emptyLabel: "NHL"
  },

  mlb: {
    csvUrl: MLB_PROPS_PREMIUM_URL,
    teaserUrl: MLB_PROPS_TEASER_URL,
    containerId: "mlb-props-container",
    leaderboardId: "mlb-props-leaderboard",
    summaryId: "mlb-props-filter-summary",
    gameFilterId: "mlb-props-game-filter",
    propTypeFilterId: "mlb-prop-type-filter",
    playerFilterId: "mlb-player-filter",
    sportsbookFilterId: "mlb-props-sportsbook-filter",
    sortFilterId: "mlb-props-sort-filter",
    resetButtonId: "mlb-props-reset-filters",
    lastUpdatedId: "mlb-props-last-updated",
    emptyLabel: "MLB"
  },

  nfl: {
    csvUrl: NFL_PROPS_SHEET_URL,
    teaserUrl: NFL_PROPS_TEASER_URL,
    containerId: "nfl-props-container",
    leaderboardId: "nfl-props-leaderboard",
    summaryId: "nfl-props-filter-summary",
    gameFilterId: "nfl-props-game-filter",
    propTypeFilterId: "nfl-prop-type-filter",
    playerFilterId: "nfl-player-filter",
    sportsbookFilterId: "nfl-props-sportsbook-filter",
    sortFilterId: "nfl-props-sort-filter",
    resetButtonId: "nfl-props-reset-filters",
    lastUpdatedId: "nfl-props-last-updated",
    emptyLabel: "NFL"
  }
};

async function fetchSchedule(league) {

  const config = TEAM_PROFILE_CONFIG[league];

  if (!config) return [];

  const response =
    await fetch(config.schedule);

  const csv =
    await response.text();

  return parseCSV(csv);

}

async function fetchTeamSeasonStats(league) {

  const config = TEAM_PROFILE_CONFIG[league];

  if (!config) return [];

  const response = await fetch(config.seasonStats);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch ${league.toUpperCase()} team season stats: ${response.status}`
    );
  }

  const csv = await response.text();

  return parseCSV(csv);

}

async function fetchTeamTrends(league) {

  const config = TEAM_PROFILE_CONFIG[league];

  if (!config) return [];

  const response = await fetch(config.teamTrends);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch ${league.toUpperCase()} team trends: ${response.status}`
    );
  }

  const csv = await response.text();

  return parseCSV(csv);

}

async function fetchTeamSchedule(league) {

  const config = TEAM_PROFILE_CONFIG[league];

  if (!config) return [];

  const response = await fetch(config.schedule);

  const csv = await response.text();

  return parseCSV(csv);

}

async function fetchTeamGameLogs(league) {

  const config = TEAM_PROFILE_CONFIG[league];

  if (!config || !config.teamGameLogs) return [];

  const response = await fetch(config.teamGameLogs);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch ${league.toUpperCase()} team game logs: ${response.status}`
    );
  }

  const csv = await response.text();

  return parseCSV(csv);
}

function renderTeamGameLog(games, league = "nfl") {

  const container =
    document.getElementById("team-game-log-content");

  if (!container) return;

  if (!games || !games.length) {

    container.innerHTML = `
      <p class="player-directory-message">No recent games found.</p>
    `;

    return;
  }

  const sortedGames = [...games]
    .sort((a, b) => {
      return (
        new Date(b["Game Date"]).getTime() -
        new Date(a["Game Date"]).getTime()
      );
    })
    .slice(0, 10);

  if (league === "nfl") {

    container.innerHTML = `

      <div class="odds-table-wrap">

        <table class="odds-table">

          <thead>

            <tr>
              <th>Date</th>
              <th>Opponent</th>
              <th>Result</th>
              <th>PF</th>
              <th>PA</th>
              <th>Pass Yds</th>
              <th>Rush Yds</th>
              <th>TO</th>
              <th>Sacks</th>
            </tr>

          </thead>

          <tbody>

            ${sortedGames
              .map(createNFLTeamGameLogRow)
              .join("")}

          </tbody>

        </table>

      </div>

    `;

    return;
  }

  if (league === "mlb") {

    container.innerHTML = `

      <div class="odds-table-wrap">

        <table class="odds-table">

          <thead>

            <tr>
              <th>Date</th>
              <th>Opponent</th>
              <th>Result</th>
              <th>R</th>
              <th>RA</th>
              <th>Hits</th>
              <th>HR</th>
              <th>TB</th>
              <th>SO</th>
            </tr>

          </thead>

          <tbody>

            ${sortedGames
              .map(createMLBTeamGameLogRow)
              .join("")}

          </tbody>

        </table>

      </div>

    `;

    return;
  }

  if (league === "nba") {

    container.innerHTML = `

      <div class="odds-table-wrap">

        <table class="odds-table">

          <thead>

            <tr>
              <th>Date</th>
              <th>Opponent</th>
              <th>Result</th>
              <th>PF</th>
              <th>PA</th>
              <th>REB</th>
              <th>AST</th>
              <th>3PM</th>
              <th>TO</th>
            </tr>

          </thead>

          <tbody>

            ${sortedGames
              .map(createNBATeamGameLogRow)
              .join("")}

          </tbody>

        </table>

      </div>

    `;

    return;
  }

  if (league === "nhl") {

    container.innerHTML = `

      <div class="odds-table-wrap">

        <table class="odds-table">

          <thead>

            <tr>
              <th>Date</th>
              <th>Opponent</th>
              <th>Result</th>
              <th>GF</th>
              <th>GA</th>
              <th>SOG</th>
              <th>AST</th>
              <th>PTS</th>
              <th>SV</th>
            </tr>

          </thead>

          <tbody>

            ${sortedGames
              .map(createNHLTeamGameLogRow)
              .join("")}

          </tbody>

        </table>

      </div>

    `;

    return;
  }

  container.innerHTML =
    "<p>Recent-performance table not configured for this league yet.</p>";
}


function createNFLTeamGameLogRow(game) {

  const pointsFor =
    Number(game["Points For"] || 0);

  const pointsAllowed =
    Number(game["Points Allowed"] || 0);

  let result = "T";

  if (pointsFor > pointsAllowed) {
    result = "W";
  }

  if (pointsFor < pointsAllowed) {
    result = "L";
  }

  const resultClass =
    result === "W"
      ? "team-result-win"
      : result === "L"
        ? "team-result-loss"
        : "team-result-tie";

  return `

    <tr>

      <td>
        ${game["Game Date"] || "-"}
      </td>

      <td>
        ${game["Opponent"] || "-"}
      </td>

      <td>
        <span class="${resultClass}">
          ${result} ${logStat(pointsFor)}-${logStat(pointsAllowed)}
        </span>
      </td>

      <td>
        ${logStat(game["Points For"])}
      </td>

      <td>
        ${logStat(game["Points Allowed"])}
      </td>

      <td>
        ${logStat(game["Passing Yards"])}
      </td>

      <td>
        ${logStat(game["Rushing Yards"])}
      </td>

      <td>
        ${logStat(game["Turnovers"])}
      </td>

      <td>
        ${logStat(game["Sacks"])}
      </td>

    </tr>

  `;
}

function createMLBTeamGameLogRow(game) {

  const runsFor =
    Number(game["Runs For"] || 0);

  const runsAllowed =
    Number(game["Runs Allowed"] || 0);

  let result = "T";

  if (runsFor > runsAllowed) {
    result = "W";
  }

  if (runsFor < runsAllowed) {
    result = "L";
  }

  const resultClass =
    result === "W"
      ? "team-result-win"
      : result === "L"
        ? "team-result-loss"
        : "team-result-tie";

  return `

    <tr>

      <td>
        ${game["Game Date"] || "-"}
      </td>

      <td>
        ${game["Opponent"] || "-"}
      </td>

      <td>
        <span class="${resultClass}">
          ${result} ${logStat(runsFor)}-${logStat(runsAllowed)}
        </span>
      </td>

      <td>
        ${logStat(game["Runs For"])}
      </td>

      <td>
        ${logStat(game["Runs Allowed"])}
      </td>

      <td>
        ${logStat(game["Hits"])}
      </td>

      <td>
        ${logStat(game["Home Runs"])}
      </td>

      <td>
        ${logStat(game["Total Bases"])}
      </td>

      <td>
        ${logStat(game["Strikeouts"])}
      </td>

    </tr>

  `;
}

function createNHLTeamGameLogRow(game) {

  const goalsFor =
    Number(game["Goals For"] || 0);

  const goalsAllowed =
    Number(game["Goals Allowed"] || 0);

  const storedResult = String(game.Result || "").trim().toUpperCase();
  let result = storedResult;

  if (!result) {
    result = "T";
    if (goalsFor > goalsAllowed) result = "W";
    if (goalsFor < goalsAllowed) result = "L";
  }

  const resultClass =
    result === "W" || result === "OTW" || result === "SOW"
      ? "team-result-win"
      : result === "L"
        ? "team-result-loss"
        : "team-result-tie";

  return `

    <tr>

      <td>
        ${game["Game Date"] || "-"}
      </td>

      <td>
        ${game["Opponent"] || "-"}
      </td>

      <td>
        <span class="${resultClass}">
          ${result} ${logStat(goalsFor)}-${logStat(goalsAllowed)}
        </span>
      </td>

      <td>
        ${logStat(game["Goals For"])}
      </td>

      <td>
        ${logStat(game["Goals Allowed"])}
      </td>

      <td>
        ${logStat(game["Shots On Goal"])}
      </td>

      <td>
        ${logStat(game["Assists"])}
      </td>

      <td>
        ${logStat(game["Points"])}
      </td>

      <td>
        ${logStat(game["Saves"])}
      </td>

    </tr>

  `;
}

function createNBATeamGameLogRow(game) {

  const pointsFor =
    Number(game["Points For"] || 0);

  const pointsAllowed =
    Number(game["Points Allowed"] || 0);

  let result = "T";

  if (pointsFor > pointsAllowed) {
    result = "W";
  }

  if (pointsFor < pointsAllowed) {
    result = "L";
  }

  const resultClass =
    result === "W"
      ? "team-result-win"
      : result === "L"
        ? "team-result-loss"
        : "team-result-tie";

  return `

    <tr>

      <td>
        ${game["Game Date"] || "-"}
      </td>

      <td>
        ${game["Opponent"] || "-"}
      </td>

      <td>
        <span class="${resultClass}">
          ${result} ${logStat(pointsFor)}-${logStat(pointsAllowed)}
        </span>
      </td>

      <td>
        ${logStat(game["Points For"])}
      </td>

      <td>
        ${logStat(game["Points Allowed"])}
      </td>

      <td>
        ${logStat(game["Rebounds"])}
      </td>

      <td>
        ${logStat(game["Assists"])}
      </td>

      <td>
        ${logStat(game["Threes"])}
      </td>

      <td>
        ${logStat(game["Turnovers"])}
      </td>

    </tr>

  `;
}

function getSelectedTier(selectId) {
  const select = document.getElementById(selectId);
  return select ? select.value : "Rookie";
}

function formatEV(ev) {
  const num = Number(ev);
  if (Number.isNaN(num)) return "N/A";
  return num > 0 ? `+${num.toFixed(2)}` : num.toFixed(2);
}

function getEVClass(ev) {
  if (ev >= 0.25) return "ev-bright-green";
  if (ev >= 0.10) return "ev-light-green";
  if (ev >= 0) return "ev-yellow";
  return "ev-red";
}

function getTodayDateString() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Phoenix" }).format(new Date());
}

function normalizeDate(value) {
  if (!value) return "";

  const raw = String(value).trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;

  const mmddyyyyMatch = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (mmddyyyyMatch) {
    const month = mmddyyyyMatch[1].padStart(2, "0");
    const day = mmddyyyyMatch[2].padStart(2, "0");
    const year = mmddyyyyMatch[3];
    return `${year}-${month}-${day}`;
  }

  if (/^\d{4}-\d{2}-\d{2}T/.test(raw)) {
    const stamped = new Date(raw);
    if (!Number.isNaN(stamped.getTime())) {
      return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Phoenix" }).format(stamped);
    }
  }

  const parsed = new Date(raw);
  if (!Number.isNaN(parsed.getTime())) {
    const year = parsed.getFullYear();
    const month = String(parsed.getMonth() + 1).padStart(2, "0");
    const day = String(parsed.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  return raw;
}

function parseCSVLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    const nextChar = line[i + 1];

    if (char === '"' && inQuotes && nextChar === '"') {
      current += '"';
      i++;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  result.push(current.trim());
  return result;
}

function parseCSV(text) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length < 2) return [];

  const headers = parseCSVLine(lines[0]);

  return lines.slice(1).map((line) => {
    const values = parseCSVLine(line);
    const row = {};

    headers.forEach((header, index) => {
      row[header] = values[index] || "";
    });

    return row;
  });
}

function toNumber(value) {
  if (value === null || value === undefined || value === "") return NaN;
  const cleaned = String(value).replace(/[^0-9.-]/g, "");
  return Number(cleaned);
}

function safeText(value, fallback = "N/A") {
  return value && String(value).trim() !== "" ? String(value).trim() : fallback;
}

function formatAmericanOdds(value) {
  const num = toNumber(value);
  if (Number.isNaN(num)) return "N/A";
  return num > 0 ? `+${num}` : `${num}`;
}

function formatLineValue(value) {
  if (value === null || value === undefined || value === "") return "N/A";
  const num = Number(value);
  if (Number.isNaN(num)) return String(value).trim();
  if (Number.isInteger(num)) return `${num}`;
  return num.toFixed(1);
}

function formatProbability(prob) {
  if (prob === null || prob === undefined || Number.isNaN(prob)) return "N/A";
  return `${Math.round(prob * 100)}%`;
}

function formatSortLabel(sortValue) {
  const sortMap = {
    "ev-desc": "Highest EV",
    "score-desc": "Highest Sportacular Score",
    "ev-asc": "Lowest EV",
    "prob-desc": "Highest Probability",
    "odds-desc": "Highest Odds",
    "odds-asc": "Lowest Odds"
  };
  return sortMap[sortValue] || sortValue;
}

function getLastUpdatedTime() {
  return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function updateLastUpdated(id) {
  const element = document.getElementById(id);
  if (element) element.textContent = getLastUpdatedTime();
}

function getGameLabel(game) {
  return `${game.awayTeam} at ${game.homeTeam}`;
}

function getPropFullName(prop) {
  const fullNameFromSingleField = (prop.playerName || "").trim();
  const firstName = (prop.playerFirstName || "").trim();
  const lastName = (prop.playerLastName || "").trim();
  const combinedName = `${firstName} ${lastName}`.trim();
  if (fullNameFromSingleField) return fullNameFromSingleField;
  if (combinedName) return combinedName;
  return "";
}

function formatPropTypeLabel(propType) {
  if (!propType) return "Unknown Prop";

  const normalized = propType.trim().toLowerCase();
  const labelMap = {
    points: "Points",
    rebounds: "Rebounds",
    assists: "Assists",
    "pts+rebs+asts": "PRA",
    "points+rebounds+assists": "PRA",
    pra: "PRA",
    "3-pointers": "3-Pointers",
    three_pointers: "3-Pointers",
    threes: "3-Pointers",
    "made threes": "3-Pointers Made",
    shots: "Shots",
    "shots on goal": "Shots on Goal",
    shots_on_goal: "Shots on Goal",
    goals: "Goals",
    goal: "Goals",
    "points scored": "Points",
    player_points: "Points",
    player_rebounds: "Rebounds",
    player_assists: "Assists",
    player_points_rebounds_assists: "PRA",
    saves: "Saves",
    hits: "Hits",
    blocks: "Blocks",
    steals: "Steals"
  };

  if (labelMap[normalized]) return labelMap[normalized];

  return propType
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function renderEmptyState(container, message) {
  container.innerHTML = `
    <div class="empty-state">
      <h3>${message}</h3>
      <p>Check your sheet data, published CSV link, and today’s game dates.</p>
    </div>
  `;
}

function renderFilterSummary(containerId, filters) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const activeFilters = filters.filter((filter) => filter.value && filter.value !== "All" && filter.value !== "");

  if (activeFilters.length === 0) {
    container.innerHTML = `<div class="filter-summary-empty">Showing default view.</div>`;
    return;
  }

  container.innerHTML = activeFilters
    .map((filter) => `
      <div class="filter-pill">
        <strong>${filter.label}:</strong> ${filter.value}
      </div>
    `)
    .join("");
}

function renderLeaderboard(containerId, games, tierName = "Rookie", league = "nba") {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!games || games.length === 0) {
    container.innerHTML = `<div class="filter-summary-empty">No leaderboard data for the current view.</div>`;
    return;
  }

  const rules = TIER_RULES[tierName] || TIER_RULES.Rookie;

  const allRankings = games.flatMap((game) =>
    game.rankings.map((rank) => ({
      ...rank,
      gameLabel: matchupLinks(league, game.awayTeam, game.homeTeam),
      vendor: game.vendor,
      scheduleStatus: game.scheduleStatus,
      sourceGame: game
    }))
  );

  const plays = allRankings.filter((item) => item.side && item.side !== "No Play" && Number.isFinite(item.sportacularScore));
  if (!plays.length) {
    container.innerHTML = `<p class="board-note">No ranked Plays in this view. Live and Upcoming below still lists the other sides, including No Play on Veteran and above.</p>`;
    return new Set();
  }

  const limited = splitBalanced(
    plays.sort((a, b) => (b.sportacularScore ?? -1) - (a.sportacularScore ?? -1)),
    rules.showLeaderboardCount
  );
  const shownKeys = new Set();
  const rows = [];
  const addGroup = (title, items) => {
    if (!items.length) return;
    rows.push(`<div class="leaderboard-group">${title}</div>`);
    rows.push(`
      <div class="odds-table-wrap">
        <table class="odds-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Game</th>
              <th>Market</th>
              <th>Side</th>
              <th>Line</th>
              <th>Odds</th>
              <th>Score</th>
              <th>EV</th>
              <th>Book</th>
            </tr>
          </thead>
          <tbody>
            ${items.map((item, index) => {
              shownKeys.add(sideKey([item.sourceGame?.gameId, item.vendor, item.market, item.side]));
              const parts = oddsSideParts(item.sourceGame, item);
              return `
              <tr>
                <td>${index + 1}</td>
                <td>${item.gameLabel}</td>
                <td>${slateOddsText(item.market || "—")}</td>
                <td>${slateOddsText(parts.sideLabel)}</td>
                <td>${slateOddsText(parts.line)}</td>
                <td>${slateOddsText(parts.odds)}</td>
                <td>${formatSportacularScore(item.sportacularScore)}</td>
                <td class="${getEVClass(item.ev)}">${formatEV(item.ev)}</td>
                <td>${displayBook(item.vendor)}</td>
              </tr>
            `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `);
  };
  addGroup("Live", limited.live);
  addGroup("Upcoming", limited.upcoming);

  container.innerHTML = `<p class="board-note">Ranked Plays only. This is the sort. Live and Upcoming below is the rest of the board, including No Play on Veteran and above, with Edge and Model Confidence.</p>${rows.join("")}`;
  return shownKeys;
}

function renderPropsLeaderboard(containerId, props, limit = 5) {
  const container = document.getElementById(containerId);
  const shownKeys = new Set();
  if (!container) return shownKeys;

  const plays = (props || []).filter((prop) => isPlayableSide(prop.bestSide) && Number.isFinite(prop.sportacularScore));
  if (!plays.length) {
    container.innerHTML = `
      <div class="filter-summary-empty">No Play rows stay on Live and Upcoming. None of the current filters have a ranked Play.</div>
    `;
    return shownKeys;
  }

  const ranked = [...plays].sort((a, b) => (b.sportacularScore ?? -1) - (a.sportacularScore ?? -1));
  const groups = splitBalanced(ranked, limit);
  const blocks = [`<p class="board-note">Ranked Plays only. Live and Upcoming below keeps the other props, including No Play, with Edge, Model Confidence, and Trend Score.</p>`];
  const addGroup = (title, items) => {
    if (!items.length) return;
    blocks.push(`<div class="leaderboard-group">${title}</div>`);
      blocks.push(`
        <div class="odds-table-wrap">
          <table class="odds-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Player</th>
                <th>Prop</th>
                <th>Side</th>
                <th>Line</th>
                <th>Odds</th>
                <th>Score</th>
                <th>EV</th>
                <th>Book</th>
              </tr>
            </thead>
            <tbody>
              ${items.map((prop, index) => {
                shownKeys.add(sideKey([prop.gameId, prop.playerId || getPropFullName(prop), prop.propType, prop.lineValue, prop.bestSide, prop.vendor]));
                const fullName = getPropFullName(prop);
                const playerCell = prop.playerId && prop.league
                  ? `<a class="player-link" href="player.html?league=${encodeURIComponent(prop.league)}&id=${encodeURIComponent(prop.playerId)}">${fullName}</a>`
                  : fullName;
                return `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${playerCell}</td>
                    <td>${slateOddsText(formatPropTypeLabel(prop.propType))}</td>
                    <td>${slateOddsText(prop.bestSide || prop.betType || "—")}</td>
                    <td>${formatLineValue(prop.lineValue)}</td>
                    <td>${propOddsToShow(prop)}</td>
                    <td>${formatSportacularScore(prop.sportacularScore)}</td>
                    <td class="${getEVClass(prop.ev)}">${formatEV(prop.ev)}</td>
                    <td>${displayBook(prop.vendor)}</td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `);
  };
  addGroup("Live", groups.live);
  addGroup("Upcoming", groups.upcoming);
  container.innerHTML = blocks.join("");
  return shownKeys;
}

function readSheetNumber(value) {
  const number = toNumber(value);
  return Number.isFinite(number) ? number : null;
}

function formatSportacularScore(value) {
  return Number.isFinite(value) ? Number(value).toFixed(1) : "—";
}

function formatStoredPercent(value) {
  const number = toNumber(value);
  if (!Number.isFinite(number)) return "—";
  return `${number.toFixed(1)}%`;
}

function readTrendRate(value) {
  const raw = String(value ?? "").trim();
  if (!raw) return NaN;
  const number = toNumber(raw);
  if (!Number.isFinite(number)) return NaN;
  return raw.includes("%") || Math.abs(number) > 1 ? number / 100 : number;
}

function formatTrendScore(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "N/A";
  return `${number > 0 ? "+" : ""}${number.toFixed(1)}`;
}

function formatComplementPercent(value) {
  const number = toNumber(value);
  if (!Number.isFinite(number)) return "—";
  return `${(100 - number).toFixed(1)}%`;
}

function oddsMarketHitRate(row, market, side) {
  if (market === "Total") {
    if (side === "Over") return formatStoredPercent(row["Total Over Rate"]);
    if (side === "Under") return formatComplementPercent(row["Total Over Rate"]);
  }

  if (market === "Spread") {
    if (side === "Away") return formatStoredPercent(row["Away Cover Rate"]);
    if (side === "Home") return formatStoredPercent(row["Home Cover Rate"]);
  }

  return "—";
}

function buildRankingsFromRow(row) {
  const awayTeam = safeText(row["Away Team"], "Away Team");
  const homeTeam = safeText(row["Home Team"], "Home Team");
  const totalValue = safeText(row["Total Value"], "");
  const markets = [
    {
      market: "Total",
      sideKey: "Total Best Side",
      scoreKey: "Total Sportacular Score",
      riskKey: "Total Risk Tier",
      confidenceKey: "Total Confidence Tier",
      evKey: "Total Best EV"
    },
    {
      market: "Spread",
      sideKey: "Spread Best Side",
      scoreKey: "Spread Sportacular Score",
      riskKey: "Spread Risk Tier",
      confidenceKey: "Spread Confidence Tier",
      evKey: "Spread Best EV"
    },
    {
      market: "Moneyline",
      sideKey: "Moneyline Best Side",
      scoreKey: "Moneyline Sportacular Score",
      riskKey: "Moneyline Risk Tier",
      confidenceKey: "Moneyline Confidence Tier",
      evKey: "Moneyline Best EV"
    }
  ];

  const rankings = markets.map((market) => {
    const side = safeText(row[market.sideKey], "No Play");
    let bet = market.market;

    if (market.market === "Total" && side === "Over") bet = totalValue ? `Over ${totalValue}` : "Over";
    if (market.market === "Total" && side === "Under") bet = totalValue ? `Under ${totalValue}` : "Under";
    if (market.market === "Total" && side === "No Play") bet = "Total · No Play";
    if (market.market === "Spread" && side === "Away") bet = `${awayTeam} ${safeText(row["Spread Away Value"], "")}`.trim();
    if (market.market === "Spread" && side === "Home") bet = `${homeTeam} ${safeText(row["Spread Home Value"], "")}`.trim();
    if (market.market === "Spread" && side === "No Play") bet = "Spread · No Play";
    if (market.market === "Moneyline" && side === "Away") bet = `${awayTeam} ML`;
    if (market.market === "Moneyline" && side === "Home") bet = `${homeTeam} ML`;
    if (market.market === "Moneyline" && side === "No Play") bet = "Moneyline · No Play";

    const score = readSheetNumber(row[market.scoreKey]);
    const ev = readSheetNumber(row[market.evKey]);

    return {
      market: market.market,
      bet,
      side,
      ev: ev === null ? NaN : ev,
      sportacularScore: score,
      sportacularEdge: readSheetNumber(row[`${market.market} Sportacular Edge`]),
      modelConfidence: readSheetNumber(row[`${market.market} Model Confidence`]),
      risk: safeText(row[market.riskKey], "—"),
      confidence: safeText(row[market.confidenceKey], "—"),
      hitRate: oddsMarketHitRate(row, market.market, side),
      recommendation: side
    };
  });

  return rankings.sort((a, b) => (b.sportacularScore ?? -1) - (a.sportacularScore ?? -1));
}

function transformRowsToGames(rows) {
  const filteredRows = rows.filter((row) => {
    const gameDate = normalizeDate(row["Game Date"]);
    const awayTeam = safeText(row["Away Team"], "");
    const homeTeam = safeText(row["Home Team"], "");
    const vendor = safeText(row["Vendor"], "");
    return gameDate && awayTeam && homeTeam && vendor;
  });

  return filteredRows
    .map((row) => ({
      gameDate: normalizeDate(row["Game Date"]),
      awayTeam: safeText(row["Away Team"]),
      homeTeam: safeText(row["Home Team"]),
      vendor: safeText(row["Vendor"]),
      gameId: safeText(row["Game Id"], ""),
      spreadAwayValue: safeText(row["Spread Away Value"]),
      spreadAwayOdds: safeText(row["Spread Away Odds"]),
      spreadHomeValue: safeText(row["Spread Home Value"]),
      spreadHomeOdds: safeText(row["Spread Home Odds"]),
      moneylineAwayOdds: safeText(row["Moneyline Away Odds"]),
      moneylineHomeOdds: safeText(row["Moneyline Home Odds"]),
      totalValue: safeText(row["Total Value"]),
      totalOverOdds: safeText(row["Total Over Odds"]),
      totalUnderOdds: safeText(row["Total Under Odds"]),

      impliedProbAwayML: toNumber(row["Implied Prob Away ML"]),
      impliedProbHomeML: toNumber(row["Implied Prob Home ML"]),
      vigFreeProbAwayML: toNumber(row["Vig-Free Prob Away ML"]),
      vigFreeProbHomeML: toNumber(row["Vig-Free Prob Home ML"]),
      moneylineEdgeAway: toNumber(row["Moneyline Edge Away"]),
      moneylineEdgeHome: toNumber(row["Moneyline Edge Home"]),
      bestMLEdge: toNumber(row["Best ML Edge"]),
      bestMarket: safeText(row["Best Market"], "No Play"),
      bestMarketSide: safeText(row["Best Market Side"], ""),
      bestMarketScore: readSheetNumber(row["Best Market Score"]),

      rankings: buildRankingsFromRow(row)
    }))
    .filter((game) => game.rankings.length > 0);
}

function buildPropsFromRows(rows, league = "mlb") {

  const props = [];

  rows.forEach((row) => {

    const gameDate =
      normalizeDate(
        row["Game Date"]
      );

    const playerId =
      safeText(
        row["Player Id"],
        ""
      );

    const playerName =
      safeText(
        row["Player Name"],
        ""
      );

    const playerFirstName =
      safeText(
        row["Player First Name"],
        ""
      );

    const playerLastName =
      safeText(
        row["Player Last Name"],
        ""
      );

    const resolvedPlayerName =
      playerName ||
      `${playerFirstName} ${playerLastName}`.trim();

    const vendor =
      safeText(
        row["Vendor"],
        ""
      );

    const propType =
      safeText(
        row["Prop Type"],
        ""
      );

    const lineValue =
      safeText(
        row["Line Value"],
        ""
      );

    const overOdds =
      safeText(
        row["Over Odds"],
        ""
      );

    const underOdds =
      safeText(
        row["Under Odds"],
        ""
      );

    const genericOdds =
      safeText(
        row["Odds"],
        ""
      );

    const bestSide =
      safeText(
        row["Best Side"],
        ""
      );

    const normalizedBestSide =
      bestSide
        .trim()
        .toLowerCase();


    // --------------------------------------------
    // Universal A:AJ model outputs
    // --------------------------------------------

    const modelProbOver =
      toNumber(
        row["Model Prob Over"]
      );

    const modelProbUnder =
      toNumber(
        row["Model Prob Under"]
      );

    const evOver =
      toNumber(
        row["EV Over"]
      );

    const evUnder =
      toNumber(
        row["EV Under"]
      );

    const bestEVRaw =
      toNumber(
        row["Best EV"]
      );

    const bestEV =
      Number.isFinite(bestEVRaw)
        ? bestEVRaw
        : null;

    const bestModelProbabilityRaw =
      toNumber(
        row["Best Model Probability"]
      );

    const bestModelProbability =
      Number.isFinite(bestModelProbabilityRaw)
        ? bestModelProbabilityRaw
        : null;

    const bestPriceEdgeRaw =
      toNumber(
        row["Best Price Edge"]
      );

    const bestPriceEdge =
      Number.isFinite(bestPriceEdgeRaw)
        ? bestPriceEdgeRaw
        : null;

    const riskScoreRaw =
      toNumber(
        row["Risk Score"]
      );

    const riskScore =
      Number.isFinite(riskScoreRaw)
        ? riskScoreRaw
        : null;

    const modelConfidenceRaw =
      toNumber(
        row["Model Confidence"]
      );

    const modelConfidence =
      Number.isFinite(modelConfidenceRaw)
        ? modelConfidenceRaw
        : null;

    const sportacularScoreRaw =
      toNumber(
        row["Sportacular Score"]
      );

    const sportacularScore =
      Number.isFinite(sportacularScoreRaw)
        ? sportacularScoreRaw
        : null;

    const sportacularEdgeRaw =
      toNumber(
        row["Sportacular Edge"]
      );

    const sportacularEdge =
      Number.isFinite(sportacularEdgeRaw)
        ? sportacularEdgeRaw
        : null;


    // --------------------------------------------
    // Only actionable P15 sides become website
    // betting opportunities.
    // --------------------------------------------

    let betType = "";
    let ev = NaN;
    let probability = NaN;
    let selectedOdds = "";

    if (normalizedBestSide === "over") {

      betType = "Over";
      ev = evOver;
      probability = modelProbOver;
      selectedOdds = overOdds;

    } else if (normalizedBestSide === "under") {

      betType = "Under";
      ev = evUnder;
      probability = modelProbUnder;
      selectedOdds = underOdds;

    } else {

      betType = "No Play";
      ev = Number.isFinite(bestEV) ? bestEV : NaN;
      probability = Number.isFinite(bestModelProbability) ? bestModelProbability : NaN;
      selectedOdds = genericOdds || overOdds || underOdds;

    }


    const awayTeam =
      safeText(
        row["Away Team"],
        ""
      );

    const homeTeam =
      safeText(
        row["Home Team"],
        ""
      );

    const gameLabel =
      awayTeam && homeTeam
        ? `${awayTeam} at ${homeTeam}`
        : "";


    if (
      !gameDate ||
      !resolvedPlayerName ||
      !vendor ||
      !propType ||
      lineValue === "" ||
      (betType !== "No Play" && !Number.isFinite(ev))
    ) {
      return;
    }


    props.push({

      gameDate,

      playerId,

      gameId:
        safeText(
          row["Game Id"],
          ""
        ),

      league,

      playerName:
        resolvedPlayerName,

      playerFirstName,

      playerLastName,

      vendor,

      propType,

      lineValue,

      betType,

      overOdds,

      underOdds,

      genericOdds:
        selectedOdds ||
        genericOdds,

      // Existing frontend still uses this field name.
      // It now contains the selected P15 model probability.
      impliedProbability:
        Number.isFinite(probability)
          ? probability
          : bestModelProbability,

      ev,

      bestSide:
        bestSide || null,

      bestEV,

      bestModelProbability,

      bestPriceEdge,

      trendScore:
        toNumber(
          row["Trend Score"]
        ),

      trendStrength:
        safeText(
          row["Trend Strength"],
          ""
        ),

      riskScore,

      riskTier:
        safeText(
          row["Risk Tier"],
          ""
        ),

      modelConfidence,

      sportacularScore,

      sportacularEdge,

      confidenceTier:
        safeText(
          row["Confidence Tier"],
          ""
        ),

      lineHitRate: formatStoredPercent(row["Line Hit Rate"]),

      awayTeam,

      homeTeam,

      gameLabel

    });

  });


  return props;

}

function buildNFLPropsFromRows(rows) {
  const props = [];

  rows.forEach((row) => {
    const gameDate = normalizeDate(row["Game Date"]);

    const playerId =
      safeText(
        row["Player Id"] ||
        row["Player ID"],
        ""
      );

    const playerFirstName = safeText(
      row["Player First Name"],
      ""
    );

    const playerLastName = safeText(
      row["Player Last Name"],
      ""
    );

    const combinedName =
      `${playerFirstName} ${playerLastName}`.trim();

    const playerName =
      safeText(row["Player Name"], "") ||
      combinedName;

    const vendor = safeText(row["Vendor"], "");
    const propType = safeText(row["Prop Type"], "");
    const lineValue = safeText(row["Line Value"], "");

    const overOdds = safeText(row["Over Odds"], "");
    const underOdds = safeText(row["Under Odds"], "");
    const listedOdds = safeText(row["Odds"], "");
    const overPrice = overOdds || listedOdds;

    const awayTeam = safeText(row["Away Team"], "");
    const homeTeam = safeText(row["Home Team"], "");

    const gameLabel =
      awayTeam && homeTeam
        ? `${awayTeam} at ${homeTeam}`
        : "";

    const overEV = toNumber(row["EV Over"]);
    const underEV = toNumber(row["EV Under"]);

    const impliedProbOver = toNumber(
      row["Model Prob Over"] ||
      row["Implied Prob Over"]
    );

    const impliedProbUnder = toNumber(
      row["Model Prob Under"] ||
      row["Implied Prob Under"]
    );

    const bestSide = safeText(
      row["Best Side"],
      ""
    );

    const bestEVRaw = toNumber(
      row["Best EV"]
    );

    const bestEV =
      Number.isFinite(bestEVRaw)
        ? bestEVRaw
        : null;

    const bestModelProbabilityRaw = toNumber(
      row["Best Model Probability"]
    );

    const bestModelProbability =
      Number.isFinite(bestModelProbabilityRaw)
        ? bestModelProbabilityRaw
        : null;

    const riskTier = safeText(
      row["Risk Tier"],
      ""
    );

    const bestPriceEdgeRaw = toNumber(
      row["Best Price Edge"]
    );

    const bestPriceEdge =
      Number.isFinite(bestPriceEdgeRaw)
        ? bestPriceEdgeRaw
        : null;

    const modelConfidenceRaw = toNumber(
      row["Model Confidence"]
    );

    const modelConfidence =
      Number.isFinite(modelConfidenceRaw)
        ? modelConfidenceRaw
        : null;

    const sportacularScore = readSheetNumber(row["Sportacular Score"]);
    const sportacularEdge = readSheetNumber(row["Sportacular Edge"]);
    const confidenceTier = safeText(row["Confidence Tier"], "");
    const lineHitRate = formatStoredPercent(row["Line Hit Rate"]);

    if (
      playerName &&
      vendor &&
      propType &&
      lineValue !== "" &&
      overPrice !== "" &&
      !Number.isNaN(overEV)
    ) {
    if (bestSide === "Over") {
      props.push({
        gameDate,
        playerId,
        gameId: safeText(row["Game Id"], ""),
        league: "nfl",
        playerName,
        playerFirstName,
        playerLastName,
        vendor,
        propType,
        lineValue,
        betType: "Over",
        overOdds: overPrice,
        underOdds,
        genericOdds: overPrice,
        impliedProbability: impliedProbOver,
        ev: overEV,

        bestSide,
        bestEV,
        bestModelProbability,
        bestPriceEdge,
        riskTier,
        modelConfidence,
        sportacularScore,
        sportacularEdge,
        confidenceTier,
        lineHitRate,
        trendScore: toNumber(row["Trend Score"]),

        awayTeam,
        homeTeam,
        gameLabel
      });
    }
    }

    if (
      playerName &&
      vendor &&
      propType &&
      lineValue !== "" &&
      underOdds !== "" &&
      !Number.isNaN(underEV)
    ) {
    if (bestSide === "Under") {
      props.push({
        gameDate,
        playerId,
        gameId: safeText(row["Game Id"], ""),
        league: "nfl",
        playerName,
        playerFirstName,
        playerLastName,
        vendor,
        propType,
        lineValue,
        betType: "Under",
        overOdds,
        underOdds,
        genericOdds: underOdds,
        impliedProbability: impliedProbUnder,
        ev: underEV,

        bestSide,
        bestEV,
        bestModelProbability,
        bestPriceEdge,
        riskTier,
        modelConfidence,
        sportacularScore,
        sportacularEdge,
        confidenceTier,
        lineHitRate,

        trendScore: toNumber(row["Trend Score"]),

        awayTeam,
        homeTeam,
        gameLabel
      });
    }
    }

    const namedSide = bestSide.trim().toLowerCase();
    if (
      namedSide !== "over" &&
      namedSide !== "under" &&
      playerName &&
      vendor &&
      propType &&
      lineValue !== ""
    ) {
      props.push({
        gameDate,
        playerId,
        gameId: safeText(row["Game Id"], ""),
        league: "nfl",
        playerName,
        playerFirstName,
        playerLastName,
        vendor,
        propType,
        lineValue,
        betType: "No Play",
        overOdds: overPrice,
        underOdds,
        genericOdds: listedOdds || overPrice || underOdds,
        impliedProbability: bestModelProbability,
        ev: Number.isFinite(bestEV) ? bestEV : NaN,
        bestSide: bestSide || "No Play",
        bestEV,
        bestModelProbability,
        bestPriceEdge,
        riskTier,
        modelConfidence,
        sportacularScore,
        sportacularEdge,
        confidenceTier,
        lineHitRate,
        trendScore: toNumber(row["Trend Score"]),
        awayTeam,
        homeTeam,
        gameLabel
      });
    }
  });

  const bestMarkets = new Map();

  props.forEach((prop) => {
    const marketKey = [
      prop.gameDate,
      prop.awayTeam,
      prop.homeTeam,
      prop.playerId || prop.playerName,
      prop.propType
    ].join("|");

    const existing = bestMarkets.get(marketKey);

    if (!existing) {
      bestMarkets.set(marketKey, prop);
      return;
    }

    const currentScore = Number.isFinite(prop.sportacularScore) ? prop.sportacularScore : -Infinity;
    const existingScore = Number.isFinite(existing.sportacularScore) ? existing.sportacularScore : -Infinity;

    if (currentScore > existingScore) {
      bestMarkets.set(marketKey, prop);
      return;
    }

    if (currentScore === existingScore) {
      const currentProbability =
        Number.isFinite(prop.bestModelProbability)
          ? prop.bestModelProbability
          : -Infinity;

      const existingProbability =
        Number.isFinite(existing.bestModelProbability)
          ? existing.bestModelProbability
          : -Infinity;

      if (currentProbability > existingProbability) {
        bestMarkets.set(marketKey, prop);
      }
    }
  });

  const consolidatedProps =
    Array.from(bestMarkets.values());

  return consolidatedProps;
}

function americanImplied(odds) {
  const price = Number(odds);
  if (!Number.isFinite(price) || price === 0) return null;
  return price > 0 ? 100 / (price + 100) : Math.abs(price) / (Math.abs(price) + 100);
}

function vigFreePair(sideOdds, otherOdds) {
  const side = americanImplied(sideOdds);
  const other = americanImplied(otherOdds);
  if (side === null || other === null || side + other === 0) return null;
  return side / (side + other);
}

function storedRate(value) {
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) return null;
  if (number > 1 && number <= 100) return number / 100;
  if (number > 100) return null;
  return number;
}

function rankedVigFree(game, rank) {
  const side = String(rank?.side || "").trim();
  if (!game || !rank) return null;
  if (rank.market === "Moneyline") {
    const away = side === "Away";
    const stored = storedRate(away ? game.vigFreeProbAwayML : game.vigFreeProbHomeML);
    if (stored !== null) return stored;
    return vigFreePair(
      away ? game.moneylineAwayOdds : game.moneylineHomeOdds,
      away ? game.moneylineHomeOdds : game.moneylineAwayOdds
    );
  }
  if (rank.market === "Spread") {
    const away = side === "Away";
    return vigFreePair(
      away ? game.spreadAwayOdds : game.spreadHomeOdds,
      away ? game.spreadHomeOdds : game.spreadAwayOdds
    );
  }
  if (rank.market === "Total") {
    const under = side === "Under";
    return vigFreePair(
      under ? game.totalUnderOdds : game.totalOverOdds,
      under ? game.totalOverOdds : game.totalUnderOdds
    );
  }
  return null;
}

function oddsSideParts(game, rank) {
  const side = String(rank?.side || "").trim();
  if (!game || !rank) return { sideLabel: "—", line: "—", odds: "N/A" };
  if (side.toLowerCase() === "no play") {
    if (rank.market === "Total") {
      return {
        sideLabel: "No Play",
        line: formatLineValue(game.totalValue),
        odds: `${formatAmericanOdds(game.totalOverOdds)} / ${formatAmericanOdds(game.totalUnderOdds)}`
      };
    }
    if (rank.market === "Spread") {
      return {
        sideLabel: "No Play",
        line: `${formatLineValue(game.spreadAwayValue)} / ${formatLineValue(game.spreadHomeValue)}`,
        odds: `${formatAmericanOdds(game.spreadAwayOdds)} / ${formatAmericanOdds(game.spreadHomeOdds)}`
      };
    }
    if (rank.market === "Moneyline") {
      return {
        sideLabel: "No Play",
        line: "—",
        odds: `${formatAmericanOdds(game.moneylineAwayOdds)} / ${formatAmericanOdds(game.moneylineHomeOdds)}`
      };
    }
  }
  if (rank.market === "Total") {
    return {
      sideLabel: side || "—",
      line: formatLineValue(game.totalValue),
      odds: formatAmericanOdds(side === "Under" ? game.totalUnderOdds : game.totalOverOdds)
    };
  }
  if (rank.market === "Spread") {
    const away = side === "Away";
    return {
      sideLabel: (away ? game.awayTeam : game.homeTeam) || "—",
      line: formatLineValue(away ? game.spreadAwayValue : game.spreadHomeValue),
      odds: formatAmericanOdds(away ? game.spreadAwayOdds : game.spreadHomeOdds)
    };
  }
  if (rank.market === "Moneyline") {
    const away = side === "Away";
    return {
      sideLabel: (away ? game.awayTeam : game.homeTeam) || "—",
      line: "—",
      odds: formatAmericanOdds(away ? game.moneylineAwayOdds : game.moneylineHomeOdds)
    };
  }
  return { sideLabel: side || "—", line: "—", odds: "N/A" };
}

function propOddsToShow(prop) {
  const betTypeLower = (prop?.betType || "").toLowerCase();
  if (betTypeLower.includes("over")) return formatAmericanOdds(prop.overOdds || prop.genericOdds);
  if (betTypeLower.includes("under")) return formatAmericanOdds(prop.underOdds || prop.genericOdds);
  return formatAmericanOdds(prop.genericOdds || prop.overOdds || prop.underOdds);
}

function parlaySideToken(value) {
  const text = String(value || "").trim().toLowerCase();
  if (!text || text === "—" || text === "-") return "";
  if (text === "no play") return "No Play";
  if (text.includes("under")) return "Under";
  if (text.includes("over")) return "Over";
  if (text === "away") return "Away";
  if (text === "home") return "Home";
  return String(value || "").trim();
}

function parlayPropQuery(prop, playerName) {
  const name = playerName || (typeof getPropFullName === "function" ? getPropFullName(prop) : "") || "Player";
  const propType = prop?.propType || prop?.displayName || "Prop";
  const rawLine = prop?.lineValue ?? prop?.line ?? "";
  const shownLine = String(rawLine).trim() || "—";
  const side = parlaySideToken(prop?.bestSide || prop?.betType || prop?.recommendation || "");
  const shownSide = side === "No Play" ? "" : side;
  const book = displayBook(prop?.vendor || prop?.sportsbook);
  return `${name} ${propType} ${shownLine} ${shownSide} ${book}`.replace(/\s+/g, " ").trim();
}

function parlayOddsLine(game, rank) {
  const side = String(rank?.side || "").trim();
  if (rank?.market === "Total") return game?.totalValue ?? "";
  if (rank?.market === "Spread") return side === "Away" ? (game?.spreadAwayValue ?? "") : (game?.spreadHomeValue ?? "");
  return "";
}

function parlayOddsHref(game, rank, league) {
  const params = new URLSearchParams({
    league: String(league || "").toLowerCase(),
    board: "odds",
    game: game?.gameId || "",
    market: rank?.market || "",
    side: rank?.side || "",
    line: parlayOddsLine(game, rank),
    book: game?.vendor || "",
    q: parlayOddsQuery(game, rank)
  });
  return `parlay.html?${params.toString()}`;
}

function parlayPropHref(prop, league, playerName) {
  const params = new URLSearchParams({
    league: String(league || prop?.league || "").toLowerCase(),
    board: "props",
    game: prop?.gameId || "",
    player: prop?.playerId || playerName || "",
    prop: prop?.propType || prop?.displayName || "",
    side: parlaySideToken(prop?.bestSide || prop?.betType || prop?.recommendation || ""),
    line: prop?.lineValue ?? prop?.line ?? "",
    book: prop?.vendor || prop?.sportsbook || "",
    q: parlayPropQuery(prop, playerName)
  });
  return `parlay.html?${params.toString()}`;
}

function parlayAddLink(href) {
  return `<a class="table-add-link" href="${href}">Add</a>`;
}

function parlayOddsQuery(game, rank) {
  const away = game.awayTeam || "Away";
  const home = game.homeTeam || "Home";
  const side = String(rank?.side || "").trim();
  let sideLabel = side || "—";
  let line = "—";
  if (rank?.market === "Total") {
    const raw = game.totalValue;
    line = raw === undefined || raw === null || String(raw).trim() === "" ? "—" : String(raw);
  } else if (rank?.market === "Spread") {
    const awaySide = side === "Away";
    sideLabel = (awaySide ? game.awayTeam : game.homeTeam) || "—";
    const raw = awaySide ? game.spreadAwayValue : game.spreadHomeValue;
    line = raw === undefined || raw === null || String(raw).trim() === "" ? "—" : String(raw);
  } else if (rank?.market === "Moneyline") {
    sideLabel = (side === "Away" ? game.awayTeam : game.homeTeam) || "—";
  }
  return `${away} at ${home} ${rank?.market || ""} ${sideLabel} ${line} ${displayBook(game.vendor)}`.replace(/\s+/g, " ").trim();
}

function oddsBoardRow(game, rank, league, rankNumber) {
  const parts = oddsSideParts(game, rank);
  const status = game.scheduleStatus ? ` · ${slateOddsText(statusLabel(game.scheduleStatus))}` : "";
  return `
    <tr>
      <td class="rank-col">${rankNumber}</td>
      <td>${matchupLinks(league, game.awayTeam, game.homeTeam)}${status}</td>
      <td>${slateOddsText(rank.market || "—")}</td>
      <td>${slateOddsText(parts.sideLabel)}</td>
      <td>${slateOddsText(parts.line)}</td>
      <td>${slateOddsText(parts.odds)}</td>
      <td>${formatProbability(rankedVigFree(game, rank))}</td>
      <td>${formatSportacularScore(rank.sportacularScore)}</td>
      <td>${formatSportacularScore(rank.sportacularEdge)}</td>
      <td>${formatSportacularScore(rank.modelConfidence)}</td>
      <td>${slateOddsText(rank.confidence || "—")}</td>
      <td>${slateOddsText(displayBook(game.vendor))}</td>
      <td>${gameHasStarted(game.scheduleStatus) ? "" : parlayAddLink(parlayOddsHref(game, rank, league))}</td>
    </tr>
  `;
}

function sideKey(parts) {
  return parts.map((part) => String(part ?? "").trim().toLowerCase()).join("|");
}

function tierSeesNoPlay(tierName) {
  return tierName && tierName !== "Rookie";
}

function isNoPlaySide(side) {
  return String(side || "").trim().toLowerCase() === "no play";
}

function oddsBoardTable(games, tierName, league, hideKeys) {
  const rules = TIER_RULES[tierName] || TIER_RULES.Rookie;
  const hiddenKeys = hideKeys || new Set();
  let hidden = 0;
  const rows = [];
  games.forEach((game) => {
    const ranked = [...(game.rankings || [])]
      .filter((item) => {
        const noPlay = isNoPlaySide(item.side);
        if (noPlay && !tierSeesNoPlay(tierName)) return false;
        const key = sideKey([game.gameId, game.vendor, item.market, item.side]);
        return !hiddenKeys.has(key);
      })
      .sort((a, b) => (b.sportacularScore ?? -1) - (a.sportacularScore ?? -1));
    hidden += Math.max(ranked.length - rules.maxRankingsPerGame, 0);
    ranked.slice(0, rules.maxRankingsPerGame).forEach((rank) => rows.push({ game, rank }));
  });
  rows.sort((a, b) => {
    const aPlay = isNoPlaySide(a.rank.side) ? 1 : 0;
    const bPlay = isNoPlaySide(b.rank.side) ? 1 : 0;
    if (aPlay !== bPlay) return aPlay - bPlay;
    return (b.rank.sportacularScore ?? -1) - (a.rank.sportacularScore ?? -1);
  });
  if (!rows.length) return `<p class="player-directory-message">No additional sides in this group. Ranked Plays are in the table above.</p>`;
  return `
    <div class="odds-table-wrap pin-last-col">
      <table class="odds-table">
        <thead>
          <tr>
            <th class="rank-col">#</th>
            <th>Matchup</th>
            <th>Market</th>
            <th>Side</th>
            <th>Line</th>
            <th>Odds</th>
            <th>Vig-Free</th>
            <th>Score</th>
            <th>Edge</th>
            <th>Model Confidence</th>
            <th>Confidence Tier</th>
            <th>Book</th>
            <th>Add</th>
          </tr>
        </thead>
        <tbody>${rows.map(({ game, rank }, index) => oddsBoardRow(game, rank, league, index + 1)).join("")}</tbody>
      </table>
    </div>
    ${hidden > 0 ? `<div class="locked-overlay"><h4>Unlock More Bets</h4><p>${hidden} more ranked side${hidden === 1 ? "" : "s"} available in higher tiers.</p></div>` : ""}
  `;
}

function createBetCard(game, tierName = "Rookie", league = "nba") {
  const rules = TIER_RULES[tierName] || TIER_RULES.Rookie;
  const ranked = [...game.rankings]
    .filter((item) => String(item.side || "").trim().toLowerCase() !== "no play")
    .sort((a, b) => (b.sportacularScore ?? -1) - (a.sportacularScore ?? -1));
  const visibleRankings = ranked.slice(0, rules.maxRankingsPerGame);
  const isPlay = game.bestMarket && game.bestMarket !== "No Play" && game.bestMarket !== "N/A";
  const headline = isPlay
    ? game.rankings.find((item) => item.market === game.bestMarket) || null
    : null;

  const rankingsHTML = visibleRankings.length
    ? visibleRankings.map((item, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>${item.bet}</td>
          <td>${formatSportacularScore(item.sportacularScore)}</td>
          <td>${item.confidence || "—"}</td>
          <td>${item.risk || "—"}</td>
          <td>${item.hitRate || "—"}</td>
          <td class="${getEVClass(item.ev)}">${formatEV(item.ev)}</td>
        </tr>
      `).join("")
    : `<tr><td colspan="7">No ranked sides</td></tr>`;

  const lockedCount = Math.max(ranked.length - visibleRankings.length, 0);

  return `
    <article class="bet-card">
      <div class="bet-card-header">
        <div>
          <h3>${matchupLinks(league, game.awayTeam, game.homeTeam)}</h3>
          <p class="bet-subtext">Sportsbook: ${displayBook(game.vendor)} | Game Date: ${game.gameDate}${game.scheduleStatus ? ` | ${statusLabel(game.scheduleStatus)}` : ""}</p>
        </div>
        <div class="bet-card-analytics">
          <table class="odds-table odds-summary-table">
            <tbody>
              <tr>
                <th scope="row">Best Market</th>
                <td>${isPlay ? `${game.bestMarket} · ${game.bestMarketSide}` : "No Play"}</td>
              </tr>
              <tr>
                <th scope="row">Sportacular Score</th>
                <td>${isPlay ? formatSportacularScore(game.bestMarketScore) : "—"}</td>
              </tr>
              <tr>
                <th scope="row">Confidence</th>
                <td>${headline?.confidence || "—"}</td>
              </tr>
              <tr>
                <th scope="row">Risk</th>
                <td>${headline?.risk || "—"}</td>
              </tr>
              <tr>
                <th scope="row">Hit Rate</th>
                <td>${headline?.hitRate || "—"}</td>
              </tr>
            </tbody>
          </table>
          ${isPlay && headline && !gameHasStarted(game.scheduleStatus) ? `<a class="card-link" href="${parlayOddsHref(game, headline, league)}">Add Best Side to Parlay</a>` : ""}
        </div>
      </div>

      <div class="market-grid">
        <div class="market-box">
          <h4>Spread</h4>
          <div class="odds-table-wrap">
            <table class="odds-table">
              <thead>
                <tr><th>Team</th><th>Line</th><th>Odds</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>${game.awayTeam}</td>
                  <td>${formatLineValue(game.spreadAwayValue)}</td>
                  <td>${formatAmericanOdds(game.spreadAwayOdds)}</td>
                </tr>
                <tr>
                  <td>${game.homeTeam}</td>
                  <td>${formatLineValue(game.spreadHomeValue)}</td>
                  <td>${formatAmericanOdds(game.spreadHomeOdds)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="market-box">
          <h4>Moneyline</h4>
          <div class="odds-table-wrap">
            <table class="odds-table">
              <thead>
                <tr><th>Team</th><th>Odds</th><th>Implied</th><th>Vig-Free</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>${game.awayTeam}</td>
                  <td>${formatAmericanOdds(game.moneylineAwayOdds)}</td>
                  <td>${formatProbability(game.impliedProbAwayML)}</td>
                  <td>${formatProbability(game.vigFreeProbAwayML)}</td>
                </tr>
                <tr>
                  <td>${game.homeTeam}</td>
                  <td>${formatAmericanOdds(game.moneylineHomeOdds)}</td>
                  <td>${formatProbability(game.impliedProbHomeML)}</td>
                  <td>${formatProbability(game.vigFreeProbHomeML)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="market-box">
          <h4>Total</h4>
          <div class="odds-table-wrap">
            <table class="odds-table">
              <thead>
                <tr><th>Side</th><th>Line</th><th>Odds</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>Over</td>
                  <td>${formatLineValue(game.totalValue)}</td>
                  <td>${formatAmericanOdds(game.totalOverOdds)}</td>
                </tr>
                <tr>
                  <td>Under</td>
                  <td>${formatLineValue(game.totalValue)}</td>
                  <td>${formatAmericanOdds(game.totalUnderOdds)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="rank-list">
        <h4>Sportacular Scores</h4>
        <div class="odds-table-wrap">
          <table class="odds-table odds-score-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Bet</th>
                <th>Score</th>
                <th>Confidence</th>
                <th>Risk</th>
                <th>Hit</th>
                <th>EV</th>
              </tr>
            </thead>
            <tbody>
              ${rankingsHTML}
            </tbody>
          </table>
        </div>
        ${lockedCount > 0 ? `
          <div class="locked-overlay">
            <h4>Unlock More Bets</h4>
            <p>${lockedCount} more ranked bet${lockedCount === 1 ? "" : "s"} available in higher tiers.</p>
          </div>
        ` : ""}
      </div>
    </article>
  `;
}

function createPropCard(prop, rankNumber) {
  const probabilityText =
    prop.league === "nfl" &&
    Number.isFinite(prop.bestModelProbability)
      ? formatProbability(prop.bestModelProbability)
      : formatProbability(prop.impliedProbability);
  const betTypeLower = (prop.betType || "").toLowerCase();
  let oddsToShow = "N/A";
  if (betTypeLower.includes("over")) oddsToShow = formatAmericanOdds(prop.overOdds || prop.genericOdds);
  else if (betTypeLower.includes("under")) oddsToShow = formatAmericanOdds(prop.underOdds || prop.genericOdds);
  else oddsToShow = formatAmericanOdds(prop.genericOdds || prop.overOdds || prop.underOdds);

  const fullName = getPropFullName(prop);
  const confidenceText = prop.confidenceTier || (Number.isFinite(prop.modelConfidence) ? prop.modelConfidence.toFixed(1) : "—");
  const playerTitle = prop.playerId && prop.league
    ? `<a class="player-link" href="player.html?league=${encodeURIComponent(prop.league)}&id=${encodeURIComponent(prop.playerId)}">${slateOddsText(fullName)}</a>`
    : slateOddsText(fullName);
  const parlayLink = gameHasStarted(prop.scheduleStatus)
    ? ""
    : parlayAddLink(parlayPropHref(prop, prop.league || ""));
  const matchup = prop.awayTeam && prop.homeTeam
    ? matchupLinks(prop.league, prop.awayTeam, prop.homeTeam)
    : "—";
  const status = prop.scheduleStatus ? ` · ${slateOddsText(statusLabel(prop.scheduleStatus))}` : "";

  return `
    <tr>
      <td class="rank-col">${rankNumber}</td>
      <td>${playerTitle}</td>
      <td>${slateOddsText(formatPropTypeLabel(prop.propType))}</td>
      <td>${matchup}${status}</td>
      <td>${slateOddsText(prop.bestSide || prop.betType || "—")}</td>
      <td>${slateOddsText(formatLineValue(prop.lineValue))}</td>
      <td>${slateOddsText(oddsToShow)}</td>
      <td>${formatSportacularScore(prop.sportacularScore)}</td>
      <td>${formatSportacularScore(prop.sportacularEdge)}</td>
      <td>${formatSportacularScore(prop.modelConfidence)}</td>
      <td>${Number.isFinite(Number(prop.trendScore)) ? formatTrendScore(prop.trendScore) : "—"}</td>
      <td class="${getEVClass(prop.ev)}">${formatEV(prop.ev)}</td>
      <td>${slateOddsText(displayBook(prop.vendor))}</td>
      <td>${slateOddsText(confidenceText)}</td>
      <td>${slateOddsText(prop.riskTier || "—")}</td>
      <td>${slateOddsText(prop.lineHitRate || "—")}</td>
      <td>${slateOddsText(probabilityText)}</td>
      <td>${parlayLink}</td>
    </tr>
  `;
}

function propsBoardTable(props) {
  if (!props.length) return "";
  return `
    <div class="odds-table-wrap pin-last-col">
      <table class="odds-table">
        <thead>
          <tr>
            <th class="rank-col">#</th>
            <th>Player</th>
            <th>Prop</th>
            <th>Matchup</th>
            <th>Side</th>
            <th>Line</th>
            <th>Odds</th>
            <th>Score</th>
            <th>Edge</th>
            <th>Model Confidence</th>
            <th>Trend Score</th>
            <th>EV</th>
            <th>Book</th>
            <th>Confidence</th>
            <th>Risk</th>
            <th>Hit Rate</th>
            <th>Model Probability</th>
            <th>Add</th>
          </tr>
        </thead>
        <tbody>${props.map((prop, index) => createPropCard(prop, index + 1)).join("")}</tbody>
      </table>
    </div>
  `;
}

function setOddsFiltersDisabled(config, isDisabled) {
  [
    config.gameFilterId,
    config.sportsbookFilterId
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.disabled = isDisabled;
  });
}

function renderOddsLockedState(config, container, currentTier) {
  renderLeaderboard(config.leaderboardId, [], "Rookie");

  renderFilterSummary(config.summaryId, [
    { label: "Tier", value: currentTier || "Rookie" }
  ]);

  setOddsFiltersDisabled(config, true);

  container.innerHTML = `
    <div class="props-locked-box">
      <h3>Game Odds Locked</h3>
      <p>Your current plan is <strong>${currentTier || "Rookie"}</strong>.</p>
      <p>Upgrade to <strong>Veteran</strong> or higher to unlock ${config.emptyLabel} game odds.</p>
      <div style="margin-top: 16px;">
        <a
          href="pricing.html"
          class="btn btn-primary"
          data-upgrade-analytics="true"
          data-upgrade-feature="game_odds"
          data-upgrade-league="${config.emptyLabel}"
          data-upgrade-required-tier="Veteran"
        >View Plans</a>
      </div>
    </div>
  `;
}

const SCHEDULE_CSV = {
  nba: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=1724367340&single=true&output=csv",
  nhl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=2048323486&single=true&output=csv",
  mlb: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=314629327&single=true&output=csv",
  nfl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=1131205016&single=true&output=csv"
};

function leagueFromOddsUrl(csvUrl) {
  if (csvUrl === NBA_CSV_URL) return "nba";
  if (csvUrl === NHL_CSV_URL) return "nhl";
  if (csvUrl === MLB_CSV_URL) return "mlb";
  if (csvUrl === NFL_CSV_URL) return "nfl";
  return "";
}

function isClosedGameStatus(status) {
  const value = String(status || "").trim().toLowerCase();
  return ["final", "complete", "completed", "postponed", "cancelled", "canceled"].includes(value);
}

function isInGameClock(status) {
  return /\b(?:qtr|quarter|half|halftime|ot|overtime|[1-4](?:st|nd|rd|th))\b/i.test(String(status || ""));
}

function isKickoffStatus(status) {
  const value = String(status || "").trim();
  if (!value || isInGameClock(value)) return false;
  if (/^\d{4}-\d{2}-\d{2}T/i.test(value)) return true;
  if (/^\d{1,2}\/\d{1,2}/.test(value)) return true;
  if (/^(mon|tue|wed|thu|fri|sat|sun)\b/i.test(value) && /\d{1,2}:\d{2}/.test(value)) return true;
  if (/^\d{1,2}:\d{2}/.test(value)) return true;
  return false;
}

function gameHasStarted(status) {
  const value = String(status || "").trim().toLowerCase();
  if (!value || value === "scheduled" || value === "pregame" || value === "delayed" || value === "not started") return false;
  if (isKickoffStatus(value)) return false;
  return true;
}

function statusLabel(status) {
  return homeStatus(status);
}

function splitBalanced(items, limit) {
  const live = items.filter((item) => gameHasStarted(item.scheduleStatus));
  const upcoming = items.filter((item) => !gameHasStarted(item.scheduleStatus));
  if (!Number.isFinite(limit) || limit >= items.length) return { live, upcoming };
  if (!live.length) return { live, upcoming: upcoming.slice(0, limit) };
  if (!upcoming.length) return { live: live.slice(0, limit), upcoming };

  let liveSlots = Math.min(live.length, Math.ceil(limit / 2));
  let upcomingSlots = Math.min(upcoming.length, limit - liveSlots);
  if (liveSlots + upcomingSlots < limit) {
    liveSlots = Math.min(live.length, limit - upcomingSlots);
  }
  return {
    live: live.slice(0, liveSlots),
    upcoming: upcoming.slice(0, upcomingSlots)
  };
}

function ensureLinesFilter(pageKey, beforeFilterId, onChange) {
  const selectId = `${pageKey}-lines-filter`;
  let select = document.getElementById(selectId);
  if (!select) {
    const anchor = document.getElementById(beforeFilterId);
    const box = anchor && anchor.closest(".control-box");
    if (!box || !box.parentElement) return "both";
    const wrap = document.createElement("div");
    wrap.className = "control-box";
    wrap.innerHTML = `
      <span class="control-label">Lines</span>
      <select id="${selectId}" class="sportsbook-select">
        <option value="both">Live and pregame</option>
        <option value="live">Live lines</option>
        <option value="pregame">Pregame lines</option>
      </select>
    `;
    box.parentElement.insertBefore(wrap, box);
    select = wrap.querySelector("select");
  }
  select.onchange = onChange;
  return select.value || "both";
}

function matchesLinesFilter(status, linesFilter) {
  if (linesFilter === "live") return gameHasStarted(status);
  if (linesFilter === "pregame") return !gameHasStarted(status);
  return true;
}

function marketGroupHTML(title, cards) {
  if (!cards) return "";
  return `<h3 class="market-group-title">${title}</h3>${cards}`;
}

const GAME_STATUS_CACHE = {};
const GAME_SLATE_CACHE = {};

function scheduleTeamKey(awayTeam, homeTeam) {
  const away = String(awayTeam || "").trim().toLowerCase();
  const home = String(homeTeam || "").trim().toLowerCase();
  return away && home ? `${away}|${home}` : "";
}

function lookupScheduleStatus(statuses, game) {
  const id = String(game.gameId || "").trim();
  if (id && statuses[id]) return statuses[id];
  const teams = scheduleTeamKey(game.awayTeam, game.homeTeam);
  return teams && statuses[`teams:${teams}`] ? statuses[`teams:${teams}`] : "";
}

function isOnScheduleSlate(league, game) {
  const slate = GAME_SLATE_CACHE[league];
  if (!slate) return false;
  const id = String(game.gameId || "").trim();
  const teams = scheduleTeamKey(game.awayTeam, game.homeTeam);
  return (id && slate.has(id)) || (teams && slate.has(`teams:${teams}`));
}

const TONIGHT_STATUS = {};
let ACTIVE_TONIGHT = {};

async function loadTonightStatuses(league) {
  if (TONIGHT_STATUS[league]) {
    ACTIVE_TONIGHT = TONIGHT_STATUS[league];
    return ACTIVE_TONIGHT;
  }

  const map = {};
  const url = SCHEDULE_CSV[league];
  if (url) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        const rows = parseCSV(await response.text());
        const today = getTodayDateString();
        rows.forEach((row) => {
          if (normalizeDate(row["Game Date"]) !== today) return;
          const status = String(row.Status || "").trim();
          if (!status) return;
          [row["Away Team"], row["Home Team"]].forEach((team) => {
            const name = String(team || "").trim().toLowerCase();
            if (name) map[name] = status;
          });
        });
      }
    } catch (error) {
      console.error("Trend schedule lookup failed:", error);
    }
  }

  TONIGHT_STATUS[league] = map;
  ACTIVE_TONIGHT = map;
  return map;
}

function tonightStatus(team) {
  const status = ACTIVE_TONIGHT[String(team || "").trim().toLowerCase()] || "";
  return status ? ` • ${status}` : "";
}

async function teamTonight(league, teamName) {
  const url = SCHEDULE_CSV[league];
  if (!url || !teamName) return null;
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const rows = parseCSV(await response.text());
    const name = teamName.trim().toLowerCase();
    const games = rows.filter((row) => {
      const away = String(row["Away Team"] || "").trim().toLowerCase();
      const home = String(row["Home Team"] || "").trim().toLowerCase();
      return away === name || home === name;
    });
    const open = games.filter((row) => !isClosedGameStatus(row.Status));
    open.sort((a, b) => String(a.Kickoff || a["Start Time"] || a["Game Date"] || "").localeCompare(String(b.Kickoff || b["Start Time"] || b["Game Date"] || "")));
    return open[0] || null;
  } catch (error) {
    console.error("Team schedule lookup failed:", error);
    return null;
  }
}

async function gameStatusMap(league) {
  if (GAME_STATUS_CACHE[league]) return GAME_STATUS_CACHE[league];
  const url = SCHEDULE_CSV[league];
  if (!url) return {};
  try {
    const response = await fetch(url);
    if (!response.ok) return {};
    const rows = parseCSV(await response.text());
    const statuses = {};
    const slate = new Set();
    rows.forEach((row) => {
      const id = String(row["Game Id"] || "").trim();
      const status = String(row.Status || "").trim();
      const teams = scheduleTeamKey(row["Away Team"], row["Home Team"]);
      if (id) {
        slate.add(id);
        if (status) statuses[id] = status;
      }
      if (teams) {
        slate.add(`teams:${teams}`);
        if (status) statuses[`teams:${teams}`] = status;
      }
    });
    GAME_STATUS_CACHE[league] = statuses;
    GAME_SLATE_CACHE[league] = slate;
    return statuses;
  } catch (error) {
    console.error("Game status lookup failed:", error);
    return {};
  }
}

async function finalGameIds(league) {
  const statuses = await gameStatusMap(league);
  return new Set(
    Object.entries(statuses)
      .filter(([, status]) => isClosedGameStatus(status))
      .map(([id]) => id)
  );
}

async function fetchLeagueGames(csvUrl) {
  if (DATA_CACHE.games[csvUrl]) return DATA_CACHE.games[csvUrl];

  const response = await fetch(csvUrl);
  if (!response.ok) throw new Error(`Failed to fetch CSV: ${response.status}`);

  const text = await response.text();
  const rows = parseCSV(text);
  console.log("=== RAW CSV TEST ===");
  rows
    .slice(0, 3)
    .forEach((row) => {
      console.log(row["Game Date"]);
    });

  console.log("=== NORMALIZED ===");
  rows
    .slice(0, 3)
    .forEach((row) => {
      console.log(
        normalizeDate(row["Game Date"])
      );
    });
  const games = transformRowsToGames(rows);
  const today = getTodayDateString();
  console.log("CSV rows:", rows.length);
  console.log("Games built:", games.length);
  console.log("Today's date:", today);
  console.log("First game object:");
  console.log(games[0]);

  console.log("First 10 game dates:");
  games.slice(0,10).forEach(g => console.log(g.gameDate));
  const league = leagueFromOddsUrl(csvUrl);
  const statuses = league ? await gameStatusMap(league) : {};
  const todaysGames = league === "nfl"
    ? games.filter((game) => isOnScheduleSlate(league, game))
    : games.filter((game) => game.gameDate === today);
  todaysGames.forEach((game) => {
    game.scheduleStatus = lookupScheduleStatus(statuses, game);
  });
  todaysGames.sort((a, b) => (bestScoredRank(b)?.sportacularScore ?? -1) - (bestScoredRank(a)?.sportacularScore ?? -1));
  const finals = new Set(
    Object.entries(statuses)
      .filter(([, status]) => isClosedGameStatus(status))
      .map(([id]) => id)
  );
  const openGames = todaysGames.filter((game) => !game.gameId || !finals.has(String(game.gameId)));
  console.log("Today's games:", openGames.length);
  console.log(openGames);

  DATA_CACHE.games[csvUrl] = openGames;
  return openGames;
}

async function fetchLeagueProps(csvUrl, league) {
  if (DATA_CACHE.props[csvUrl]) return DATA_CACHE.props[csvUrl];

  const headers = {};

  if (csvUrl.includes("/.netlify/functions/")) {
  /*
   * Refresh the stored Supabase session before making a protected
   * Player Props request. This prevents an expired or stale token
   * from producing a false "Please Login" state.
   */
  let session = null;

  const {
    data: refreshedData,
    error: refreshError
  } = await supabaseClient.auth.refreshSession();

  if (!refreshError && refreshedData?.session) {
    session = refreshedData.session;
  } else {
    /*
     * Fall back to the currently stored session if Supabase determines
     * that a refresh is not necessary or cannot be completed.
     */
    const {
      data: sessionData,
      error: sessionError
    } = await supabaseClient.auth.getSession();

    if (sessionError) {
      const authError = new Error(
        "Unable to verify your login session."
      );

      authError.status = 401;
      throw authError;
    }

    session = sessionData?.session || null;
  }

  const accessToken =
    session?.access_token || "";

  if (!accessToken) {
    const tokenError = new Error(
      "No valid access token is available. Please log in again."
    );

    tokenError.status = 401;
    throw tokenError;
  }

  CURRENT_USER =
    session.user || CURRENT_USER;

  headers.Authorization =
    `Bearer ${accessToken}`;
}

  let response =
  await fetch(csvUrl, { headers });

/*
 * If the server rejects an existing token, refresh it once and retry.
 * This is especially useful after Supabase resumes from a paused state.
 */
if (
  response.status === 401 &&
  csvUrl.includes("/.netlify/functions/")
) {
  const {
    data: retryData,
    error: retryError
  } = await supabaseClient.auth.refreshSession();

  const retryToken =
    retryData?.session?.access_token || "";

  if (!retryError && retryToken) {
    headers.Authorization =
      `Bearer ${retryToken}`;

    response =
      await fetch(csvUrl, { headers });
  }
}

  if (!response.ok) {
    let payload = null;

    try {
      payload = await response.json();
    } catch (jsonError) {
      payload = null;
    }

    const fetchError = new Error(
      payload?.message ||
      payload?.error ||
      `Failed to fetch props CSV: ${response.status}`
    );

    fetchError.status = response.status;
    fetchError.payload = payload;

    throw fetchError;
  }

  const text = await response.text();
  const rows = parseCSV(text);

  console.log(
    "CSV Headers:",
    rows[0] ? Object.keys(rows[0]) : []
  );
  console.log(
    "First CSV Row:",
    rows[0] || null
  );

  const props =
    league === "nfl"
      ? buildNFLPropsFromRows(rows)
      : buildPropsFromRows(rows, league);

  const today = getTodayDateString();

  console.log("fetchLeagueProps csvUrl:", csvUrl);
  console.log("Today string:", today);
  console.log("Parsed rows count:", rows.length);
  console.log("Built props count:", props.length);
  console.log("First 5 props before date filter:", props.slice(0, 5));

  const statuses = await gameStatusMap(league);
  const finals = new Set(
    Object.entries(statuses)
      .filter(([, status]) => isClosedGameStatus(status))
      .map(([id]) => id)
  );
  const todaysProps = props
    .filter((prop) => (league === "nfl" ? isOnScheduleSlate(league, prop) : prop.gameDate === today))
    .filter((prop) => !prop.gameId || !finals.has(String(prop.gameId)))
    .map((prop) => ({ ...prop, scheduleStatus: lookupScheduleStatus(statuses, prop) }))
    .sort((a, b) => (b.sportacularScore ?? -1) - (a.sportacularScore ?? -1));

  console.log("Today props count:", todaysProps.length);
  console.log("First 5 today props:", todaysProps.slice(0, 5));

  DATA_CACHE.props[csvUrl] = todaysProps;
  return todaysProps;
}

function populateSelectOptions(selectId, values, fallbackLabel, currentValue, formatter = (v) => v) {
  const select = document.getElementById(selectId);
  if (!select) return;

  select.innerHTML = `<option value="All">${fallbackLabel}</option>`;

  values.forEach((value) => {
    select.innerHTML += `<option value="${value}">${formatter(value)}</option>`;
  });

  if (values.includes(currentValue)) {
    select.value = currentValue;
  } else {
    select.value = "All";
  }
}

function populateSportsbookFilter(selectId, items, onChange) {
  const select = document.getElementById(selectId);
  if (!select) return;

  const currentValue = select.value || "All";
  const vendors = [...new Set(items.map((item) => item.vendor).filter(Boolean))]
    .sort((a, b) => displayBook(a).localeCompare(displayBook(b)));

  populateSelectOptions(selectId, vendors, "All Sportsbooks", currentValue, displayBook);
  select.onchange = () => onChange();
}

function populateGameFilter(selectId, items, getLabelFn, onChange) {
  const select = document.getElementById(selectId);
  if (!select) return;

  const currentValue = select.value || "All";
  const labels = [...new Set(items.map(getLabelFn).filter(Boolean))].sort();

  populateSelectOptions(selectId, labels, "All Games", currentValue);
  select.onchange = () => onChange();
}

function populatePropTypeFilter(selectId, items, onChange) {
  const select = document.getElementById(selectId);
  if (!select) return;

  const currentValue = select.value || "All";
  const rawPropTypes = [...new Set(items.map((item) => item.propType).filter(Boolean))].sort();

  populateSelectOptions(selectId, rawPropTypes, "All Prop Types", currentValue, formatPropTypeLabel);
  select.onchange = () => onChange();
}

function ensurePlayerCombo(select) {
  if (!select) return null;
  const stray = document.getElementById(`${select.id}-search`);
  if (stray && !stray.closest(".player-combo")) stray.remove();
  if (select.dataset.comboReady === "1") {
    return select.parentElement.querySelector(".player-combo-input");
  }
  select.dataset.comboReady = "1";
  const wrap = document.createElement("div");
  wrap.className = "player-combo";
  select.parentNode.insertBefore(wrap, select);
  wrap.appendChild(select);
  select.classList.add("player-combo-native");
  select.tabIndex = -1;

  const input = document.createElement("input");
  input.id = `${select.id}-search`;
  input.type = "text";
  input.className = "sportsbook-select player-combo-input";
  input.placeholder = "All Players";
  input.autocomplete = "off";
  input.setAttribute("role", "combobox");
  input.setAttribute("aria-autocomplete", "list");
  input.setAttribute("aria-expanded", "false");
  input.setAttribute("aria-label", "Player");

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "player-combo-toggle";
  toggle.setAttribute("aria-label", "Show players");
  toggle.textContent = "▾";

  const list = document.createElement("ul");
  list.className = "player-combo-list";
  list.hidden = true;
  list.id = `${select.id}-list`;
  input.setAttribute("aria-controls", list.id);

  wrap.insertBefore(input, select);
  wrap.insertBefore(toggle, select);
  wrap.insertBefore(list, select);

  const setOpen = (open) => {
    list.hidden = !open;
    input.setAttribute("aria-expanded", open ? "true" : "false");
  };
  toggle.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    setOpen(list.hidden);
    if (!list.hidden) input.focus();
  });
  input.addEventListener("focus", () => setOpen(true));
  document.addEventListener("click", (event) => {
    if (!wrap.contains(event.target)) setOpen(false);
  });
  return input;
}

function fillPlayerCombo(select, names, onChange, exactNames) {
  const input = ensurePlayerCombo(select);
  if (!select || !input) return;
  const query = input.value.trim().toLowerCase();
  const currentValue = [...select.options].some((option) => option.value === select.value)
    ? select.value
    : "All";
  const list = select.parentElement.querySelector(".player-combo-list");
  const sorted = [...names].sort((a, b) => a.localeCompare(b));
  const visible = query ? sorted.filter((name) => name.toLowerCase().includes(query)) : sorted;

  populateSelectOptions(select.id, sorted, "All Players", currentValue);
  if (exactNames && input.value && sorted.includes(input.value)) select.value = input.value;

  if (list) {
    list.replaceChildren();
    const addOption = (value, label) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.value = value;
      button.textContent = label;
      item.appendChild(button);
      list.appendChild(item);
    };
    addOption("All", "All Players");
    visible.forEach((name) => addOption(name, name));
    list.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        const value = button.dataset.value || "All";
        input.value = value === "All" ? "" : value;
        select.value = value === "All" || [...select.options].some((option) => option.value === value) ? value : "All";
        list.hidden = true;
        input.setAttribute("aria-expanded", "false");
        onChange();
      });
    });
    if (document.activeElement === input) list.hidden = false;
  }

  if (!select.dataset.comboBound) {
    select.dataset.comboBound = "1";
    input.addEventListener("input", () => {
      select.value = "All";
      onChange();
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        list.hidden = true;
        input.setAttribute("aria-expanded", "false");
      }
    });
  }
}

function populatePlayerFilter(selectId, items, onChange) {
  const select = document.getElementById(selectId);
  if (!select) return;
  const players = [...new Set(items.map(getPropFullName).filter(Boolean))];
  fillPlayerCombo(select, players, onChange, true);
}

function getPropDisplayOdds(prop) {
  const betTypeLower = (prop.betType || "").toLowerCase();

  if (betTypeLower.includes("over")) return toNumber(prop.overOdds);
  if (betTypeLower.includes("under")) return toNumber(prop.underOdds);
  return toNumber(prop.genericOdds);
}

function getPropProbabilityValue(prop) {
  if (
    prop.league === "nfl" &&
    Number.isFinite(prop.bestModelProbability) &&
    prop.bestModelProbability > 0
  ) {
    return prop.bestModelProbability;
  }

  if (
    Number.isFinite(prop.impliedProbability) &&
    prop.impliedProbability > 0
  ) {
    return prop.impliedProbability;
  }

  return -Infinity;
}

function sortProps(props, sortValue) {
  const sorted = [...props];

  switch (sortValue) {
    case "ev-asc":
      return sorted.sort((a, b) => a.ev - b.ev);

    case "prob-desc":
      return sorted.sort(
        (a, b) => getPropProbabilityValue(b) - getPropProbabilityValue(a)
      );

    case "odds-desc":
      return sorted.sort((a, b) => getPropDisplayOdds(b) - getPropDisplayOdds(a));

    case "odds-asc":
      return sorted.sort((a, b) => getPropDisplayOdds(a) - getPropDisplayOdds(b));

    case "score-desc":
      return sorted.sort((a, b) => (b.sportacularScore ?? -1) - (a.sportacularScore ?? -1));

    case "ev-desc":
    default:
      return sorted.sort((a, b) => b.ev - a.ev);
  }
}

function resetSelectToAll(selectId) {
  const select = document.getElementById(selectId);
  if (select) select.value = "All";
  const input = document.getElementById(`${selectId}-search`);
  if (input) input.value = "";
}

function resetSelectToValue(selectId, value) {
  const select = document.getElementById(selectId);
  if (select) select.value = value;
}

function bindButton(buttonId, handler) {
  const button = document.getElementById(buttonId);
  if (button) button.onclick = handler;
}

function bindSelectChange(selectId, handler) {
  const select = document.getElementById(selectId);
  if (select) select.onchange = handler;
}

function updateHomeLastUpdated() {
  const element = document.getElementById("home-last-updated");
  if (!element) return;

  element.textContent = `Last Updated: ${getLastUpdatedTime()}`;
}

async function renderOddsPage(pageKey) {
  const config = ODDS_PAGE_CONFIG[pageKey];
  const container = document.getElementById(config.containerId);
  if (!container) return;

  initializeOddsTierDisplay(pageKey);

  container.innerHTML = `
    <div class="empty-state">
      <h3>Loading ${config.emptyLabel} Odds...</h3>
      <p>Please wait while live game odds are pulled in.</p>
    </div>
  `;

  try {
    const games = await fetchLeagueGames(config.csvUrl);
    updateLastUpdated(config.lastUpdatedId);

    const renderPage = () => {
      const currentTier = CURRENT_USER_TIER || "Rookie";
      const currentRules = TIER_RULES[currentTier] || TIER_RULES.Rookie;

      console.log("renderOddsPage currentTier:", currentTier);
      console.log("renderOddsPage currentRules:", currentRules);

      if (!currentRules.showGameOdds) {
        renderOddsLockedState(config, container, currentTier);
        return;
      }

      populateGameFilter(
        config.gameFilterId,
        games.filter((game) => game.awayTeam && game.homeTeam),
        (game) => `${game.awayTeam} at ${game.homeTeam}`,
        renderPage
      );

      populateSportsbookFilter(config.sportsbookFilterId, games, renderPage);

      const linesFilter = ensureLinesFilter(pageKey, config.gameFilterId, renderPage);
      const selectedGame =
        document.getElementById(config.gameFilterId)?.value || "All";
      const selectedSportsbook =
        document.getElementById(config.sportsbookFilterId)?.value || "All";

      let filteredGames = games.filter((game) => matchesLinesFilter(game.scheduleStatus, linesFilter));

      if (selectedGame !== "All") {
        filteredGames = filteredGames.filter(
          (game) => `${game.awayTeam} at ${game.homeTeam}` === selectedGame
        );
      }

      if (selectedSportsbook !== "All") {
        filteredGames = filteredGames.filter(
          (game) => game.vendor === selectedSportsbook
        );
      }

      const requestedTeam = new URLSearchParams(window.location.search).get("team");
      if (requestedTeam) {
        const teamName = requestedTeam.trim().toLowerCase();
        filteredGames = filteredGames.filter((game) =>
          game.awayTeam.toLowerCase() === teamName || game.homeTeam.toLowerCase() === teamName
        );
      }

      renderFilterSummary(config.summaryId, [
        { label: "Lines", value: linesFilter === "live" ? "Live lines" : linesFilter === "pregame" ? "Pregame lines" : "All" },
        { label: "Game", value: selectedGame },
        { label: "Team", value: requestedTeam || "All" },
        { label: "Sportsbook", value: selectedSportsbook },
        { label: "Tier", value: currentTier }
      ]);

      const shownPlays = renderLeaderboard(config.leaderboardId, filteredGames, currentTier, config.emptyLabel.toLowerCase());

      setOddsFiltersDisabled(config, false);

      if (games.length === 0) {
        container.innerHTML = `<p class="player-directory-message">No ${config.emptyLabel} games ${pageKey === "nfl" ? "on the open slate" : "available today"}. Check back later for upcoming game odds.</p>`;
        return;
      }

      if (filteredGames.length === 0) {
        container.innerHTML = `<p class="player-directory-message">No ${config.emptyLabel} odds found for this filter. Try changing the game or sportsbook filters.</p>`;
        return;
      }

      const groups = splitBalanced(filteredGames, filteredGames.length);
      container.innerHTML = [
        marketGroupHTML("Live", oddsBoardTable(groups.live, currentTier, config.emptyLabel.toLowerCase(), shownPlays)),
        marketGroupHTML("Upcoming", oddsBoardTable(groups.upcoming, currentTier, config.emptyLabel.toLowerCase(), shownPlays))
      ].join("");
    };

    bindButton(config.resetButtonId, () => {
      resetSelectToAll(config.gameFilterId);
      resetSelectToAll(config.sportsbookFilterId);
      resetSelectToValue(`${pageKey}-lines-filter`, "both");
      renderPage();
    });

    renderPage();
  } catch (error) {
    console.error(`${config.emptyLabel} odds render error:`, error);

    renderLeaderboard(config.leaderboardId, [], "Rookie");
    renderFilterSummary(config.summaryId, []);

    container.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load ${config.emptyLabel} Odds Right Now.</h3>
        <p>Please try again in a moment or check your data source.</p>
      </div>
    `;
  }
}

async function renderPropsPage(pageKey) {
  const config = PROPS_PAGE_CONFIG[pageKey];
  const container = document.getElementById(config.containerId);
  if (!container) return;

  /*
   * Logged-out visitors are treated as Rookie, same as the trend pages.
   * The public card names All-Star. It does not ask them to log in first.
   */
  const initialTier =
    CURRENT_USER_TIER || "Rookie";

  const initialRules =
    TIER_RULES[initialTier] ||
    TIER_RULES.Rookie;

  if (!initialRules.showPlayerProps) {
    renderPropsLockedState(
      config,
      container,
      initialTier
    );
    return;
  }

  container.innerHTML = `
  <div class="empty-state">
    <h3>Loading ${config.emptyLabel} Props...</h3>
    <p>Please wait while live player props are pulled in.</p>
  </div>
`;

  try {
    const props =
      await fetchLeagueProps(
        config.csvUrl,
        pageKey
      );
    updateLastUpdated(config.lastUpdatedId);

    const renderPage = () => {
  const currentTier = CURRENT_USER_TIER || "Rookie";
  const currentRules = TIER_RULES[currentTier] || TIER_RULES.Rookie;

  console.log("renderPropsPage currentTier:", currentTier);
  console.log("renderPropsPage currentRules:", currentRules);

  if (!currentRules.showPlayerProps) {
  renderPropsLockedState(config, container, currentTier);
  return;
}

      populateGameFilter(config.gameFilterId, props.filter((prop) => prop.gameLabel), (prop) => prop.gameLabel, renderPage);
      populatePropTypeFilter(config.propTypeFilterId, props, renderPage);
      populateSportsbookFilter(config.sportsbookFilterId, props, renderPage);

      const linesFilter = ensureLinesFilter(pageKey, config.gameFilterId, renderPage);
      const selectedGame = document.getElementById(config.gameFilterId)?.value || "All";
      const selectedPropType = document.getElementById(config.propTypeFilterId)?.value || "All";
      const selectedSportsbook = document.getElementById(config.sportsbookFilterId)?.value || "All";
      const sortValue = document.getElementById(config.sortFilterId)?.value || "score-desc";

      let filteredProps = props.filter((prop) => matchesLinesFilter(prop.scheduleStatus, linesFilter));

      if (selectedGame !== "All") {
        filteredProps = filteredProps.filter((prop) => prop.gameLabel === selectedGame);
      }

      if (selectedPropType !== "All") {
        filteredProps = filteredProps.filter((prop) => prop.propType === selectedPropType);
      }

      if (selectedSportsbook !== "All") {
        filteredProps = filteredProps.filter((prop) => prop.vendor === selectedSportsbook);
      }

      const requestedTeam = new URLSearchParams(window.location.search).get("team");
      if (requestedTeam) {
        const teamName = requestedTeam.trim().toLowerCase();
        filteredProps = filteredProps.filter((prop) =>
          String(prop.awayTeam || "").toLowerCase() === teamName ||
          String(prop.homeTeam || "").toLowerCase() === teamName
        );
      }

      populatePlayerFilter(config.playerFilterId, filteredProps, renderPage);

      const requestedPlayer = new URLSearchParams(window.location.search).get("player");
      const playerSelect = document.getElementById(config.playerFilterId);
      const playerSearch = document.getElementById(`${config.playerFilterId}-search`);
      if (requestedPlayer && playerSelect && (!playerSelect.value || playerSelect.value === "All") && !(playerSearch && playerSearch.value)) {
        playerSelect.value = requestedPlayer;
        if (playerSearch) playerSearch.value = requestedPlayer;
      }

      const selectedPlayer = document.getElementById(config.playerFilterId)?.value || "All";
      const typedPlayer = (document.getElementById(`${config.playerFilterId}-search`)?.value || "").trim().toLowerCase();

      if (selectedPlayer !== "All") {
        filteredProps = filteredProps.filter((prop) => getPropFullName(prop) === selectedPlayer);
      } else if (typedPlayer) {
        filteredProps = filteredProps.filter((prop) => getPropFullName(prop).toLowerCase().includes(typedPlayer));
      }

      filteredProps = sortProps(filteredProps, sortValue);

      renderFilterSummary(config.summaryId, [
        { label: "Lines", value: linesFilter === "live" ? "Live lines" : linesFilter === "pregame" ? "Pregame lines" : "All" },
        { label: "Game", value: selectedGame },
        { label: "Prop Type", value: selectedPropType !== "All" ? formatPropTypeLabel(selectedPropType) : "All" },
        { label: "Player", value: selectedPlayer },
        { label: "Sportsbook", value: selectedSportsbook },
        { label: "Sort", value: sortValue !== "score-desc" ? formatSortLabel(sortValue) : "All" },
        { label: "Tier", value: currentTier !== "Rookie" ? currentTier : "All" }
      ]);

      const shownPlays = renderPropsLeaderboard(
        config.leaderboardId,
        filteredProps,
        Math.min(currentRules.showLeaderboardCount || 5, 10)
      ) || new Set();

      const boardProps = filteredProps.filter((prop) => {
        const key = sideKey([prop.gameId, prop.playerId || getPropFullName(prop), prop.propType, prop.lineValue, prop.bestSide, prop.vendor]);
        return !shownPlays.has(key);
      });
      const playBoard = boardProps.filter((prop) => isPlayableSide(prop.bestSide));
      const noPlayBoard = boardProps.filter((prop) => !isPlayableSide(prop.bestSide));
      const propLimit = currentRules.maxPropsToShow;
      const groups = splitBalanced(playBoard, propLimit);
      const boardRows = {
        live: [...groups.live, ...noPlayBoard.filter((prop) => gameHasStarted(prop.scheduleStatus))],
        upcoming: [...groups.upcoming, ...noPlayBoard.filter((prop) => !gameHasStarted(prop.scheduleStatus))]
      };
      const visibleCount = boardRows.live.length + boardRows.upcoming.length;
      const hiddenPropsCount = Math.max(playBoard.length - (groups.live.length + groups.upcoming.length), 0);

setPropsFiltersDisabled(config, !currentRules.showPlayerProps);

if (props.length === 0) {
  container.innerHTML = `<p class="player-directory-message">No ${config.emptyLabel} props ${pageKey === "nfl" ? "on the open slate" : "available today"}. ${pageKey === "nfl" ? "Please check back once open player props are posted." : "Please check back once today’s player props are live."}</p>`;
  return;
}

if (filteredProps.length === 0) {
  container.innerHTML = `<p class="player-directory-message">No ${config.emptyLabel} props found for this filter. Try changing the game, prop type, player, sportsbook, or sort settings.</p>`;
  return;
}

if (visibleCount === 0) {
  container.innerHTML = `<p class="player-directory-message">Every ranked Play for this filter is already in the table above.</p>`;
  return;
}

container.innerHTML = `
  ${marketGroupHTML("Live", propsBoardTable(boardRows.live))}
  ${marketGroupHTML("Upcoming", propsBoardTable(boardRows.upcoming))}
  ${
    hiddenPropsCount > 0
      ? `
        <div class="locked-overlay">
          <h4>Unlock More Props</h4>
          <p>
            You’re viewing ${groups.live.length + groups.upcoming.length} of ${playBoard.length} additional plays for this tier.
            No Play rows stay on this board. Upgrade for deeper access.
          </p>
        </div>
      `
      : ""
  }
`;
    };

    bindSelectChange(config.sortFilterId, renderPage);

    bindButton(config.resetButtonId, () => {
      resetSelectToAll(config.gameFilterId);
      resetSelectToAll(config.propTypeFilterId);
      resetSelectToAll(config.playerFilterId);
      resetSelectToAll(config.sportsbookFilterId);
      resetSelectToValue(config.sortFilterId, "score-desc");
      resetSelectToValue(`${pageKey}-lines-filter`, "both");
      renderPage();
    });

    renderPage();
  } catch (error) {
  console.error(`${config.emptyLabel} props render error:`, error);

  const currentTier = CURRENT_USER_TIER || "Rookie";

  if (error.status === 401) {
    renderPropsLoginRequiredState(config, container);
    return;
  }

  if (error.status === 403) {
    renderPropsUpgradeRequiredState(config, container, currentTier);
    return;
  }

  renderPropsLeaderboard(config.leaderboardId, [], 5);

  const summary = document.getElementById(config.summaryId);
  if (summary) {
    summary.innerHTML = `<div class="filter-summary-empty">Unable to build filter summary right now.</div>`;
  }

  container.innerHTML = `
    <div class="empty-state">
      <h3>Unable to Load ${config.emptyLabel} Props Right Now.</h3>
      <p>Please try again in a moment or check your data source.</p>
    </div>
  `;
}
}

function isPlayableSide(side) {
  const value = String(side || "").trim().toLowerCase();
  return value === "over" || value === "under";
}

function bestScoredRank(game) {
  const rankings = Array.isArray(game?.rankings) ? game.rankings : [];
  const plays = rankings.filter((item) => item.side && item.side !== "No Play" && Number.isFinite(item.sportacularScore));
  if (!plays.length) return null;
  return [...plays].sort((a, b) => (b.sportacularScore ?? -1) - (a.sportacularScore ?? -1))[0];
}

function topGameByScore(games) {
  const open = [...games].filter((game) => bestScoredRank(game));
  return open.sort((a, b) => bestScoredRank(b).sportacularScore - bestScoredRank(a).sportacularScore)[0];
}

function topPropByScore(props) {
  return [...props].sort((a, b) => {
    const scoreDiff = (Number.isFinite(b.sportacularScore) ? b.sportacularScore : -1) - (Number.isFinite(a.sportacularScore) ? a.sportacularScore : -1);
    if (scoreDiff !== 0) return scoreDiff;
    return (Number(b.ev) || 0) - (Number(a.ev) || 0);
  })[0];
}

function displayBook(vendor) {
  const value = String(vendor || "").trim();
  const names = {
    ballybet: "Bally Bet",
    betmgm: "BetMGM",
    betparx: "BetParx",
    betrivers: "BetRivers",
    betway: "Betway",
    caesars: "Caesars",
    draftkings: "DraftKings",
    espnbet: "ESPN BET",
    fanatics: "Fanatics",
    fanduel: "FanDuel",
    kalshi: "Kalshi",
    pointsbet: "PointsBet",
    polymarket: "Polymarket",
    rebet: "Rebet"
  };
  return names[value.toLowerCase().replace(/[\s_-]/g, "")] || value || "—";
}

function homeStatus(status) {
  const value = String(status || "").trim();
  if (!value || isKickoffStatus(value)) return "Scheduled";
  return value;
}

function homePropTitle(league, prop) {
  const name = getPropFullName(prop);
  const label = formatPropTypeLabel(prop.propType);
  if (!prop.playerId) return `${name} — ${label}`;
  return `<a class="player-link" href="player.html?league=${encodeURIComponent(league)}&id=${encodeURIComponent(prop.playerId)}">${name}</a> — ${label}`;
}

function homeGameCard(league, game, bestRank) {
  return {
    title: matchupLinks(league, game.awayTeam, game.homeTeam),
    book: game.vendor,
    date: game.gameDate,
    status: game.scheduleStatus,
    score: bestRank?.sportacularScore,
    ev: bestRank?.ev,
    bet: bestRank?.bet || "—"
  };
}

function homePropCard(league, prop) {
  return {
    title: homePropTitle(league, prop),
    book: prop.vendor,
    date: prop.gameDate,
    status: prop.scheduleStatus,
    score: prop.sportacularScore,
    ev: prop.ev,
    bet: `${prop.betType || ""} ${formatLineValue(prop.lineValue)}`.trim()
  };
}

function homeStatTable(rows, ev) {
  return `
    <div class="home-stat-table">
      ${rows.map(([label, value]) => `
        <div class="home-stat">
          <span>${label}</span>
          <strong class="${label === "EV" ? getEVClass(ev) : ""}">${value}</strong>
        </div>
      `).join("")}
    </div>
  `;
}

function renderHomeSpotlightCard(containerId, data) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!data) {
    container.innerHTML = `<div class="filter-summary-empty">No spotlight available right now.</div>`;
    return;
  }

  container.innerHTML = `
    <div class="home-spotlight-item">
      <div class="home-spotlight-title">${data.title}</div>
      ${homeStatTable([
        ["Book", displayBook(data.book)],
        ["Date", data.date || "Today"],
        ["Status", homeStatus(data.status)],
        ["Score", formatSportacularScore(data.score)],
        ["EV", formatEV(data.ev)],
        ["Bet", data.bet || "—"]
      ], data.ev)}
    </div>
  `;
}

function renderHomeTopBetLockedState(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const league =
    containerId.match(/^home-top-(nba|nhl|mlb|nfl)-bet$/i)?.[1]?.toUpperCase() || "";

  container.innerHTML = `
    <div class="props-locked-box">
      <h3>🔒 Premium Top Bet</h3>
      <p>Unlock with <strong>Hall-of-Famer</strong> or <strong>Legend</strong>.</p>
      <div style="margin-top: 12px;">
        <a
          href="pricing.html"
          class="btn btn-primary"
          data-upgrade-analytics="true"
          data-upgrade-feature="top_bet"
          data-upgrade-league="${league}"
          data-upgrade-required-tier="Hall-of-Famer"
        >Compare Plans</a>
      </div>
    </div>
  `;
}

function setPropsFiltersDisabled(config, isDisabled) {
  [
    config.gameFilterId,
    config.propTypeFilterId,
    config.playerFilterId,
    config.sportsbookFilterId,
    config.sortFilterId
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.disabled = isDisabled;
  });
}

function formatAtMostTwoDecimals(value, fallback = "0") {
  if (value === null || value === undefined) return fallback;
  const raw = String(value).trim();
  if (!raw) return fallback;
  if (raw === "-" || raw === "—" || raw === "N/A") return raw;
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(raw)) return raw;
  const number = Number(raw);
  if (!Number.isFinite(number)) return fallback;
  const rounded = Math.round((number + Number.EPSILON) * 100) / 100;
  if (Object.is(rounded, -0) || Math.abs(rounded) < 1e-9) return "0";
  if (Math.abs(rounded - Math.round(rounded)) < 1e-9) return String(Math.round(rounded));
  return rounded.toFixed(2).replace(/0$/, "");
}

function logStat(value) {
  return formatAtMostTwoDecimals(value, "0");
}

function formatMetric(value, decimals = 2) {
  const num = Number(value);
  if (Number.isNaN(num)) return "N/A";
  return num.toFixed(decimals);
}

function getConfidenceClass(confidence) {
  const value = String(confidence || "").toLowerCase();
  if (value.includes("high") || value.includes("core")) return "ev-bright-green";
  if (value.includes("secondary")) return "ev-yellow";
  return "ev-red";
}

function getRiskClass(riskTier) {
  const value = String(riskTier || "").toLowerCase();
  if (value.includes("low")) return "ev-bright-green";
  if (value.includes("medium")) return "ev-yellow";
  return "ev-red";
}

async function renderHomeSpotlights() {
  const oddsContainer = document.getElementById("home-featured-odds");
  const propsContainer = document.getElementById("home-featured-props");
  if (!oddsContainer || !propsContainer) return;

  const oddsTable = (rows) => `
    <table class="odds-table">
      <thead>
        <tr>
          <th>League</th>
          <th>Game</th>
          <th>Market</th>
          <th>Side</th>
          <th>Line</th>
          <th>Odds</th>
          <th>Score</th>
          <th>EV</th>
          <th>Book</th>
          <th>Add</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
  const propsTable = (rows) => `
    <table class="odds-table">
      <thead>
        <tr>
          <th>League</th>
          <th>Player</th>
          <th>Prop</th>
          <th>Side</th>
          <th>Line</th>
          <th>Odds</th>
          <th>Score</th>
          <th>EV</th>
          <th>Book</th>
          <th>Add</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;

  try {
    await updateSessionStatus();

    const currentTier = CURRENT_USER_TIER || "Rookie";
    const currentRules = TIER_RULES[currentTier] || TIER_RULES.Rookie;
    const [
      nbaGames,
      nhlGames,
      mlbGames,
      nflGames,
      nbaProps,
      nhlProps,
      mlbProps,
      nflProps
    ] = await Promise.all([
      fetchLeagueGames(NBA_CSV_URL).catch(() => []),
      fetchLeagueGames(NHL_CSV_URL).catch(() => []),
      fetchLeagueGames(MLB_CSV_URL).catch(() => []),
      fetchLeagueGames(NFL_CSV_URL).catch(() => []),
      fetchHomepageProps("nba").catch(() => []),
      fetchHomepageProps("nhl").catch(() => []),
      fetchHomepageProps("mlb").catch(() => []),
      fetchHomepageProps("nfl").catch(() => [])
    ]);

    const featured = [
      ["nba", "NBA", topGameByScore(nbaGames), topPropByScore(nbaProps)],
      ["nhl", "NHL", topGameByScore(nhlGames), topPropByScore(nhlProps)],
      ["mlb", "MLB", topGameByScore(mlbGames), topPropByScore(mlbProps)],
      ["nfl", "NFL", topGameByScore(nflGames), topPropByScore(nflProps)]
    ];

    const oddsRow = (league, label, game) => {
      const leagueCell = `<a class="home-league-link" href="${league}-odds.html">${label}</a>`;
      if (!currentRules.showTopBet) {
        return `
          <tr>
            <td>${leagueCell}</td>
            <td colspan="8">Unlock with Hall-of-Famer or Legend.</td>
            <td><a class="home-league-link" href="pricing.html" data-upgrade-analytics="true" data-upgrade-feature="top_bet" data-upgrade-league="${label}" data-upgrade-required-tier="Hall-of-Famer">Compare Plans</a></td>
          </tr>
        `;
      }
      if (!game) {
        return `<tr><td>${leagueCell}</td><td colspan="9">No top game right now.</td></tr>`;
      }
      const rank = [...game.rankings].sort((a, b) => (b.sportacularScore ?? -1) - (a.sportacularScore ?? -1))[0];
      const parts = oddsSideParts(game, rank);
      return `
        <tr>
          <td>${leagueCell}</td>
          <td>${matchupLinks(league, game.awayTeam, game.homeTeam)}</td>
          <td>${slateOddsText(rank?.market || "—")}</td>
          <td>${slateOddsText(parts.sideLabel)}</td>
          <td>${slateOddsText(parts.line)}</td>
          <td>${slateOddsText(parts.odds)}</td>
          <td>${formatSportacularScore(rank?.sportacularScore)}</td>
          <td class="${getEVClass(rank?.ev)}">${formatEV(rank?.ev)}</td>
          <td>${displayBook(game.vendor)}</td>
          <td>${!rank || gameHasStarted(game.scheduleStatus) ? "" : parlayAddLink(parlayOddsHref(game, rank, league))}</td>
        </tr>
      `;
    };

    const propRow = (league, label, prop) => {
      const leagueCell = `<a class="home-league-link" href="${league}-props.html">${label}</a>`;
      if (!prop) {
        return `<tr><td>${leagueCell}</td><td colspan="9">No top prop right now.</td></tr>`;
      }
      const name = getPropFullName(prop);
      const player = prop.playerId
        ? `<a class="player-link" href="player.html?league=${encodeURIComponent(league)}&id=${encodeURIComponent(prop.playerId)}">${name}</a>`
        : name;
      return `
        <tr>
          <td>${leagueCell}</td>
          <td>${player}</td>
          <td>${slateOddsText(formatPropTypeLabel(prop.propType))}</td>
          <td>${slateOddsText(prop.bestSide || prop.betType || "—")}</td>
          <td>${formatLineValue(prop.lineValue)}</td>
          <td>${propOddsToShow(prop)}</td>
          <td>${formatSportacularScore(prop.sportacularScore)}</td>
          <td class="${getEVClass(prop.ev)}">${formatEV(prop.ev)}</td>
          <td>${displayBook(prop.vendor)}</td>
          <td>${gameHasStarted(prop.scheduleStatus) ? "" : parlayAddLink(parlayPropHref(prop, league))}</td>
        </tr>
      `;
    };

    const oddsNotes = [];
    const oddsRows = [];
    const propNotes = [];
    const propRows = [];
    featured.forEach(([league, label, game, prop]) => {
      if (!currentRules.showTopBet || !game) {
        const text = !currentRules.showTopBet
          ? `${label}: Unlock top games with Hall-of-Famer or Legend.`
          : `${label}: No top game right now.`;
        oddsNotes.push(`<p class="home-featured-empty">${text}</p>`);
      } else {
        oddsRows.push(oddsRow(league, label, game));
      }
      if (!prop) propNotes.push(`<p class="home-featured-empty">${label}: No top prop right now.</p>`);
      else propRows.push(propRow(league, label, prop));
    });

    oddsContainer.innerHTML = oddsNotes.join("") + (oddsRows.length ? oddsTable(oddsRows.join("")) : "");
    propsContainer.innerHTML = propNotes.join("") + (propRows.length ? propsTable(propRows.join("")) : "");
    updateHomeLastUpdated();
  } catch (error) {
    console.error("Home spotlight render error:", error);
    oddsContainer.innerHTML = `<p class="player-directory-message">Unable to load top games right now.</p>`;
    propsContainer.innerHTML = `<p class="player-directory-message">Unable to load top props right now.</p>`;
    updateHomeLastUpdated();
  }
}

async function renderHomeTopGames() {
  const container = document.getElementById("home-top-games");
  if (!container) return;

  try {
    const groups = await Promise.all([
      fetchLeagueGames(NBA_CSV_URL).then((games) => games.map((game) => ({ ...game, league: "nba" }))).catch(() => []),
      fetchLeagueGames(NHL_CSV_URL).then((games) => games.map((game) => ({ ...game, league: "nhl" }))).catch(() => []),
      fetchLeagueGames(MLB_CSV_URL).then((games) => games.map((game) => ({ ...game, league: "mlb" }))).catch(() => []),
      fetchLeagueGames(NFL_CSV_URL).then((games) => games.map((game) => ({ ...game, league: "nfl" }))).catch(() => [])
    ]);
    const rankedGames = groups.flat()
      .map((game) => ({ game, rank: bestScoredRank(game), scheduleStatus: game.scheduleStatus }))
      .filter((item) => item.rank)
      .sort((a, b) => (b.rank.sportacularScore ?? -1) - (a.rank.sportacularScore ?? -1));
    const balancedGames = splitBalanced(rankedGames, 5);
    const games = [...balancedGames.live, ...balancedGames.upcoming];

    if (!games.length) {
      container.innerHTML = `<p class="player-directory-message">No games available right now. Please check back once open games are posted.</p>`;
      return;
    }

    container.innerHTML = [balancedGames.live, balancedGames.upcoming].map((items, groupIndex) => {
      if (!items.length) return "";
      const title = groupIndex === 0 ? "Live" : "Upcoming";
      return `
        <div class="leaderboard-group">${title}</div>
        <div class="odds-table-wrap pin-last-col">
          <table class="odds-table">
            <thead>
              <tr>
                <th>#</th>
                <th>League</th>
                <th>Game</th>
                <th>Market</th>
                <th>Side</th>
                <th>Line</th>
                <th>Odds</th>
                <th>Score</th>
                <th>EV</th>
                <th>Book</th>
                <th>Add</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(({ game, rank }, index) => {
                const parts = oddsSideParts(game, rank);
                return `
                <tr>
                  <td>${index + 1}</td>
                  <td>${String(game.league || "").toUpperCase()}</td>
                  <td>${matchupLinks(game.league, game.awayTeam, game.homeTeam)}</td>
                  <td>${slateOddsText(rank.market || "—")}</td>
                  <td>${slateOddsText(parts.sideLabel)}</td>
                  <td>${slateOddsText(parts.line)}</td>
                  <td>${slateOddsText(parts.odds)}</td>
                  <td>${formatSportacularScore(rank.sportacularScore)}</td>
                  <td class="${getEVClass(rank.ev)}">${formatEV(rank.ev)}</td>
                  <td>${displayBook(game.vendor)}</td>
                  <td>${gameHasStarted(game.scheduleStatus) ? "" : parlayAddLink(parlayOddsHref(game, rank, game.league || ""))}</td>
                </tr>
              `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `;
    }).join("");
  } catch (error) {
    console.error("Home top games render error:", error);
    container.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load Top Games Right Now.</h3>
        <p>Please try again later.</p>
      </div>
    `;
  }
}

async function renderHomeTopProps() {
  const container = document.getElementById("home-top-props");
  if (!container) return;

  try {
    /*
     * Resolve the authenticated tier before rendering homepage
     * prop-preview messaging. The homepage invokes this function
     * before the Supabase session/profile may have finished loading.
     */
    await updateSessionStatus();

    const currentTier = CURRENT_USER_TIER || "Rookie";
    const [
  nbaProps,
  nhlProps,
  mlbProps,
  nflProps
] = await Promise.all([
  fetchHomepageProps("nba").catch(() => []),
  fetchHomepageProps("nhl").catch(() => []),
  fetchHomepageProps("mlb").catch(() => []),
  fetchHomepageProps("nfl").catch(() => [])
]);

const allProps = [
  ...nbaProps,
  ...nhlProps,
  ...mlbProps,
  ...nflProps
].sort((a, b) => {
  const scoreDiff = (Number.isFinite(b.sportacularScore) ? b.sportacularScore : -1) - (Number.isFinite(a.sportacularScore) ? a.sportacularScore : -1);
  if (scoreDiff !== 0) return scoreDiff;
  return (Number(b.ev) || 0) - (Number(a.ev) || 0);
});

    const propGroups = splitBalanced(allProps, 5);
    const visibleProps = [...propGroups.live, ...propGroups.upcoming];

    const hasFullPropsAccess =
      currentTier === "All-Star" ||
      currentTier === "Hall-of-Famer" ||
      currentTier === "Legend";

    if (visibleProps.length === 0) {
      container.innerHTML = `<p class="player-directory-message">No free props available right now. Please check back once open props are posted.</p>`;
      updateHomeLastUpdated();
      return;
    }

    const propRow = (prop, index, locked) => {
      const fullName = getPropFullName(prop);
      const playerCell = prop.playerId && prop.league
        ? `<a class="player-link" href="player.html?league=${encodeURIComponent(prop.league)}&id=${encodeURIComponent(prop.playerId)}">${fullName}</a>`
        : fullName;
      return `
        <tr class="${locked ? "blurred" : ""}">
          <td>${index + 1}</td>
          <td>${String(prop.league || "").toUpperCase()}</td>
          <td>${playerCell}</td>
          <td>${slateOddsText(formatPropTypeLabel(prop.propType))}</td>
          <td>${slateOddsText(prop.bestSide || prop.betType || "—")}</td>
          <td>${formatLineValue(prop.lineValue)}</td>
          <td>${propOddsToShow(prop)}</td>
          <td>${formatSportacularScore(prop.sportacularScore)}</td>
          <td class="${getEVClass(prop.ev)}">${formatEV(prop.ev)}</td>
          <td>${displayBook(prop.vendor)}</td>
          <td>${locked || gameHasStarted(prop.scheduleStatus) ? "" : parlayAddLink(parlayPropHref(prop, prop.league || ""))}</td>
        </tr>
      `;
    };
    const propTable = (title, items, offset, startRank) => {
      if (!items.length) return { html: "", next: startRank };
      const html = `
        <div class="leaderboard-group">${title}</div>
        <div class="odds-table-wrap pin-last-col pin-rank-only">
          <table class="odds-table">
            <thead>
              <tr>
                <th>#</th>
                <th>League</th>
                <th>Player</th>
                <th>Prop</th>
                <th>Side</th>
                <th>Line</th>
                <th>Odds</th>
                <th>Score</th>
                <th>EV</th>
                <th>Book</th>
                <th>Add</th>
              </tr>
            </thead>
            <tbody>
              ${items.map((prop, index) => propRow(
                prop,
                startRank + index,
                !hasFullPropsAccess && (offset + index) >= 3
              )).join("")}
            </tbody>
          </table>
        </div>
      `;
      return { html, next: startRank + items.length };
    };

    const liveTable = propTable("Live", propGroups.live, 0, 0);
    const upcomingTable = propTable("Upcoming", propGroups.upcoming, propGroups.live.length, liveTable.next);
    container.innerHTML = liveTable.html + upcomingTable.html +
      (hasFullPropsAccess
        ? ""
        : `
        <div class="upgrade-cta-box">
          <h3>Unlock the Full Prop Board</h3>
          <p>Upgrade to All-Star or higher for the full board, advanced filters, and deeper prop analytics.</p>
          <a
            href="pricing.html"
            class="btn btn-primary"
            data-upgrade-analytics="true"
            data-upgrade-feature="full_prop_board"
            data-upgrade-required-tier="All-Star"
          >Compare Plans</a>
        </div>
      `);

    updateHomeLastUpdated();
  } catch (error) {
    console.error("Home top props render error:", error);
    container.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load Top Props Right Now.</h3>
        <p>Please try again later.</p>
      </div>
    `;
    updateHomeLastUpdated();
  }
}

async function renderTopBetOfTheDay() {
  const container = document.getElementById("top-bet-container");
  if (!container) return;

  try {
    const [nbaGames, nhlGames] = await Promise.all([
      fetchLeagueGames(NBA_CSV_URL).catch(() => []),
      fetchLeagueGames(NHL_CSV_URL).catch(() => [])
    ]);

    const allGames = [...nbaGames, ...nhlGames];

    if (allGames.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>No Top Bet Available Yet.</h3>
          <p>Once today's data is live, the strongest bet will appear here.</p>
        </div>
      `;
      return;
    }

    const allRankings = allGames.flatMap((game) =>
      game.rankings.map((rank) => ({
        ...rank,
        awayTeam: game.awayTeam,
        homeTeam: game.homeTeam,
        vendor: game.vendor,
        gameDate: game.gameDate
      }))
    );

    const topBet = allRankings.sort((a, b) => b.ev - a.ev)[0];

    container.innerHTML = `
      <h3>${topBet.bet}</h3>
      <p class="top-bet-meta">${topBet.awayTeam} at ${topBet.homeTeam} | ${topBet.vendor} | ${topBet.gameDate}</p>
      <div class="top-bet-main">
        <div class="${getEVClass(topBet.ev)}">EV: ${formatEV(topBet.ev)}</div>
        <div>Model Probability: ${topBet.probability}</div>
      </div>
    `;
  } catch (error) {
    console.error("Top bet render error:", error);
    container.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load Top Bet Right Now.</h3>
        <p>Please check your live sheet data connection.</p>
      </div>
    `;
  }
}

const PUBLIC_PROPS_CSV = {
  nba: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=590324617&single=true&output=csv",
  nhl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=1839953184&single=true&output=csv",
  mlb: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=1502960090&single=true&output=csv",
  nfl: NFL_PROPS_SHEET_URL
};

function getPhoenixDateString() {
  return getTodayDateString();
}

async function fetchHomepageProps(league) {
  const cacheKey = `homepage-props-${league}`;
  if (DATA_CACHE.props[cacheKey]) return DATA_CACHE.props[cacheKey];

  const response = await fetch(PUBLIC_PROPS_CSV[league]);
  if (!response.ok) throw new Error(`Failed to fetch ${league} props: ${response.status}`);

  const rows = parseCSV(await response.text());
  const props = league === "nfl" ? buildNFLPropsFromRows(rows) : buildPropsFromRows(rows, league);
  const today = getPhoenixDateString();
  const statuses = await gameStatusMap(league);
  const finals = new Set(
    Object.entries(statuses)
      .filter(([, status]) => isClosedGameStatus(status))
      .map(([id]) => id)
  );
  const todaysProps = props
    .filter((prop) => (league === "nfl" ? isOnScheduleSlate(league, prop) : prop.gameDate === today) && isPlayableSide(prop.bestSide))
    .filter((prop) => !prop.gameId || !finals.has(String(prop.gameId)))
    .map((prop) => ({ ...prop, scheduleStatus: lookupScheduleStatus(statuses, prop) }));
  DATA_CACHE.props[cacheKey] = todaysProps;
  return todaysProps;
}

async function updateSessionStatus() {
  const statusEl = document.getElementById("session-status");
  const tierEl = document.getElementById("tier-status");
  const tierGuidanceEl = document.getElementById("tier-guidance");
  const manageSubscriptionBtn =
    document.getElementById("manage-subscription-btn");
  const logoutBtn = document.getElementById("logout-btn");

  if (!supabaseClient) return;

  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    CURRENT_USER = null;
    CURRENT_USER_PROFILE = null;
    CURRENT_USER_TIER = "Rookie";

    updateTierDisplay("nba-tier-display");
    updateTierDisplay("nhl-tier-display");
    updateTierDisplay("mlb-tier-display");
    updateTierDisplay("nfl-tier-display");

    if (statusEl) statusEl.textContent = "Unable to check session.";
    if (tierEl) tierEl.textContent = "Tier: --";
    if (tierGuidanceEl) tierGuidanceEl.textContent = "";
    if (manageSubscriptionBtn) {
      manageSubscriptionBtn.style.display = "none";
    }
    if (logoutBtn) {
      logoutBtn.style.display = "none";
    }
    return;
  }

  const session = data.session;

  if (session?.user) {
    CURRENT_USER = session.user;

    const profile = await fetchCurrentUserProfile();
    CURRENT_USER_PROFILE = profile;
    CURRENT_USER_TIER = profile?.tier || "Rookie";

    updateTierDisplay("nba-tier-display");
    updateTierDisplay("nhl-tier-display");
    updateTierDisplay("mlb-tier-display");
    updateTierDisplay("nfl-tier-display");

    if (statusEl) {
      statusEl.textContent = `Logged in as ${session.user.email}`;
    }

    if (tierEl) {
      tierEl.textContent = `Tier: ${CURRENT_USER_TIER}`;
    }

    if (tierGuidanceEl) {
      tierGuidanceEl.textContent =
        CURRENT_USER_TIER === "Rookie"
          ? "Your Rookie access includes daily Game Odds. Upgrade when you’re ready for deeper analytics."
          : "";
    }

    const paidTiers = [
      "Veteran",
      "All-Star",
      "Hall-of-Famer",
      "Legend"
    ];

    if (manageSubscriptionBtn) {
      manageSubscriptionBtn.style.display =
        paidTiers.includes(CURRENT_USER_TIER) ? "" : "none";
    }

    if (logoutBtn) {
      logoutBtn.style.display = "";
    }
  } else {
    CURRENT_USER = null;
    CURRENT_USER_PROFILE = null;
    CURRENT_USER_TIER = "Rookie";

    updateTierDisplay("nba-tier-display");
    updateTierDisplay("nhl-tier-display");
    updateTierDisplay("mlb-tier-display");
    updateTierDisplay("nfl-tier-display");

    if (statusEl) statusEl.textContent = "Not currently logged in.";
    if (tierEl) tierEl.textContent = "Tier: --";
    if (tierGuidanceEl) tierGuidanceEl.textContent = "";
    if (manageSubscriptionBtn) {
      manageSubscriptionBtn.style.display = "none";
    }

    if (logoutBtn) {
      logoutBtn.style.display = "none";
    }
  }
}

async function updateNavAuthState() {
  const loginItem = document.getElementById("nav-login-item");
  const accountItem = document.getElementById("nav-account-item");
  const logoutItem = document.getElementById("nav-logout-item");
  const logoutLink = document.getElementById("nav-logout-link");

  if (!supabaseClient) return;

  const { data, error } = await supabaseClient.auth.getSession();

  if (error || !data.session?.user) {
    if (loginItem) loginItem.style.display = "";
    if (accountItem) accountItem.style.display = "none";
    if (logoutItem) logoutItem.style.display = "none";
    return;
  }

  if (loginItem) loginItem.style.display = "none";
  if (accountItem) accountItem.style.display = "";
  if (logoutItem) logoutItem.style.display = "";

  if (logoutLink && !logoutLink.dataset.bound) {
    logoutLink.addEventListener("click", async (event) => {
      event.preventDefault();

      await supabaseClient.auth.signOut();
      window.location.href = "index.html";
    });

    logoutLink.dataset.bound = "true";
  }
}

function initAuthPage() {
  const loginView = document.getElementById("login-view");
  const signupView = document.getElementById("signup-view");
  const resetRequestView = document.getElementById("reset-request-view");
  const resetUpdateView = document.getElementById("reset-update-view");

  const pageTitle = document.getElementById("auth-page-title");
  const pageDescription = document.getElementById("auth-page-description");

  const signupForm = document.getElementById("signup-form");
  const loginForm = document.getElementById("login-form");
  const logoutBtn = document.getElementById("logout-btn");
  const manageSubscriptionBtn =
    document.getElementById("manage-subscription-btn");
  const resetRequestForm = document.getElementById("reset-request-form");
  const resetUpdateForm = document.getElementById("reset-update-form");

  const signupMessage = document.getElementById("signup-message");
  const loginMessage = document.getElementById("login-message");
  const manageSubscriptionMessage =
    document.getElementById("manage-subscription-message");
  const resetRequestMessage = document.getElementById("reset-request-message");
  const resetUpdateMessage = document.getElementById("reset-update-message");

  if (!loginView && !signupView && !resetRequestView && !resetUpdateView) {
    return;
  }

  function showAuthView(viewName) {
    if (loginView) loginView.style.display = "none";
    if (signupView) signupView.style.display = "none";
    if (resetRequestView) resetRequestView.style.display = "none";
    if (resetUpdateView) resetUpdateView.style.display = "none";

    if (viewName === "signup" && signupView) {
      signupView.style.display = "";
      if (pageTitle) pageTitle.textContent = "Create Account";
      if (pageDescription) pageDescription.textContent = "Create your account to unlock tier-based access.";
      return;
    }

    if (viewName === "reset" && resetRequestView) {
      resetRequestView.style.display = "";
      if (pageTitle) pageTitle.textContent = "Reset Password";
      if (pageDescription) pageDescription.textContent = "Enter your email and we’ll send you a password reset link.";
      return;
    }

    if (viewName === "update-password" && resetUpdateView) {
      resetUpdateView.style.display = "";
      if (pageTitle) pageTitle.textContent = "Create New Password";
      if (pageDescription) pageDescription.textContent = "Enter and confirm your new password below.";
      return;
    }

    if (loginView) loginView.style.display = "";
    if (pageTitle) pageTitle.textContent = "Login";
    if (pageDescription) pageDescription.textContent = "Sign in to manage your account and unlock tier-based access.";
  }

  function getAuthViewFromUrl() {
    const url = new URL(window.location.href);
    return url.searchParams.get("view") || "login";
  }

  async function detectPasswordRecoveryState() {
    const hash = window.location.hash || "";
    const search = window.location.search || "";

    const recoveryInHash = hash.includes("type=recovery");
    const recoveryInSearch = search.includes("type=recovery");

    return recoveryInHash || recoveryInSearch;
  }

  (async () => {
    const isRecovery = await detectPasswordRecoveryState();
    if (isRecovery) {
      showAuthView("update-password");
    } else {
      showAuthView(getAuthViewFromUrl());
    }
  })();

  if (signupForm) {
    signupForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const email = document.getElementById("signup-email")?.value.trim();
      const password = document.getElementById("signup-password")?.value;

      signupMessage.textContent = "Creating account...";

      const { error } = await supabaseClient.auth.signUp({
        email,
        password
      });

      if (error) {
        signupMessage.textContent = error.message;
      } else {
        signupMessage.textContent = "Account created successfully. Check your email if confirmation is required, then log in to start with your Rookie access.";

        if (typeof plausible === "function") {
          plausible("Signup Completed", {
            props: {
              method: "email"
            }
          });
        }
      }

      await updateSessionStatus();
      await updateNavAuthState();
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const email = document.getElementById("login-email")?.value.trim();
      const password = document.getElementById("login-password")?.value;

      loginMessage.textContent = "Logging in...";

      const { error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        loginMessage.textContent = error.message;
      } else {
        loginMessage.textContent = "Login successful.";

        if (typeof plausible === "function") {
          plausible("Login Completed", {
            props: {
              method: "email"
            }
          });
        }

        if (loginView) loginView.style.display = "none";
        if (signupView) signupView.style.display = "none";
        if (resetRequestView) resetRequestView.style.display = "none";
        if (resetUpdateView) resetUpdateView.style.display = "none";
      }

      await updateSessionStatus();
      await updateNavAuthState();
    });
  }

  if (resetRequestForm) {
    resetRequestForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const email = document.getElementById("reset-email")?.value.trim();
      resetRequestMessage.textContent = "Sending reset link...";

      const redirectTo = `https://sportacularanalytics.com/auth.html?view=update-password`;

      const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo
      });

      if (error) {
        resetRequestMessage.textContent = error.message;
      } else {
        resetRequestMessage.textContent = "Reset link sent. Please check your email.";
      }
    });
  }

  if (resetUpdateForm) {
    resetUpdateForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const newPassword = document.getElementById("new-password")?.value;
      const confirmPassword = document.getElementById("confirm-password")?.value;

      if (newPassword !== confirmPassword) {
        resetUpdateMessage.textContent = "Passwords do not match.";
        return;
      }

      resetUpdateMessage.textContent = "Updating password...";

      const { error } = await supabaseClient.auth.updateUser({
        password: newPassword
      });

      if (error) {
        resetUpdateMessage.textContent = error.message;
      } else {
        resetUpdateMessage.textContent = "Password updated successfully. You can now log in.";
        window.history.replaceState({}, document.title, "auth.html?view=login");
        showAuthView("login");
      }
    });
  }

  if (manageSubscriptionBtn) {
    manageSubscriptionBtn.addEventListener("click", async () => {
      manageSubscriptionBtn.disabled = true;

      if (manageSubscriptionMessage) {
        manageSubscriptionMessage.textContent =
          "Opening billing portal...";
      }

      try {
        let {
          data: sessionData,
          error: sessionError
        } = await supabaseClient.auth.getSession();

        if (sessionError || !sessionData?.session?.access_token) {
          throw new Error(
            "Please log in again before managing your subscription."
          );
        }

        let accessToken =
          sessionData.session.access_token;

        let response = await fetch(
          "/.netlify/functions/stripe-customer-portal",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          }
        );

        if (response.status === 401) {
          const {
            data: refreshedData,
            error: refreshError
          } = await supabaseClient.auth.refreshSession();

          const refreshedToken =
            refreshedData?.session?.access_token || "";

          if (!refreshError && refreshedToken) {
            accessToken = refreshedToken;

            response = await fetch(
              "/.netlify/functions/stripe-customer-portal",
              {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${accessToken}`
                }
              }
            );
          }
        }

        let payload = null;

        try {
          payload = await response.json();
        } catch (jsonError) {
          payload = null;
        }

        if (!response.ok) {
          throw new Error(
            payload?.error ||
            "Unable to open billing portal."
          );
        }

        if (
          !payload?.url ||
          !payload.url.startsWith("https://billing.stripe.com/")
        ) {
          throw new Error(
            "Billing portal returned an invalid redirect."
          );
        }

        if (typeof plausible === "function") {
          plausible("Billing Portal Opened");
        }

        window.location.href = payload.url;
      } catch (error) {
        if (manageSubscriptionMessage) {
          manageSubscriptionMessage.textContent =
            error?.message ||
            "Unable to open billing portal.";
        }

        manageSubscriptionBtn.disabled = false;
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      await supabaseClient.auth.signOut();
      await updateSessionStatus();
      await updateNavAuthState();
    });
  }

  updateSessionStatus();
}

function updateTierDisplay(elementId) {
  const element = document.getElementById(elementId);
  if (!element) return;

  element.textContent = CURRENT_USER_TIER || "Rookie";
}

function renderPropsLockedState(config, container, currentTier) {
  renderPropsLeaderboard(config.leaderboardId, [], 5);

  renderFilterSummary(config.summaryId, [
    { label: "Tier", value: currentTier !== "Rookie" ? currentTier : "Rookie" }
  ]);

  setPropsFiltersDisabled(config, true);

  container.innerHTML = `
    <div class="props-locked-box">
      <h3>Player Props Locked</h3>
      <p>Your current plan is <strong>${currentTier}</strong>.</p>
      <p>Upgrade to <strong>All-Star</strong> or higher to unlock ${config.emptyLabel} player props.</p>
      <div style="margin-top: 16px;">
        <a
          href="pricing.html"
          class="btn btn-primary"
          data-upgrade-analytics="true"
          data-upgrade-feature="player_props"
          data-upgrade-league="${config.emptyLabel}"
          data-upgrade-required-tier="All-Star"
        >View Plans</a>
      </div>
    </div>
  `;
}

function renderPropsLoginRequiredState(config, container) {
  renderPropsLeaderboard(config.leaderboardId, [], 5);
  renderFilterSummary(config.summaryId, [
    { label: "Tier", value: "Not Logged In" }
  ]);

  setPropsFiltersDisabled(config, true);

  container.innerHTML = `
    <div class="props-locked-box">
      <h3>Login Required</h3>
      <p>Please log in to access ${config.emptyLabel} player props.</p>
      <div style="margin-top: 16px;">
        <a href="auth.html" class="btn btn-primary">Log In</a>
      </div>
    </div>
  `;
}

function renderPropsUpgradeRequiredState(config, container, currentTier) {
  renderPropsLeaderboard(config.leaderboardId, [], 5);
  renderFilterSummary(config.summaryId, [
    { label: "Tier", value: currentTier || "Rookie" }
  ]);

  setPropsFiltersDisabled(config, true);

  container.innerHTML = `
    <div class="props-locked-box">
      <h3>Player Props Locked</h3>
      <p>Your current plan is <strong>${currentTier || "Rookie"}</strong>.</p>
      <p>Upgrade to <strong>All-Star</strong> or higher to unlock ${config.emptyLabel} player props.</p>
      <div style="margin-top: 16px;">
        <a
          href="pricing.html"
          class="btn btn-primary"
          data-upgrade-analytics="true"
          data-upgrade-feature="player_props"
          data-upgrade-league="${config.emptyLabel}"
          data-upgrade-required-tier="All-Star"
        >View Plans</a>
      </div>
    </div>
  `;
}

function initializeOddsTierDisplay(pageKey) {
  const config = ODDS_PAGE_CONFIG[pageKey];
  if (!config) return;

  const currentTier = CURRENT_USER_TIER || "Rookie";
  const tierDisplayId = `${pageKey}-tier-display`;
  updateTierDisplay(tierDisplayId);
}

async function fetchCurrentUserProfile() {
  const { data: sessionData, error: sessionError } = await supabaseClient.auth.getSession();

  if (sessionError || !sessionData.session?.user) {
    return null;
  }

  const user = sessionData.session.user;

  const { data: profile, error: profileError } = await supabaseClient
    .from("profiles")
    .select("id, email, tier, created_at")
    .eq("id", user.id)
    .single();

  if (profileError) {
    console.error("Profile fetch error:", profileError.message);
    return null;
  }

  return profile;
}


function playerProfileLink(league, row) {
  const id = String(row["Player ID"] || row["Player Id"] || "").trim();
  const name = row["Player Name"] || "Unknown Player";
  if (!id) return name;
  return `<a class="player-link" href="player.html?league=${encodeURIComponent(league)}&id=${encodeURIComponent(id)}">${name}</a>`;
}

function teamProfileLink(league, name) {
  const team = name || "Unknown Team";
  if (!team || team === "Unknown Team") return team;
  return `<a class="player-link" href="${league}-team.html?league=${encodeURIComponent(league)}&team=${encodeURIComponent(team)}">${team}</a>`;
}

function matchupLinks(league, away, home, fallback = "") {
  if (!away || !home) return fallback;
  return `${teamProfileLink(league, away)} at ${teamProfileLink(league, home)}`;
}

function formatNBATrendLabel(statKey) {
  return statKey || "Trend";
}


function profileSummaryTable(rows) {
  const body = rows.map(([label, value]) => {
    const shown = value === undefined || value === null || String(value).trim() === "" ? "—" : value;
    return `<tr><th scope="row">${label}</th><td>${shown}</td></tr>`;
  }).join("");
  return `<div class="odds-table-wrap"><table class="odds-table odds-summary-table"><tbody>${body}</tbody></table></div>`;
}

function installGuideTaps() {
  if (document.documentElement.dataset.guideTaps === "1") return;
  document.documentElement.dataset.guideTaps = "1";
  document.addEventListener("click", (event) => {
    const term = event.target.closest?.(".hover-guide-term");
    if (!term) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    const item = term.closest(".hover-guide-item");
    if (!item) return;
    const open = item.classList.contains("tooltip-open");
    document.querySelectorAll(".hover-guide-item.tooltip-open").forEach((el) => el.classList.remove("tooltip-open"));
    if (!open) item.classList.add("tooltip-open");
  }, true);
  document.addEventListener("click", (event) => {
    if (event.target.closest?.(".hover-guide-item")) return;
    document.querySelectorAll(".hover-guide-item.tooltip-open").forEach((el) => el.classList.remove("tooltip-open"));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const term = event.target.closest?.(".hover-guide-term");
    if (!term) return;
    event.preventDefault();
    term.click();
  });
}

function bindProfileGuide(root) {
  installGuideTaps();
  if (!root) return;
  root.querySelectorAll(".hover-guide-term").forEach((term) => {
    term.setAttribute("role", "button");
    term.setAttribute("tabindex", "0");
  });
}

function guideItem(term, body) {
  return `<div class="hover-guide-item"><span class="hover-guide-term">${term}</span><div class="hover-guide-tooltip"><strong>${term}</strong><br>${body}</div></div>`;
}

const SCORE_GUIDE_TERMS = [
  ["Sportacular Score", "The question it answers: Which Play should rank first on the board? This is the sort. The Score column is 0 to 100, such as 82.4, or —."],
  ["Sportacular Edge", "The question it answers: How good is the price, blending price edge and EV? This is not the win chance. The Edge column on Live and Upcoming can say a number such as 66.5, or —."],
  ["Model Confidence", "The question it answers: How much support is behind that output? On a prop it uses the probability and the price edge. On a game it uses how many games are logged. The Model Confidence column can say a number such as 64.4, or —."],
  ["Trend Score", "The question it answers: Is the last 5 above or below the season average? This one can be negative. +16.7 means 16.7% above the season rate. Player props show it on Live and Upcoming. A game-odds row does not carry a Trend Score."],
  ["Trend Confidence", "The question it answers: Which trend rows deserve the top 25? Used only to rank trends. It is not Model Confidence. It is not a column on Game Odds or Player Props."],
  ["Overall Rating", "The question it answers: Where does the team sit in the league? 15% offense, 10% defense or pitching, 75% record. This is not a bet score. It lives on the team profile and the team directory, not on an odds or props row."],
  ["Confidence Tier", "A word, not an extra score. Confidence Tier is the Sportacular Score turned into Elite, Strong, Solid, or Lean. The Live and Upcoming board shows that word. Rating Tier is the team’s Overall Rating turned into Elite, Strong, Average, Below Average, or Weak."],
  ["No Play", "No Play stays on Live and Upcoming for Veteran and above, and on every props board. You can still read the price, edge, and confidence, add it to a parlay, or pass. The top table stays ranked Plays only, so the two sections are not the same list. Rookie game odds stay Plays only."]
];

function installScoreGuides() {
  installGuideTaps();
  document.querySelectorAll(".guide-panel-text").forEach((node) => {
    if (/hover over any term/i.test(node.textContent)) {
      node.textContent = "Tap a term to read the definition. On a computer, hover works too.";
    }
  });
  document.querySelectorAll(".guide-panel-links").forEach((links) => {
    const title = links.closest(".guide-panel")?.querySelector(".guide-panel-title")?.textContent || "";
    if (!/Game Odds|Player Props|Read Props|Read Game/i.test(title) && !links.closest(".league-hero, .controls-right")) return;
    const panelTitle = title.toLowerCase();
    const isOddsOrProps = panelTitle.includes("odds") || panelTitle.includes("prop");
    if (!isOddsOrProps) return;
    SCORE_GUIDE_TERMS.forEach(([term, body]) => {
      const existing = [...links.querySelectorAll(".hover-guide-term")].find((node) => node.textContent.trim() === term);
      if (existing) {
        const tip = existing.parentElement?.querySelector(".hover-guide-tooltip");
        if (tip) tip.innerHTML = `<strong>${term}</strong><br>${body}`;
        return;
      }
      links.insertAdjacentHTML("beforeend", guideItem(term, body));
    });
    bindProfileGuide(links);
  });
}

function renderTeamProfileGuide(league) {
  const slot = document.getElementById("team-profile-guide");
  if (!slot || slot.dataset.ready === "1") return;
  const ratingName = league === "mlb" ? "Pitching Rating" : "Defensive Rating";
  const notes = league === "mlb"
    ? "Balanced team profile., Offense carrying the team., or a pitching note."
    : "Balanced team profile., Offense carrying the team., or Defense carrying the team.";
  const record = league === "nhl"
    ? "The Record row and the Record column. Wins, losses, and overtime or shootout losses from this season's game log. An overtime or shootout loss counts as half a win. The page can say 12-6, or 10-8-2 when there is an overtime or shootout loss. A missing record says --."
    : "The Record row and the Record column. Wins and losses from this season's game log. A tie counts as half a win and is shown as a third number. The page can say 12-6, or 10-8-1 when there is a tie. A missing record says --.";
  slot.dataset.ready = "1";
  slot.innerHTML = `<div class="guide-panel profile-guide">
    <h3 class="guide-panel-title">How to Read This Team Profile</h3>
    <p class="guide-panel-text">Tap a term to read the definition. On a computer, hover works too.</p>
    <div class="guide-panel-links">
      ${guideItem("Team", "The table on the left side of the team card. League can say NBA, NHL, MLB, or NFL. Odds and Props open that team's board. The game row says Tonight or Next game. The cell says at or vs the opponent, then the status, such as Scheduled. That row is hidden when the team has no open game.")}
      ${guideItem("League Rank", "The League Rank row in the ratings table. The page can say a place such as #4, or --.")}
      ${guideItem("Rank Score", "The Rank Score row. A 0 to 100 number for where the team sits in the league, or --.")}
      ${guideItem("Ratings", `The question it answers for Overall Rating: where does the team sit in the league? Overall Rating is 15% offense, 10% ${ratingName.toLowerCase()}, and 75% record. It is not a bet score and it is not the Sportacular Score. Offense stays ahead of ${ratingName.toLowerCase()} by 3 to 2. A missing rating says --.`)}
      ${guideItem("Recent Performance", `The table of the last 10 games. The columns are Date, Opponent, Result, ${league === "nfl" ? "PF, PA, Pass Yds, Rush Yds, TO, and Sacks" : league === "nba" ? "PF, PA, REB, AST, 3PM, and TO" : league === "nhl" ? "GF, GA, SOG, AST, PTS, and SV" : "R, RA, Hits, HR, TB, and SO"}. ${league === "nhl" ? "Result can say W, L, OTW, SOW, OTL, or SOL, plus the score, such as W 3-1." : "Result can say W, L, or T, plus the score, such as W 24-17."} A missing number says 0. A missing date or opponent says -. If there are no games, the page says: No recent games found. If the log cannot load, the page says: Unable to load recent games right now.`)}
      ${guideItem("Record", record)}
      ${guideItem("Slate Game Odds", "The table under the team name. It lists the markets Sportacular would play for this team's open game. Add opens the parlay page when the game has not started, and is blank once it has. Add stays pinned on the right while the other columns scroll. If the team has no open game, the page says: This team does not have an open game on the current slate. If odds are posted but nothing qualifies, the page says: Odds are posted, but none of them are a Sportacular play.")}
      ${guideItem("Market", "The Market column in Slate Game Odds. The page can say Total, Spread, or Moneyline.")}
      ${guideItem("Side", "The Side column in Slate Game Odds. A total can say Over or Under. A spread or moneyline says the team name.")}
      ${guideItem("Line", "The Line column in Slate Game Odds. The page can say a number such as 224.5 or -3.5. A moneyline says —. A missing line says N/A.")}
      ${guideItem("Odds", "The Odds column in Slate Game Odds. The American price for that side. The page can say a price such as -110 or +150, or N/A.")}
      ${guideItem("Score", "The question it answers: which Play should rank first? The Score column in Slate Game Odds is the 0 to 100 Sportacular Score for that market. The page can say a number such as 82.4, or —.")}
      ${guideItem("Sportacular Edge", "The question it answers: how good is the price, blending price edge and EV? This is not the win chance. On the odds and props boards it is the Edge column.")}
      ${guideItem("Model Confidence", "The question it answers: how much support is behind that output? On a prop it uses the probability and the price edge. On a game it uses how many games are logged. It is not Trend Confidence.")}
      ${guideItem("Trend Score", "The question it answers: is the last 5 above or below the season average? This one can be negative. +16.7 means 16.7% above the season rate. The Trend Score column in Current Team Trends can say +12.4 or -8.1.")}
      ${guideItem("Trend Confidence", "The question it answers: which trend rows deserve the top of the trend board? The Confidence column in Current Team Trends is that rank support, from 0 to 100. It is not Model Confidence and it does not say Elite or Lean.")}
      ${guideItem("Book", "The Book column in Slate Game Odds and All Player Props. The page can say Bally Bet, BetMGM, BetParx, BetRivers, Betway, Caesars, DraftKings, Fanatics, FanDuel, Kalshi, Polymarket, or Rebet.")}
      ${guideItem("Add", "The Add button on a Slate Game Odds row and an All Player Props row. It opens the parlay page with that side ready to add. The cell is blank once the game has started. Add stays pinned on the right while the other columns scroll.")}
      ${guideItem("All Player Props", "The table under Slate Game Odds. It lists every Over or Under prop for this team's open game. Player is the player's name. Prop is the market, such as Points or Passing Yards. Side can say Over or Under. Line can say a number such as 24.5, or N/A. Odds can say -115 or +150, or N/A. Score can say a number such as 82.40, or —. EV is a signed decimal such as +0.10 or -0.08, or —. Book can say Bally Bet, BetMGM, BetParx, BetRivers, Betway, Caesars, DraftKings, Fanatics, FanDuel, Kalshi, Polymarket, or Rebet. Add opens the parlay page when the game has not started, and is blank once it has. Add stays pinned on the right while the other columns scroll. If the team has no open game, the page says: This team does not have an open game on the current slate. If nothing qualifies, the page says: Props are posted, but none of them are an Over or Under play.")}
      ${guideItem("Rating Tier", "The Rating Tier row. The page can say Elite, Strong, Average, Below Average, Weak, or --.")}
      ${guideItem("Rating Notes", `The Rating Notes row. The page can say ${notes}`)}
      ${guideItem("Season Snapshot", "The season table under the ratings. Team is what the team produced. Opponents is what the other team did in those same games. Use the View menu for Season totals or Per game. Open either section to see its table. A missing number says --.")}
      ${guideItem("Strength", "The Strength column in Current Team Trends. The page can say Elite Trend, Strong Trend, Moderate Trend, Weak Trend, Cold Trend, or Unknown.")}
      ${guideItem("Direction", "The Direction column in Current Team Trends. The page can say Up, Down, or Flat.")}
      ${guideItem("Above Season", "The Above Season column in Current Team Trends. The page can say a plus percent such as +18.2% or a minus percent such as -6.4%.")}
      ${guideItem("Confidence", "Trend Confidence. The question it answers: which trend rows deserve the top 25? Used only to rank trends. It is not Model Confidence. The page shows a number from 0 to 100, not Elite or Lean.")}
      ${guideItem("Risk", "The Risk column in Current Team Trends. The page can say Low, Medium, or High.")}
      ${guideItem("Window", "The Last 3, Last 5, Last 10, and Season columns. Each cell shows the average and the hit rate together, such as 24.60 · 70%. Season shows the average only. A missing cell says —.")}
      ${guideItem("Hit Rate", "The hit rate inside a window cell. The page can say a percent such as 70%, or —.")}
    </div>
  </div>`;
  bindProfileGuide(slot);
}

function trendSummaryRow(label, value) {
  if (value === undefined || value === null || String(value).trim() === "") return "";
  return `<tr><th scope="row">${label}</th><td>${value}</td></tr>`;
}

function formatTrendAvg(value) {
  if (value === undefined || value === null || String(value).trim() === "") return "";
  const number = Number(value);
  return Number.isFinite(number) ? number.toFixed(2) : "N/A";
}

function formatTrendHit(value) {
  if (value === undefined || value === null || String(value).trim() === "") return "";
  const number = readTrendRate(value);
  return Number.isFinite(number) ? `${Math.round(number * 100)}%` : "N/A";
}

function formatAboveSeason(value) {
  if (value === undefined || value === null || String(value).trim() === "") return "";
  const number = Number(value);
  if (!Number.isFinite(number)) return "N/A";
  return `${number >= 0 ? "+" : ""}${number.toFixed(1)}%`;
}

function trendSummaryTable(row) {
  const scoreRaw = row["Trend Score"];
  const score = scoreRaw === undefined || String(scoreRaw).trim() === "" ? "" : formatTrendScore(scoreRaw);
  return `
    <table class="odds-table odds-summary-table">
      <tbody>
        ${trendSummaryRow("Strength", row["Trend Strength"])}
        ${trendSummaryRow("Direction", row["Trend Direction"])}
        ${trendSummaryRow("Trend Score", score)}
        ${trendSummaryRow("Above Season", formatAboveSeason(row["Above Season %"]))}
        ${trendSummaryRow("Confidence", row["Confidence Score"])}
        ${trendSummaryRow("Risk", row["Risk Tier"])}
      </tbody>
    </table>
  `;
}

function teamTrendWindowCell(row, avgKey, hitKey) {
  const avg = formatTrendAvg(row[avgKey]);
  const hit = hitKey ? formatTrendHit(row[hitKey]) : "";
  const show = (value) => value && value !== "N/A";
  if (show(avg) && show(hit)) return `${avg} · ${hit}`;
  if (show(avg)) return avg;
  if (show(hit)) return hit;
  return "—";
}

function trendTonightLabel(team) {
  return tonightStatus(team).replace(/^\s*•\s*/, "").trim() || "—";
}

function trendBoardTable(rows, options) {
  const player = options.kind === "player";
  const headers = player
    ? ["Player", "Team", "Trend", "Strength", "Direction", "Trend Score", "Above Season", "Last 3", "Last 5", "Last 10", "Season", "Risk", "Tonight"]
    : ["Team", "Trend", "Strength", "Direction", "Trend Score", "Above Season", "Last 3", "Last 5", "Last 10", "Season", "Confidence", "Risk", "Tonight"];
  const body = rows.map((row) => {
    const note = String(row["Trend Note"] || "").trim();
    const scoreRaw = row["Trend Score"];
    const score = scoreRaw === undefined || String(scoreRaw).trim() === "" ? "—" : formatTrendScore(scoreRaw);
    const trend = row["Stat Type"] || row["Metric"] || "Trend";
    const rank = options.ranked && row["Rank"] ? `#${slateOddsText(row["Rank"])} ` : "";
    const who = player
      ? `<td>${rank}${playerProfileLink(options.league, row)}</td><td>${slateOddsText(row["Team"] || "—")}</td>`
      : `<td>${rank}${teamProfileLink(options.league, row["Team"])}</td>`;
    const confidence = player ? "" : `<td>${slateOddsText(row["Confidence Score"] || "—")}</td>`;
    return `
      <tr>
        ${who}
        <td${note ? ` title="${slateOddsText(note)}"` : ""}>${slateOddsText(trend)}</td>
        <td>${slateOddsText(row["Trend Strength"] || "—")}</td>
        <td>${slateOddsText(row["Trend Direction"] || "—")}</td>
        <td>${slateOddsText(score)}</td>
        <td>${slateOddsText(formatAboveSeason(row["Above Season %"]) || "—")}</td>
        <td>${slateOddsText(teamTrendWindowCell(row, "Last 3 Avg", "Hit Rate Last 3"))}</td>
        <td>${slateOddsText(teamTrendWindowCell(row, "Last 5 Avg", "Hit Rate Last 5"))}</td>
        <td>${slateOddsText(teamTrendWindowCell(row, "Last 10 Avg", "Hit Rate Last 10"))}</td>
        <td>${slateOddsText(teamTrendWindowCell(row, "Season Avg"))}</td>
        ${confidence}
        <td>${slateOddsText(row["Risk Tier"] || "—")}</td>
        <td>${slateOddsText(trendTonightLabel(row["Team"]))}</td>
      </tr>
    `;
  }).join("");
  return `
    <div class="odds-table-wrap">
      <table class="odds-table">
        <thead><tr>${headers.map((label) => `<th>${label}</th>`).join("")}</tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>
  `;
}

function trendWindowTable(row) {
  const windows = [
    ["Last 3", "Last 3 Avg", "Hit Rate Last 3"],
    ["Last 5", "Last 5 Avg", "Hit Rate Last 5"],
    ["Last 10", "Last 10 Avg", "Hit Rate Last 10"]
  ];
  const body = [];
  windows.forEach(([label, avgKey, hitKey]) => {
    const avg = formatTrendAvg(row[avgKey]);
    const hit = formatTrendHit(row[hitKey]);
    if (!avg && !hit) return;
    body.push(`<tr><td>${label}</td><td>${avg || "—"}</td><td>${hit || "—"}</td></tr>`);
  });
  const season = formatTrendAvg(row["Season Avg"]);
  if (season) body.push(`<tr><td>Season</td><td>${season}</td><td>—</td></tr>`);
  if (!body.length) return "";
  return `
    <div class="odds-table-wrap">
      <table class="odds-table">
        <thead>
          <tr><th>Window</th><th>Average</th><th>Hit Rate</th></tr>
        </thead>
        <tbody>${body.join("")}</tbody>
      </table>
    </div>
  `;
}

function teamRatingTable(row, columns) {
  if (!columns.some(([, key]) => String(row[key] || "").trim())) return "";
  return `
    <div class="odds-table-wrap">
      <table class="odds-table">
        <thead>
          <tr>${columns.map(([label]) => `<th>${label}</th>`).join("")}</tr>
        </thead>
        <tbody>
          <tr>${columns.map(([, key]) => `<td>${row[key] || "N/A"}</td>`).join("")}</tr>
        </tbody>
      </table>
    </div>
  `;
}

function trendCardShell(titleHtml, subtitle, row, extraHtml = "") {
  const note = String(row["Trend Note"] || "").trim();
  return `
    <div class="trend-card">
      <div class="trend-card-header">
        <div class="trend-title">
          <h3>${titleHtml}</h3>
          <div class="trend-subtitle">${subtitle}</div>
        </div>
        <div class="bet-card-analytics">
          ${trendSummaryTable(row)}
        </div>
      </div>
      ${trendWindowTable(row)}
      ${extraHtml || ""}
      ${note ? `<div class="trend-note">${note}</div>` : ""}
    </div>
  `;
}

function createNBATrendCard(player) {
  return trendCardShell(
    playerProfileLink("nba", player),
    `${player["Team"] || "N/A"} • ${player["Stat Type"] || "Trend"}${tonightStatus(player["Team"])}`,
    player
  );
}

async function renderNBATrends() {
  await loadTonightStatuses("nba");
  const container = document.getElementById("nba-trends-container");
  if (!container) return;

  updateTierDisplay("nba-tier-display");

  container.innerHTML = `
    <div class="empty-state">
      <h3>Loading NBA Trends...</h3>
      <p>Please wait while recent trend data is pulled in.</p>
    </div>
  `;

  try {
    const rows = await fetchLeagueTrends(NBA_TRENDS_CSV_URL);
    updateLastUpdated("nba-trends-last-updated");

    const renderPage = () => {
      const currentTier = CURRENT_USER_TIER || "Rookie";
      const currentRules = TIER_RULES[currentTier] || TIER_RULES.Rookie;

      const filterIds = [
        "nba-trends-stat-filter",
        "nba-trends-sort-filter",
        "nba-trends-player-filter"
      ];

      if (!currentRules.showPlayerProps) {
        setTrendsFiltersDisabled(filterIds, true);
        renderTrendsLockedState(
          container,
          "nba-trends-filter-summary",
          currentTier,
          "NBA Player"
        );
        return;
      }

      setTrendsFiltersDisabled(filterIds, false);

      if (rows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No NBA player trends available right now. Please check back once NBA trend data is available.</p>
        `;
        return;
      }

      const selectedStat =
        document.getElementById("nba-trends-stat-filter")?.value || "Points";

      const selectedSort =
        document.getElementById("nba-trends-sort-filter")?.value || "desc";

      let filteredRows = rows
        .filter((row) => row["Player Name"])
        .filter((row) => row["Stat Type"] === selectedStat)
        .filter((row) => !Number.isNaN(Number(row["Last 5 Avg"])));

      populateTrendsPlayerFilter("nba-trends-player-filter", filteredRows, renderPage);

      const selectedPlayer =
        document.getElementById("nba-trends-player-filter")?.value || "All";
      const typedPlayer = (document.getElementById("nba-trends-player-filter-search")?.value || "").trim().toLowerCase();

      if (selectedPlayer !== "All") {
        filteredRows = filteredRows.filter(
          (row) => (row["Player Name"] || "").trim() === selectedPlayer
        );
      } else if (typedPlayer) {
        filteredRows = filteredRows.filter(
          (row) => String(row["Player Name"] || "").toLowerCase().includes(typedPlayer)
        );
      }

      filteredRows.sort((a, b) => {
        const aVal = Number(a["Trend Score"]);
        const bVal = Number(b["Trend Score"]);
        return selectedSort === "asc" ? aVal - bVal : bVal - aVal;
      });

      renderFilterSummary("nba-trends-filter-summary", [
        { label: "Trend", value: formatNBATrendLabel(selectedStat) },
        { label: "Player", value: selectedPlayer },
        { label: "Sort", value: selectedSort === "asc" ? "Weakest Trend First" : "Strongest Trend First" },
        { label: "Tier", value: currentTier }
      ]);

      if (filteredRows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No NBA trends found for this filter. Try changing the trend category, player, or sort order.</p>
        `;
        return;
      }

      container.innerHTML = trendBoardTable(filteredRows, { league: "nba", kind: "player" });
    };

    bindSelectChange("nba-trends-stat-filter", renderPage);
    bindSelectChange("nba-trends-sort-filter", renderPage);

    bindButton("nba-trends-reset-filters", () => {
      resetSelectToValue("nba-trends-stat-filter", "Points");
      resetSelectToValue("nba-trends-sort-filter", "desc");
      resetSelectToAll("nba-trends-player-filter");
      renderPage();
    });

    renderPage();
  } catch (error) {
    console.error("NBA trends render error:", error);

    container.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load NBA Trends Right Now.</h3>
        <p>Please check your published NBA Player Trends CSV.</p>
      </div>
    `;
  }
}

function formatNBATeamTrendLabel(statKey) {
  return statKey || "Trend";
}

function createNBATeamTrendCard(teamRow) {
  return trendCardShell(
    teamProfileLink("nba", teamRow["Team"]),
    `${teamRow["Metric"] || "Trend"}${tonightStatus(teamRow["Team"])}`,
    teamRow,
    teamRatingTable(teamRow, [
      ["Offense", "Offensive Rating"],
      ["Defense", "Defensive Rating"],
      ["Overall", "Overall Rating"],
      ["Tier", "Rating Tier"],
      ["League Rank", "League Rank"]
    ])
  );
}

async function renderNBATeamTrends() {
  await loadTonightStatuses("nba");
  const container = document.getElementById("nba-team-trends-container");
  if (!container) return;

  updateTierDisplay("nba-tier-display");

  container.innerHTML = `
    <div class="empty-state">
      <h3>Loading NBA Team Trends...</h3>
      <p>Please wait while recent team trend data is pulled in.</p>
    </div>
  `;

  try {
    const rows = await fetchLeagueTrends(NBA_TEAM_TRENDS_CSV_URL);
    updateLastUpdated("nba-team-trends-last-updated");

    const renderPage = () => {
      const currentTier = CURRENT_USER_TIER || "Rookie";

      const filterIds = [
        "nba-team-trends-team-filter",
        "nba-team-trends-stat-filter",
        "nba-team-trends-sort-filter"
      ];

      if (currentTier === "Rookie") {
        setTrendsFiltersDisabled(filterIds, true);
        renderTrendsLockedState(
          container,
          "nba-team-trends-filter-summary",
          currentTier,
          "NBA Team",
          "Veteran"
        );
        return;
      }

      setTrendsFiltersDisabled(filterIds, false);

      if (rows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No NBA team trends available right now. Please check back once NBA team trend data is available.</p>
        `;
        return;
      }

      const selectedStat =
        document.getElementById("nba-team-trends-stat-filter")?.value || "Points For";

      const selectedSort =
        document.getElementById("nba-team-trends-sort-filter")?.value || "desc";

      let filteredRows = rows
        .filter((row) => row["Team"])
        .filter((row) => row["Metric"] === selectedStat)
        .filter((row) => !Number.isNaN(Number(row["Last 5 Avg"])));

      populateTeamFilter("nba-team-trends-team-filter", filteredRows, renderPage);

      const selectedTeam =
        document.getElementById("nba-team-trends-team-filter")?.value || "All";

      if (selectedTeam !== "All") {
        filteredRows = filteredRows.filter(
          (row) => (row["Team"] || "").trim() === selectedTeam
        );
      }

      filteredRows.sort((a, b) => {
        const aVal = Number(a["Trend Score"]);
        const bVal = Number(b["Trend Score"]);
        return selectedSort === "asc" ? aVal - bVal : bVal - aVal;
      });

      renderFilterSummary("nba-team-trends-filter-summary", [
        { label: "Team", value: selectedTeam },
        { label: "Trend", value: formatNBATeamTrendLabel(selectedStat) },
        { label: "Sort", value: selectedSort === "asc" ? "Weakest Trend First" : "Strongest Trend First" },
        { label: "Tier", value: currentTier }
      ]);

      if (filteredRows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No NBA team trends found for this filter. Try changing the team, trend category, or sort order.</p>
        `;
        return;
      }

      container.innerHTML = trendBoardTable(filteredRows, { league: "nba", kind: "team" });
    };

    bindSelectChange("nba-team-trends-stat-filter", renderPage);
    bindSelectChange("nba-team-trends-sort-filter", renderPage);

    bindButton("nba-team-trends-reset-filters", () => {
      resetSelectToAll("nba-team-trends-team-filter");
      resetSelectToValue("nba-team-trends-stat-filter", "Points For");
      resetSelectToValue("nba-team-trends-sort-filter", "desc");
      renderPage();
    });

    renderPage();
  } catch (error) {
    console.error("NBA team trends render error:", error);

    container.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load NBA Team Trends Right Now.</h3>
        <p>Please check your published NBA Team Trends CSV.</p>
      </div>
    `;
  }
}

async function initNBATeamTrendsPage() {
  await updateSessionStatus();
  await renderNBATeamTrends();
}

function formatNHLTrendLabel(statKey) {
  return statKey || "Trend";
}

function createNHLTrendCard(player) {
  return trendCardShell(
    playerProfileLink("nhl", player),
    `${player["Team"] || "N/A"} • ${player["Stat Type"] || "Trend"}${tonightStatus(player["Team"])}`,
    player
  );
}

async function renderNHLTrends() {
  await loadTonightStatuses("nhl");
  const container = document.getElementById("nhl-trends-container");
  if (!container) return;

  updateTierDisplay("nhl-tier-display");

  const currentTier = CURRENT_USER_TIER || "Rookie";
  const currentRules = TIER_RULES[currentTier] || TIER_RULES.Rookie;

  const filterIds = [
    "nhl-trends-stat-filter",
    "nhl-trends-sort-filter",
    "nhl-trends-player-filter"
  ];

  if (!currentRules.showPlayerProps) {
    setTrendsFiltersDisabled(filterIds, true);
    renderTrendsLockedState(
      container,
      "nhl-trends-filter-summary",
      currentTier,
      "NHL Player"
    );
    return;
  }

  container.innerHTML = `
    <div class="empty-state">
      <h3>Loading NHL Trends...</h3>
      <p>Please wait while recent trend data is pulled in.</p>
    </div>
  `;

  try {
    const rows = await fetchLeagueTrends(NHL_TRENDS_CSV_URL);
    const roster = await rosterPositionMap("nhl");
    rememberNhlGoalies(rows, roster);
    updateLastUpdated("nhl-trends-last-updated");

    const renderPage = () => {
      const currentTier = CURRENT_USER_TIER || "Rookie";
      const currentRules = TIER_RULES[currentTier] || TIER_RULES.Rookie;

      const filterIds = [
        "nhl-trends-stat-filter",
        "nhl-trends-sort-filter",
        "nhl-trends-player-filter"
      ];

      if (!currentRules.showPlayerProps) {
        setTrendsFiltersDisabled(filterIds, true);
        renderTrendsLockedState(
          container,
          "nhl-trends-filter-summary",
          currentTier,
          "NHL Player"
        );
        return;
      }

      setTrendsFiltersDisabled(filterIds, false);

      if (rows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No NHL player trends available right now. Please check back once NHL trend data is available.</p>
        `;
        return;
      }

      const selectedStat =
        document.getElementById("nhl-trends-stat-filter")?.value || "Shots On Goal";

      const selectedSort =
        document.getElementById("nhl-trends-sort-filter")?.value || "desc";

      let filteredRows = rows
        .filter((row) => row["Player Name"])
        .filter((row) => row["Stat Type"] === selectedStat)
        .filter((row) => selectedStat !== "Power Play Points")
        .filter((row) => trendRowAllowed("nhl", selectedStat, trendPlayerPosition(roster, row), row, roster.size))
        .filter((row) => !Number.isNaN(Number(row["Last 5 Avg"])));

      populateTrendsPlayerFilter("nhl-trends-player-filter", filteredRows, renderPage);

      const selectedPlayer =
        document.getElementById("nhl-trends-player-filter")?.value || "All";
      const typedPlayer = (document.getElementById("nhl-trends-player-filter-search")?.value || "").trim().toLowerCase();

      if (selectedPlayer !== "All") {
        filteredRows = filteredRows.filter(
          (row) => (row["Player Name"] || "").trim() === selectedPlayer
        );
      } else if (typedPlayer) {
        filteredRows = filteredRows.filter(
          (row) => String(row["Player Name"] || "").toLowerCase().includes(typedPlayer)
        );
      }

      filteredRows.sort((a, b) => {
        const aVal = Number(a["Trend Score"]);
        const bVal = Number(b["Trend Score"]);
        return selectedSort === "asc" ? aVal - bVal : bVal - aVal;
      });

      renderFilterSummary("nhl-trends-filter-summary", [
        { label: "Trend", value: formatNHLTrendLabel(selectedStat) },
        { label: "Player", value: selectedPlayer },
        { label: "Sort", value: selectedSort === "asc" ? "Weakest Trend First" : "Strongest Trend First" },
        { label: "Tier", value: currentTier }
      ]);

      if (filteredRows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No NHL trends found for this filter. Try changing the trend category, player, or sort order.</p>
        `;
        return;
      }

      container.innerHTML = trendBoardTable(filteredRows, { league: "nhl", kind: "player" });
    };

    bindSelectChange("nhl-trends-stat-filter", renderPage);
    bindSelectChange("nhl-trends-sort-filter", renderPage);

    bindButton("nhl-trends-reset-filters", () => {
      resetSelectToValue("nhl-trends-stat-filter", "Shots On Goal");
      resetSelectToValue("nhl-trends-sort-filter", "desc");
      resetSelectToAll("nhl-trends-player-filter");
      renderPage();
    });

    renderPage();
  } catch (error) {
    console.error("NHL trends render error:", error);

    container.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load NHL Trends Right Now.</h3>
        <p>Please check your published NHL Player Trends CSV.</p>
      </div>
    `;
  }
}

function formatNHLTeamTrendLabel(statKey) {
  return statKey || "Trend";
}

function createNHLTeamTrendCard(teamRow) {
  return trendCardShell(
    teamProfileLink("nhl", teamRow["Team"]),
    `${teamRow["Metric"] || "Trend"}${tonightStatus(teamRow["Team"])}`,
    teamRow,
    teamRatingTable(teamRow, [
      ["Offense", "Offensive Rating"],
      ["Defense", "Defensive Rating"],
      ["Overall", "Overall Rating"],
      ["Tier", "Rating Tier"],
      ["League Rank", "League Rank"]
    ])
  );
}

async function renderNHLTeamTrends() {
  await loadTonightStatuses("nhl");
  const container = document.getElementById("nhl-team-trends-container");
  if (!container) return;

  updateTierDisplay("nhl-tier-display");

  container.innerHTML = `
    <div class="empty-state">
      <h3>Loading NHL Team Trends...</h3>
      <p>Please wait while recent team trend data is pulled in.</p>
    </div>
  `;

  try {
    const rows = await fetchLeagueTrends(NHL_TEAM_TRENDS_CSV_URL);
    updateLastUpdated("nhl-team-trends-last-updated");

    const renderPage = () => {
      const currentTier = CURRENT_USER_TIER || "Rookie";

      const filterIds = [
        "nhl-team-trends-team-filter",
        "nhl-team-trends-stat-filter",
        "nhl-team-trends-sort-filter"
      ];

      if (currentTier === "Rookie") {
        setTrendsFiltersDisabled(filterIds, true);
        renderTrendsLockedState(
          container,
          "nhl-team-trends-filter-summary",
          currentTier,
          "NHL Team",
          "Veteran"
        );
        return;
      }

      setTrendsFiltersDisabled(filterIds, false);

      if (rows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No NHL team trends available right now. Please check back once NHL team trend data is available.</p>
        `;
        return;
      }

      const selectedStat =
        document.getElementById("nhl-team-trends-stat-filter")?.value || "Goals For";

      const selectedSort =
        document.getElementById("nhl-team-trends-sort-filter")?.value || "desc";

      let filteredRows = rows
        .filter((row) => row["Team"])
        .filter((row) => row["Metric"] === selectedStat)
        .filter((row) => !Number.isNaN(Number(row["Last 5 Avg"])));

      populateTeamFilter("nhl-team-trends-team-filter", filteredRows, renderPage);

      const selectedTeam =
        document.getElementById("nhl-team-trends-team-filter")?.value || "All";

      if (selectedTeam !== "All") {
        filteredRows = filteredRows.filter(
          (row) => (row["Team"] || "").trim() === selectedTeam
        );
      }

      filteredRows.sort((a, b) => {
        const aVal = Number(a["Trend Score"]);
        const bVal = Number(b["Trend Score"]);
        return selectedSort === "asc" ? aVal - bVal : bVal - aVal;
      });

      renderFilterSummary("nhl-team-trends-filter-summary", [
        { label: "Team", value: selectedTeam },
        { label: "Trend", value: formatNHLTeamTrendLabel(selectedStat) },
        { label: "Sort", value: selectedSort === "asc" ? "Weakest Trend First" : "Strongest Trend First" },
        { label: "Tier", value: currentTier }
      ]);

      if (filteredRows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No NHL team trends found for this filter. Try changing the team, trend category, or sort order.</p>
        `;
        return;
      }

      container.innerHTML = trendBoardTable(filteredRows, { league: "nhl", kind: "team" });
    };

    bindSelectChange("nhl-team-trends-stat-filter", renderPage);
    bindSelectChange("nhl-team-trends-sort-filter", renderPage);

    bindButton("nhl-team-trends-reset-filters", () => {
      resetSelectToAll("nhl-team-trends-team-filter");
      resetSelectToValue("nhl-team-trends-stat-filter", "Goals For");
      resetSelectToValue("nhl-team-trends-sort-filter", "desc");
      renderPage();
    });

    renderPage();
  } catch (error) {
    console.error("NHL team trends render error:", error);

    container.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load NHL Team Trends Right Now.</h3>
        <p>Please check your published NHL Team Trends CSV.</p>
      </div>
    `;
  }
}

async function initNHLTeamTrendsPage() {
  await updateSessionStatus();
  await renderNHLTeamTrends();
}

async function fetchLeagueTrends(csvUrl) {
  if (DATA_CACHE[csvUrl]) return DATA_CACHE[csvUrl];

  const response = await fetch(csvUrl);
  if (!response.ok) throw new Error(`Failed to fetch trends CSV: ${response.status}`);

  const text = await response.text();
  const rows = parseCSV(text);

  DATA_CACHE[csvUrl] = rows;
  return rows;
}

const ROSTER_POSITIONS = {};
let NHL_GOALIE_NAMES = new Set();

function canonPlayerName(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\b(jr|sr|ii|iii|iv)\b/g, "")
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function rosterName(row) {
  return canonPlayerName(
    row["Full Name"] ||
    row["Player Name"] ||
    `${row["First Name"] || ""} ${row["Last Name"] || ""}`
  );
}

async function rosterPositionMap(league) {
  if (ROSTER_POSITIONS[league]) return ROSTER_POSITIONS[league];
  const urls = {
    nhl: NHL_PLAYERS_CSV_URL,
    mlb: MLB_ROSTERS_CSV_URL,
    nfl: NFL_ROSTERS_CSV_URL
  };
  const map = new Map();
  try {
    const rows = await fetchLeagueTrends(urls[league]);
    rows.forEach((row) => {
      const name = rosterName(row);
      const position = String(row.Position || row["Position Code"] || "").trim().toUpperCase();
      if (name && position) map.set(name, position);
    });
  } catch (error) {
    console.error(`${league} roster position lookup failed:`, error);
  }
  ROSTER_POSITIONS[league] = map;
  return map;
}

function trendPlayerPosition(map, row) {
  return map.get(canonPlayerName(row["Player Name"])) || "";
}

function isGoaliePosition(position) {
  const value = String(position || "").toUpperCase();
  return value === "G" || value === "GOALIE" || value === "GOALTENDER";
}

function isPitcherPosition(position) {
  const value = String(position || "").toUpperCase();
  return ["P", "SP", "RP", "CP", "LHP", "RHP", "LHRP", "RHRP"].includes(value) || value.includes("PITCH");
}

const MLB_PITCHING_TRENDS = new Set([
  "Pitcher Strikeouts",
  "Pitcher Outs",
  "Pitcher Earned Runs",
  "Pitcher Hits Allowed",
  "Pitcher Walks"
]);

const NFL_PASSING_TRENDS = new Set([
  "Passing Yards",
  "Passing TDs",
  "Interceptions",
  "Completions",
  "Pass Attempts"
]);

const NFL_RUSHING_TRENDS = new Set([
  "Rushing Yards",
  "Rushing Attempts",
  "Rushing TDs"
]);

const NFL_RECEIVING_TRENDS = new Set([
  "Receptions",
  "Receiving Yards",
  "Receiving TDs"
]);

function nflGroup(position) {
  const pos = String(position || "").trim().toLowerCase();
  if (!pos) return "";
  if (pos === "qb" || pos.includes("quarterback")) return "QB";
  if (pos === "rb" || pos === "fb" || pos.includes("running back") || pos.includes("fullback")) return "RB";
  if (pos === "wr" || pos.includes("wide receiver")) return "WR";
  if (pos === "te" || pos.includes("tight end")) return "TE";
  return "OTHER";
}

function nflTrendPositionAllowed(stat, position) {
  const group = nflGroup(position);
  if (!group) return false;
  if (NFL_PASSING_TRENDS.has(stat)) return group === "QB";
  if (NFL_RUSHING_TRENDS.has(stat)) return group === "QB" || group === "RB";
  if (NFL_RECEIVING_TRENDS.has(stat)) return group === "RB" || group === "WR" || group === "TE";
  return false;
}

function rememberNhlGoalies(rows, roster) {
  const names = new Set();
  roster.forEach((position, name) => {
    if (isGoaliePosition(position)) names.add(name);
  });
  rows.forEach((row) => {
    if (String(row["Stat Type"] || "") !== "Saves") return;
    const season = Number(row["Season Avg"]);
    const last5 = Number(row["Last 5 Avg"]);
    if ((Number.isFinite(season) && season > 0) || (Number.isFinite(last5) && last5 > 0)) {
      names.add(canonPlayerName(row["Player Name"]));
    }
  });
  NHL_GOALIE_NAMES = names;
}

function trendRowAllowed(league, stat, position, row, rosterSize) {
  if (league === "nhl") {
    const name = canonPlayerName(row?.["Player Name"]);
    const goalie = isGoaliePosition(position) || NHL_GOALIE_NAMES.has(name);
    if (stat === "Saves") return goalie;
    return !goalie;
  }
  if (league === "mlb") {
    if (!position) return !rosterSize;
    const pitcher = isPitcherPosition(position);
    if (MLB_PITCHING_TRENDS.has(stat)) return pitcher;
    return !pitcher;
  }
  if (league === "nfl") return nflTrendPositionAllowed(stat, position);
  return true;
}

function formatTrendLabel(statKey) {
  return statKey || "Trend";
}

function createTrendCard(player) {
  return trendCardShell(
    playerProfileLink("mlb", player),
    `${player["Team"] || "N/A"} • ${player["Stat Type"] || "Trend"}${tonightStatus(player["Team"])}`,
    player
  );
}

function populateTrendsPlayerFilter(selectId, rows, onChange) {
  const select = document.getElementById(selectId);
  if (!select) return;
  const players = [...new Set(
    rows.map((row) => String(row["Player Name"] || "").trim()).filter(Boolean)
  )];
  fillPlayerCombo(select, players, onChange, true);
}

function setTrendsFiltersDisabled(filterIds, isDisabled) {
  filterIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.disabled = isDisabled;
  });
}

function renderTrendsLockedState(container, summaryId, currentTier, leagueLabel, requiredTier = "All-Star") {
  renderFilterSummary(summaryId, [
    { label: "Tier", value: currentTier || "Rookie" }
  ]);

  container.innerHTML = `
    <div class="props-locked-box">
      <h3>${leagueLabel} Trends Locked</h3>
      <p>Your current plan is <strong>${currentTier || "Rookie"}</strong>.</p>
      <p>Upgrade to <strong>${requiredTier}</strong> or higher to unlock ${leagueLabel} trends.</p>
      <div style="margin-top: 16px;">
        <a
          href="pricing.html"
          class="btn btn-primary"
          data-upgrade-analytics="true"
          data-upgrade-feature="${leagueLabel.includes("Team") ? "team_trends" : "player_trends"}"
          data-upgrade-league="${leagueLabel.split(" ")[0]}"
          data-upgrade-required-tier="${requiredTier}"
        >View Plans</a>
      </div>
    </div>
  `;
}

function getTeamProfileParameters() {

  const params = new URLSearchParams(window.location.search);

  return {

    league: (params.get("league") || "").toLowerCase(),

    team: params.get("team") || ""

  };

}

async function initNBATrendsPage() {
  await updateSessionStatus();
  await renderNBATrends();
}

async function initNHLTrendsPage() {
  await updateSessionStatus();
  await renderNHLTrends();
}

async function renderMLBTopPlayerTrends() {
  await loadTonightStatuses("mlb");
  const container = document.getElementById("mlb-top-player-trends-container");
  if (!container) return;

  container.innerHTML = `
    <div class="empty-state">
      <h3>Loading Top MLB Player Trends...</h3>
    </div>
  `;

  try {
    const rows = await fetchLeagueTrends(MLB_TOP_PLAYER_TRENDS_CSV_URL);
    const topRows = rows.filter(row => row["Player Name"]).slice(0, 5);

    if (!topRows.length) {
      container.innerHTML = "";
      return;
    }

    container.innerHTML = trendBoardTable(topRows, { league: "mlb", kind: "player", ranked: true });
  } catch (error) {
    console.error("Top MLB player trends error:", error);
    container.innerHTML = "";
  }
}

async function renderMLBTopTeamTrends() {
  await loadTonightStatuses("mlb");
  const container = document.getElementById("mlb-top-team-trends-container");
  if (!container) return;

  container.innerHTML = `
    <div class="empty-state">
      <h3>Loading Top MLB Team Trends...</h3>
    </div>
  `;

  try {
    const rows = await fetchLeagueTrends(MLB_TOP_TEAM_TRENDS_CSV_URL);
    const topRows = rows.filter(row => row["Team"]).slice(0, 5);

    if (!topRows.length) {
      container.innerHTML = "";
      return;
    }

    container.innerHTML = trendBoardTable(topRows, { league: "mlb", kind: "team", ranked: true });
  } catch (error) {
    console.error("Top MLB team trends error:", error);
    container.innerHTML = "";
  }
}

function formatMLBTeamTrendLabel(statKey) {
  return statKey || "Trend";
}

function createMLBTeamTrendCard(teamRow) {
  return trendCardShell(
    teamProfileLink("mlb", teamRow["Team"]),
    `${teamRow["Metric"] || "Trend"}${tonightStatus(teamRow["Team"])}`,
    teamRow,
    teamRatingTable(teamRow, [
      ["Offense", "Offensive Rating"],
      ["Pitching", "Pitching Rating"],
      ["Overall", "Overall Rating"],
      ["Tier", "Rating Tier"],
      ["League Rank", "League Rank"]
    ])
  );
}

function populateTeamFilter(selectId, rows, onChange) {
  const select = document.getElementById(selectId);
  if (!select) return;

  const currentValue = select.value || "All";

  const teams = [...new Set(
    rows
      .map((row) => (row["Team"] || "").trim())
      .filter(Boolean)
  )].sort((a, b) => a.localeCompare(b));

  populateSelectOptions(selectId, teams, "All Teams", currentValue);
  select.onchange = () => onChange();
}

async function renderMLBTeamTrends() {
  await loadTonightStatuses("mlb");
  const container = document.getElementById("mlb-team-trends-container");
  if (!container) return;

  updateTierDisplay("mlb-tier-display");

  container.innerHTML = `
    <div class="empty-state">
      <h3>Loading MLB Team Trends...</h3>
      <p>Please wait while recent team trend data is pulled in.</p>
    </div>
  `;

  try {
    const rows = await fetchLeagueTrends(MLB_TEAM_TRENDS_CSV_URL);
    updateLastUpdated("mlb-team-trends-last-updated");

    const renderPage = () => {
      const currentTier = CURRENT_USER_TIER || "Rookie";

      const filterIds = [
        "mlb-team-trends-team-filter",
        "mlb-team-trends-stat-filter",
        "mlb-team-trends-sort-filter"
      ];

      if (currentTier === "Rookie") {
        setTrendsFiltersDisabled(filterIds, true);
        renderTrendsLockedState(
          container,
          "mlb-team-trends-filter-summary",
          currentTier,
          "MLB Team",
          "Veteran"
        );
        return;
      }

      setTrendsFiltersDisabled(filterIds, false);

      if (rows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No MLB team trends available right now. Please check back once MLB team trend data is available.</p>
        `;
        return;
      }

      const selectedStat =
        document.getElementById("mlb-team-trends-stat-filter")?.value || "Runs For";

      const selectedSort =
        document.getElementById("mlb-team-trends-sort-filter")?.value || "desc";

      let filteredRows = rows
        .filter((row) => row["Team"])
        .filter((row) => row["Metric"] === selectedStat)
        .filter((row) => !Number.isNaN(Number(row["Last 5 Avg"])));

      populateTeamFilter("mlb-team-trends-team-filter", filteredRows, renderPage);

      const selectedTeam =
        document.getElementById("mlb-team-trends-team-filter")?.value || "All";

      if (selectedTeam !== "All") {
        filteredRows = filteredRows.filter(
          (row) => (row["Team"] || "").trim() === selectedTeam
        );
      }

      filteredRows.sort((a, b) => {
        const aVal = Number(a["Trend Score"]);
        const bVal = Number(b["Trend Score"]);
        return selectedSort === "asc" ? aVal - bVal : bVal - aVal;
      });

      renderFilterSummary("mlb-team-trends-filter-summary", [
        { label: "Team", value: selectedTeam },
        { label: "Trend", value: formatMLBTeamTrendLabel(selectedStat) },
        { label: "Sort", value: selectedSort === "asc" ? "Weakest Trend First" : "Strongest Trend First" },
        { label: "Tier", value: currentTier }
      ]);

      if (filteredRows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No MLB team trends found for this filter. Try changing the team, trend category, or sort order.</p>
        `;
        return;
      }

      container.innerHTML = trendBoardTable(filteredRows, { league: "mlb", kind: "team" });
    };

    bindSelectChange("mlb-team-trends-stat-filter", renderPage);
    bindSelectChange("mlb-team-trends-sort-filter", renderPage);

    bindButton("mlb-team-trends-reset-filters", () => {
      resetSelectToAll("mlb-team-trends-team-filter");
      resetSelectToValue("mlb-team-trends-stat-filter", "Runs For");
      resetSelectToValue("mlb-team-trends-sort-filter", "desc");
      renderPage();
    });

    renderPage();
  } catch (error) {
    console.error("MLB team trends render error:", error);

    container.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load MLB Team Trends Right Now.</h3>
        <p>Please check your published MLB Team Trends CSV.</p>
      </div>
    `;
  }
}

async function initMLBTeamTrendsPage() {
  await updateSessionStatus();

  await Promise.all([
    renderMLBTeamTrends(),
    renderMLBTopTeamTrends()
  ]);
}

async function renderMLBTrends() {
  await loadTonightStatuses("mlb");
  const container = document.getElementById("mlb-trends-container");
  if (!container) return;

  updateTierDisplay("mlb-tier-display");

  const currentTier = CURRENT_USER_TIER || "Rookie";
  const currentRules = TIER_RULES[currentTier] || TIER_RULES.Rookie;

  const filterIds = [
    "mlb-trends-stat-filter",
    "mlb-trends-sort-filter",
    "mlb-trends-player-filter"
  ];

  if (!currentRules.showPlayerProps) {
    setTrendsFiltersDisabled(filterIds, true);
    renderTrendsLockedState(
      container,
      "mlb-trends-filter-summary",
      currentTier,
      "MLB Player"
    );
    return;
  }

  container.innerHTML = `
    <div class="empty-state">
      <h3>Loading MLB Trends...</h3>
      <p>Please wait while recent trend data is pulled in.</p>
    </div>
  `;

  try {
    const rows = await fetchLeagueTrends(MLB_TRENDS_CSV_URL);
    const roster = await rosterPositionMap("mlb");
    updateLastUpdated("mlb-trends-last-updated");

    const renderPage = () => {
      const currentTier = CURRENT_USER_TIER || "Rookie";
      const currentRules = TIER_RULES[currentTier] || TIER_RULES.Rookie;

      const filterIds = [
        "mlb-trends-stat-filter",
        "mlb-trends-sort-filter",
        "mlb-trends-player-filter"
      ];

      if (!currentRules.showPlayerProps) {
        setTrendsFiltersDisabled(filterIds, true);
        renderTrendsLockedState(
          container,
          "mlb-trends-filter-summary",
          currentTier,
          "MLB Player"
        );
        return;
      }

      setTrendsFiltersDisabled(filterIds, false);

      if (rows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No MLB player trends available right now. Please check back once MLB trend data is available.</p>
        `;
        return;
      }

      const selectedStat =
        document.getElementById("mlb-trends-stat-filter")?.value || "Hits";

      const selectedSort =
        document.getElementById("mlb-trends-sort-filter")?.value || "desc";

      let filteredRows = rows
        .filter((row) => row["Player Name"])
        .filter((row) => row["Stat Type"] === selectedStat)
        .filter((row) => trendRowAllowed("mlb", selectedStat, trendPlayerPosition(roster, row), row, roster.size))
        .filter((row) => !Number.isNaN(Number(row["Last 5 Avg"])));

      populateTrendsPlayerFilter("mlb-trends-player-filter", filteredRows, renderPage);

      const selectedPlayer =
        document.getElementById("mlb-trends-player-filter")?.value || "All";
      const typedPlayer = (document.getElementById("mlb-trends-player-filter-search")?.value || "").trim().toLowerCase();

      if (selectedPlayer !== "All") {
        filteredRows = filteredRows.filter(
          (row) => (row["Player Name"] || "").trim() === selectedPlayer
        );
      } else if (typedPlayer) {
        filteredRows = filteredRows.filter(
          (row) => String(row["Player Name"] || "").toLowerCase().includes(typedPlayer)
        );
      }

      filteredRows.sort((a, b) => {
        const aVal = Number(a["Trend Score"]);
        const bVal = Number(b["Trend Score"]);
        return selectedSort === "asc" ? aVal - bVal : bVal - aVal;
      });

      renderFilterSummary("mlb-trends-filter-summary", [
        { label: "Trend", value: formatTrendLabel(selectedStat) },
        { label: "Player", value: selectedPlayer },
        { label: "Sort", value: selectedSort === "asc" ? "Weakest Trend First" : "Strongest Trend First" },
        { label: "Tier", value: currentTier }
      ]);

      if (filteredRows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No MLB trends found for this filter. Try changing the trend category, player, or sort order.</p>
        `;
        return;
      }

      container.innerHTML = trendBoardTable(filteredRows, { league: "mlb", kind: "player" });
    };

    bindSelectChange("mlb-trends-stat-filter", renderPage);
    bindSelectChange("mlb-trends-sort-filter", renderPage);

    bindButton("mlb-trends-reset-filters", () => {
      resetSelectToValue("mlb-trends-stat-filter", "Hits");
      resetSelectToValue("mlb-trends-sort-filter", "desc");
      resetSelectToAll("mlb-trends-player-filter");
      renderPage();
    });

    renderPage();
  } catch (error) {
    console.error("MLB trends render error:", error);

    container.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load MLB Trends Right Now.</h3>
        <p>Please check your published MLB Player Trends CSV.</p>
      </div>
    `;
  }
}

async function initMLBTrendsPage() {
  await updateSessionStatus();

  await Promise.all([
    renderMLBTrends(),
    renderMLBTopPlayerTrends()
  ]);
}

function formatNFLTrendLabel(statKey) {
  return statKey || "Trend";
}

function createNFLTrendCard(player) {
  return trendCardShell(
    playerProfileLink("nfl", player),
    `${player["Team"] || "N/A"} • ${formatNFLTrendLabel(player["Stat Type"])}${tonightStatus(player["Team"])}`,
    player
  );
}

async function renderNFLTrends() {
  await loadTonightStatuses("nfl");
  const container =
    document.getElementById("nfl-trends-container");

  if (!container) return;

  const currentTier =
    CURRENT_USER_TIER || "Rookie";

  const currentRules =
    TIER_RULES[currentTier] ||
    TIER_RULES.Rookie;

  const filterIds = [
    "nfl-trends-player-filter",
    "nfl-trends-stat-filter",
    "nfl-trends-sort-filter"
  ];

  if (!currentRules.showPlayerProps) {
    setTrendsFiltersDisabled(
      filterIds,
      true
    );

    renderTrendsLockedState(
      container,
      "nfl-trends-filter-summary",
      currentTier,
      "NFL Player"
    );

    return;
  }

  try {
    const rows =
      await fetchLeagueTrends(NFL_TRENDS_CSV_URL);
    const roster = await rosterPositionMap("nfl");

    updateLastUpdated(
      "nfl-trends-last-updated"
    );

    const renderPage = () => {
      const currentTier =
        CURRENT_USER_TIER || "Rookie";

      const currentRules =
        TIER_RULES[currentTier] ||
        TIER_RULES.Rookie;

      const filterIds = [
        "nfl-trends-player-filter",
        "nfl-trends-stat-filter",
        "nfl-trends-sort-filter"
      ];

      if (!currentRules.showPlayerProps) {
        setTrendsFiltersDisabled(
          filterIds,
          true
        );

        renderTrendsLockedState(
          container,
          "nfl-trends-filter-summary",
          currentTier,
          "NFL Player"
        );

        return;
      }

      setTrendsFiltersDisabled(
        filterIds,
        false
      );

      if (rows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No NFL player trends available right now. Please check back once NFL trend data is available.</p>
        `;
        return;
      }

      const selectedStat =
        document.getElementById(
          "nfl-trends-stat-filter"
        )?.value || "Passing Yards";

      const selectedSort =
        document.getElementById(
          "nfl-trends-sort-filter"
        )?.value || "desc";

      let filteredRows = rows
        .filter((row) => row["Player Name"])
        .filter(
          (row) =>
            row["Stat Type"] === selectedStat
        )
        .filter((row) => trendRowAllowed("nfl", selectedStat, trendPlayerPosition(roster, row), row, roster.size))
        .filter(
          (row) =>
            !Number.isNaN(
              Number(row["Last 5 Avg"])
            )
        );

      populateTrendsPlayerFilter(
        "nfl-trends-player-filter",
        filteredRows,
        renderPage
      );

      const selectedPlayer =
        document.getElementById(
          "nfl-trends-player-filter"
        )?.value || "All";
      const typedPlayer = (document.getElementById("nfl-trends-player-filter-search")?.value || "").trim().toLowerCase();

      if (selectedPlayer !== "All") {
        filteredRows =
          filteredRows.filter(
            (row) =>
              String(
                row["Player Name"] || ""
              ).trim() === selectedPlayer
          );
      } else if (typedPlayer) {
        filteredRows = filteredRows.filter(
          (row) => String(row["Player Name"] || "").toLowerCase().includes(typedPlayer)
        );
      }

      filteredRows.sort((a, b) => {
        const aValue = Number(a["Trend Score"]);
        const bValue = Number(b["Trend Score"]);

        return selectedSort === "asc"
          ? aValue - bValue
          : bValue - aValue;
      });

      renderFilterSummary(
        "nfl-trends-filter-summary",
        [
          {
            label: "Trend",
            value: selectedStat
          },
          {
            label: "Player",
            value: selectedPlayer
          },
          {
            label: "Sort",
            value:
              selectedSort === "asc"
                ? "Weakest Trend First"
                : "Strongest Trend First"
          },
          {
            label: "Tier",
            value: currentTier
          }
        ]
      );

      if (!filteredRows.length) {
        container.innerHTML = `
          <p class="player-directory-message">No NFL player trends found. Try changing the player, trend category, or sort order.</p>
        `;

        return;
      }

      container.innerHTML = trendBoardTable(filteredRows, { league: "nfl", kind: "player" });
    };

    bindSelectChange(
      "nfl-trends-stat-filter",
      renderPage
    );

    bindSelectChange(
      "nfl-trends-sort-filter",
      renderPage
    );

    bindButton(
      "nfl-trends-reset-filters",
      () => {
        resetSelectToAll(
          "nfl-trends-player-filter"
        );

        resetSelectToValue(
          "nfl-trends-stat-filter",
          "Passing Yards"
        );

        resetSelectToValue(
          "nfl-trends-sort-filter",
          "desc"
        );

        renderPage();
      }
    );

    renderPage();
  } catch (error) {
    console.error(
      "NFL trends render error:",
      error
    );

    container.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load NFL Player Trends Right Now.</h3>
        <p>
          Please try again in a moment or check your data source.
        </p>
      </div>
    `;
  }
}

async function initNFLTrendsPage() {
  await updateSessionStatus();
  await renderNFLTrends();
}

function formatNFLTeamTrendLabel(statKey) {
  return statKey || "Trend";
}

function createNFLTeamTrendCard(teamRow) {
  return trendCardShell(
    teamProfileLink("nfl", teamRow["Team"]),
    `${formatNFLTeamTrendLabel(teamRow["Metric"])}${tonightStatus(teamRow["Team"])}`,
    teamRow,
    teamRatingTable(teamRow, [
      ["Offense", "Offensive Rating"],
      ["Defense", "Defensive Rating"],
      ["Overall", "Overall Rating"],
      ["Tier", "Rating Tier"],
      ["League Rank", "League Rank"]
    ])
  );
}

async function renderNFLTeamTrends() {
  await loadTonightStatuses("nfl");
  const container =
    document.getElementById(
      "nfl-team-trends-container"
    );

  if (!container) return;

  try {
    const rows =
      await fetchLeagueTrends(
        NFL_TEAM_TRENDS_CSV_URL
      );

    updateLastUpdated(
      "nfl-team-trends-last-updated"
    );

    const renderPage = () => {
      const currentTier =
        CURRENT_USER_TIER || "Rookie";

      const filterIds = [
        "nfl-team-trends-team-filter",
        "nfl-team-trends-stat-filter",
        "nfl-team-trends-sort-filter"
      ];

      if (currentTier === "Rookie") {
        setTrendsFiltersDisabled(
          filterIds,
          true
        );

        renderTrendsLockedState(
          container,
          "nfl-team-trends-filter-summary",
          currentTier,
          "NFL Team",
          "Veteran"
        );

        return;
      }

      setTrendsFiltersDisabled(
        filterIds,
        false
      );

      if (rows.length === 0) {
        container.innerHTML = `
          <p class="player-directory-message">No NFL team trends available right now. Please check back once NFL team trend data is available.</p>
        `;
        return;
      }

      const selectedStat =
        document.getElementById(
          "nfl-team-trends-stat-filter"
        )?.value || "Points For";

      const selectedSort =
        document.getElementById(
          "nfl-team-trends-sort-filter"
        )?.value || "desc";

      let filteredRows = rows
        .filter((row) => row["Team"])
        .filter(
          (row) =>
            row["Metric"] === selectedStat
        )
        .filter(
          (row) =>
            !Number.isNaN(
              Number(row["Last 5 Avg"])
            )
        );

      populateTeamFilter(
        "nfl-team-trends-team-filter",
        filteredRows,
        renderPage
      );

      const selectedTeam =
        document.getElementById(
          "nfl-team-trends-team-filter"
        )?.value || "All";

      if (selectedTeam !== "All") {
        filteredRows =
          filteredRows.filter(
            (row) =>
              String(
                row["Team"] || ""
              ).trim() === selectedTeam
          );
      }

      filteredRows.sort((a, b) => {
        const aValue = Number(a["Trend Score"]);
        const bValue = Number(b["Trend Score"]);

        return selectedSort === "asc"
          ? aValue - bValue
          : bValue - aValue;
      });

      renderFilterSummary(
        "nfl-team-trends-filter-summary",
        [
          {
            label: "Team",
            value: selectedTeam
          },
          {
            label: "Trend",
            value: selectedStat
          },
          {
            label: "Sort",
            value:
              selectedSort === "asc"
                ? "Weakest Trend First"
                : "Strongest Trend First"
          },
          {
            label: "Tier",
            value: currentTier
          }
        ]
      );

      if (!filteredRows.length) {
        container.innerHTML = `
          <p class="player-directory-message">No NFL team trends found. Try changing the team, trend category, or sort order.</p>
        `;

        return;
      }

      container.innerHTML = trendBoardTable(filteredRows, { league: "nfl", kind: "team" });
    };

    bindSelectChange(
      "nfl-team-trends-stat-filter",
      renderPage
    );

    bindSelectChange(
      "nfl-team-trends-sort-filter",
      renderPage
    );

    bindButton(
      "nfl-team-trends-reset-filters",
      () => {
        resetSelectToAll(
          "nfl-team-trends-team-filter"
        );

        resetSelectToValue(
          "nfl-team-trends-stat-filter",
          "Points For"
        );

        resetSelectToValue(
          "nfl-team-trends-sort-filter",
          "desc"
        );

        renderPage();
      }
    );

    renderPage();
  } catch (error) {
    console.error(
      "NFL team trends render error:",
      error
    );

    container.innerHTML = `
      <div class="empty-state">
        <h3>
          Unable to Load NFL Team Trends Right Now.
        </h3>
        <p>
          Please check your published NFL Team Trends CSV.
        </p>
      </div>
    `;
  }
}

async function initNFLTeamTrendsPage() {
  await updateSessionStatus();
  await renderNFLTeamTrends();
}

function renderNBABets() { return renderOddsPage("nba"); }
function renderNHLBets() { return renderOddsPage("nhl"); }
function renderMLBBets() { return renderOddsPage("mlb"); }
function renderNFLBets() { return renderOddsPage("nfl"); }

function renderNBAProps() { return renderPropsPage("nba"); }
function renderNHLProps() { return renderPropsPage("nhl"); }
function renderMLBProps() { return renderPropsPage("mlb"); }
function renderNFLProps() { return renderPropsPage("nfl"); }

async function initNBABetsPage() {
  await updateSessionStatus();
  await renderNBABets();
}

async function initNHLBetsPage() {
  await updateSessionStatus();
  await renderNHLBets();
}

async function initMLBBetsPage() {
  await updateSessionStatus();
  await renderMLBBets();
}

async function initNFLBetsPage() {
  await updateSessionStatus();
  await renderNFLBets();
}

async function initNBAPropsPage() {
  await updateSessionStatus();
  await renderNBAProps();
}

async function initNHLPropsPage() {
  await updateSessionStatus();
  await renderNHLProps();
}

async function initMLBPropsPage() {
  await updateSessionStatus();
  await renderMLBProps();
}

async function initNFLPropsPage() {
  await updateSessionStatus();
  await renderNFLProps();
}

document.addEventListener("DOMContentLoaded", () => {
  updateNavAuthState();
  initAuthPage();

  document.addEventListener("click", (event) => {
    const upgradeLink = event.target.closest(
      '[data-upgrade-analytics="true"]'
    );

    if (!upgradeLink) return;

    const feature = upgradeLink.dataset.upgradeFeature;
    const league = upgradeLink.dataset.upgradeLeague;
    const requiredTier = upgradeLink.dataset.upgradeRequiredTier;

    if (!feature || !requiredTier) return;

    const props = {
      feature,
      required_tier: requiredTier
    };

    if (league) {
      props.league = league;
    }

    if (typeof plausible === "function") {
      plausible("Upgrade CTA Clicked", {
        props
      });
    }
  });
});

function createTeamTrendCard(trend) {

  return `

<div
  class="team-trend-card"
  data-metric="${trend.Metric}"
>

  <h4>${trend["Metric"]}</h4>

  <div class="team-trend-grid">

    <div>
      <strong>Last 5 Avg</strong><br>
      ${formatTrendAvg(trend["Last 5 Avg"]) || "N/A"}
    </div>

    <div>
      <strong>Season Avg</strong><br>
      ${formatTrendAvg(trend["Season Avg"]) || "N/A"}
    </div>

    <div>
      <strong>Above Season</strong><br>
      ${trend["Above Season %"]}%
    </div>

    <div>
      <strong>Trend Strength</strong><br>
      ${trend["Trend Strength"]}
    </div>

    <div>
      <strong>Risk Tier</strong><br>
      ${trend["Risk Tier"]}
    </div>

    <div>
      <strong>Hit Rate</strong><br>
      ${trend["Hit Rate Last 5"]}
    </div>

    <div>
      <strong>Direction</strong><br>
      ${trend["Trend Direction"] || "N/A"}
    </div>

    <div>
      <strong>Trend Score</strong><br>
      ${formatTrendScore(trend["Trend Score"])}
    </div>

  </div>

  <div class="team-trend-note">
    ${trend["Trend Note"]}
  </div>

</div>

`;

}

function buildTeamModelEdge(teamStats, teamTrends) {

  const offenseMetrics = [
    "Points For",
    "Passing Yards",
    "Rushing Yards"
  ];

  const defenseMetrics = [
    "Points Allowed",
    "Turnovers",
    "Sacks"
  ];

  const offense =
    teamTrends.filter(t =>
      offenseMetrics.includes(t["Metric"])
    );

  const defense =
    teamTrends.filter(t =>
      defenseMetrics.includes(t["Metric"])
    );

  return {

    offenseScore: offense.length,

    defenseScore: defense.length,

    momentum:
      offense.filter(t =>
        t["Trend Direction"] === "Improving"
      ).length -

      defense.filter(t =>
        t["Trend Direction"] === "Declining"
      ).length

  };

}

function renderModelEdge(trend) {

  const container =
    document.getElementById(
      "team-model-edge-content"
    );

  if (!container) return;

  container.innerHTML = `

<div class="team-model-card">

<h3>

Sportacular Edge

<span class="edge-metric">

${trend["Metric"]}

</span>

</h3>

<div class="team-stat-grid">

<div class="team-stat-card">

<strong>Trend Strength</strong><br>

${trend["Trend Strength"]}

</div>

<div class="team-stat-card">

<strong>Risk Tier</strong><br>

${trend["Risk Tier"]}

</div>

<div class="team-stat-card">

<strong>Hit Rate</strong><br>

${trend["Hit Rate Last 5"]}

</div>

<div class="team-stat-card">

<strong>Last 5 Avg</strong><br>

${formatTrendAvg(trend["Last 5 Avg"]) || "N/A"}

</div>

<div class="team-stat-card">

<strong>Season Avg</strong><br>

${formatTrendAvg(trend["Season Avg"]) || "N/A"}

</div>

<div class="team-stat-card">

<strong>Above Season</strong><br>

${trend["Above Season %"]}%

</div>

</div>

<div class="team-model-note">

${trend["Trend Note"]}

</div>

`;

}

function initializeTrendCardInteractions() {

  const cards =
    document.querySelectorAll(".team-trend-card");

  cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

      const metric =
        card.dataset.metric;

      updateModelEdge(metric);

      highlightTrendCard(card);

    });

    card.addEventListener("click", () => {

      const metric =
        card.dataset.metric;

      updateModelEdge(metric);

      highlightTrendCard(card);

    });

  });

}

function highlightTrendCard(activeCard) {

  document
    .querySelectorAll(".team-trend-card")
    .forEach(card => {

      card.classList.remove("active");

    });

  activeCard.classList.add("active");

}

function updateTeamProfileSEO(
  league,
  team
) {

  const normalizedLeague =
    (league || "").toLowerCase();

  const teamName =
    decodeURIComponent(team || "");

  const routeByLeague = {
    nba: "/nba-team.html",
    nhl: "/nhl-team.html",
    mlb: "/mlb-team.html",
    nfl: "/nfl-team.html"
  };

  const route =
    routeByLeague[normalizedLeague];

  if (
    !route ||
    !teamName
  ) {
    return;
  }

  const leagueLabel =
    normalizedLeague.toUpperCase();

  const canonicalUrl =
    new URL(
      route,
      window.location.origin
    );

  canonicalUrl.searchParams.set(
    "league",
    normalizedLeague
  );

  canonicalUrl.searchParams.set(
    "team",
    teamName
  );

  document.title =
    `${teamName} ${leagueLabel} Team Profile | Sportacular Analytics`;

  let description =
    document.querySelector(
      'meta[name="description"]'
    );

  if (!description) {

    description =
      document.createElement("meta");

    description.setAttribute(
      "name",
      "description"
    );

    document.head.appendChild(
      description
    );

  }

  description.setAttribute(
    "content",
    `Explore the ${teamName} ${leagueLabel} team profile with team statistics, trends, game logs, and Sportacular analytics.`
  );

  let canonical =
    document.querySelector(
      'link[rel="canonical"]'
    );

  if (!canonical) {

    canonical =
      document.createElement("link");

    canonical.setAttribute(
      "rel",
      "canonical"
    );

    document.head.appendChild(
      canonical
    );

  }

  canonical.setAttribute(
    "href",
    canonicalUrl.href
  );

  const pageTitle =
    document.title;

  const pageDescription =
    description.getAttribute("content");

  const socialImage =
    `${window.location.origin}/social-share.png`;

  const setMeta = (
    selector,
    attributeName,
    attributeValue,
    content
  ) => {

    let meta =
      document.querySelector(
        selector
      );

    if (!meta) {

      meta =
        document.createElement("meta");

      meta.setAttribute(
        attributeName,
        attributeValue
      );

      document.head.appendChild(
        meta
      );

    }

    meta.setAttribute(
      "content",
      content
    );

  };

  setMeta(
    'meta[property="og:type"]',
    "property",
    "og:type",
    "website"
  );

  setMeta(
    'meta[property="og:site_name"]',
    "property",
    "og:site_name",
    "Sportacular Analytics"
  );

  setMeta(
    'meta[property="og:title"]',
    "property",
    "og:title",
    pageTitle
  );

  setMeta(
    'meta[property="og:description"]',
    "property",
    "og:description",
    pageDescription
  );

  setMeta(
    'meta[property="og:url"]',
    "property",
    "og:url",
    canonicalUrl.href
  );

  setMeta(
    'meta[property="og:image"]',
    "property",
    "og:image",
    socialImage
  );

  setMeta(
    'meta[property="og:image:width"]',
    "property",
    "og:image:width",
    "1200"
  );

  setMeta(
    'meta[property="og:image:height"]',
    "property",
    "og:image:height",
    "630"
  );

  setMeta(
    'meta[property="og:image:alt"]',
    "property",
    "og:image:alt",
    "Sportacular Analytics sports analytics platform"
  );

  setMeta(
    'meta[name="twitter:card"]',
    "name",
    "twitter:card",
    "summary_large_image"
  );

  setMeta(
    'meta[name="twitter:title"]',
    "name",
    "twitter:title",
    pageTitle
  );

  setMeta(
    'meta[name="twitter:description"]',
    "name",
    "twitter:description",
    pageDescription
  );

  setMeta(
    'meta[name="twitter:image"]',
    "name",
    "twitter:image",
    socialImage
  );

  setMeta(
    'meta[name="twitter:image:alt"]',
    "name",
    "twitter:image:alt",
    "Sportacular Analytics sports analytics platform"
  );

}

function slateOddsText(value) {
  return String(value ?? "")
    .replace(/&/g, "&" + "amp;")
    .replace(/</g, "&" + "lt;")
    .replace(/>/g, "&" + "gt;");
}

async function slateOddsMarkup(league, teamName, subject) {
  const urls = { nba: NBA_CSV_URL, nhl: NHL_CSV_URL, mlb: MLB_CSV_URL, nfl: NFL_CSV_URL };
  const noun = subject === "player" ? "player" : "team";
  const games = await fetchLeagueGames(urls[league]);
  const name = String(teamName || "").trim().toLowerCase();
  const teamGames = games.filter((game) =>
    String(game.awayTeam || "").trim().toLowerCase() === name ||
    String(game.homeTeam || "").trim().toLowerCase() === name
  );
  if (!teamGames.length) {
    return `<p class="player-directory-message">This ${noun} does not have an open game on the current slate.</p>`;
  }

  const rows = teamGames.flatMap((game) => (game.rankings || []).flatMap((rank) => {
    const side = String(rank.side || "").trim();
    if (!side || side.toLowerCase() === "no play") return [];
    let line = "—";
    let odds = "N/A";
    let sideLabel = side;
    if (rank.market === "Total") {
      line = formatLineValue(game.totalValue);
      odds = formatAmericanOdds(side === "Under" ? game.totalUnderOdds : game.totalOverOdds);
    } else if (rank.market === "Spread") {
      const away = side === "Away";
      line = formatLineValue(away ? game.spreadAwayValue : game.spreadHomeValue);
      odds = formatAmericanOdds(away ? game.spreadAwayOdds : game.spreadHomeOdds);
      sideLabel = away ? game.awayTeam : game.homeTeam;
    } else if (rank.market === "Moneyline") {
      const away = side === "Away";
      odds = formatAmericanOdds(away ? game.moneylineAwayOdds : game.moneylineHomeOdds);
      sideLabel = away ? game.awayTeam : game.homeTeam;
    }
    return [{
      game,
      rank,
      market: rank.market,
      side: sideLabel,
      line,
      odds,
      score: rank.sportacularScore,
      book: game.vendor
    }];
  })).sort((a, b) => (b.score ?? -1) - (a.score ?? -1));

  if (!rows.length) {
    return `<p class="player-directory-message">Odds are posted, but none of them are a Sportacular play.</p>`;
  }

  return `
    <div class="odds-table-wrap pin-last-col">
      <table class="odds-table">
        <thead>
          <tr>
            <th>Market</th>
            <th>Side</th>
            <th>Line</th>
            <th>Odds</th>
            <th>Score</th>
            <th>Book</th>
            <th>Add</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((row) => `
            <tr>
              <td>${slateOddsText(row.market)}</td>
              <td>${slateOddsText(row.side)}</td>
              <td>${slateOddsText(row.line)}</td>
              <td>${slateOddsText(row.odds)}</td>
              <td>${formatSportacularScore(row.score)}</td>
              <td>${slateOddsText(displayBook(row.book))}</td>
              <td>${gameHasStarted(row.game.scheduleStatus) ? "" : parlayAddLink(parlayOddsHref(row.game, row.rank, league))}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

async function renderTeamSlateOdds(league, teamName) {
  const header = document.getElementById("team-header");
  const guide = document.getElementById("team-profile-guide")?.closest("section");
  const anchor = guide || header;
  if (!anchor || document.getElementById("team-slate-odds")) return;
  const section = document.createElement("section");
  section.id = "team-slate-odds";
  section.className = "team-section";
  section.innerHTML = `
    <div class="container">
      <h2>Slate Game Odds</h2>
      <div id="team-slate-odds-content"><p class="player-directory-message">Loading slate odds.</p></div>
    </div>
  `;
  anchor.insertAdjacentElement("afterend", section);
  const content = document.getElementById("team-slate-odds-content");
  try {
    content.innerHTML = await slateOddsMarkup(league, teamName, "team");
  } catch (error) {
    console.error("Team slate odds failed:", error);
    content.innerHTML = `<p class="player-directory-message">Unable to load slate odds right now.</p>`;
  }
}

async function renderPlayerSlateOdds(league, teamName) {
  const hero = document.querySelector(".player-hero");
  if (!hero || document.getElementById("player-slate-odds") || !teamName) return;
  const section = document.createElement("section");
  section.id = "player-slate-odds";
  section.className = "team-section";
  section.innerHTML = `
    <div class="container">
      <h2>Slate Game Odds</h2>
      <div id="player-slate-odds-content"><p class="player-directory-message">Loading slate odds.</p></div>
    </div>
  `;
  hero.insertAdjacentElement("afterend", section);
  const content = document.getElementById("player-slate-odds-content");
  try {
    content.innerHTML = await slateOddsMarkup(league, teamName, "player");
  } catch (error) {
    console.error("Player slate odds failed:", error);
    content.innerHTML = `<p class="player-directory-message">Unable to load slate odds right now.</p>`;
  }
}

function profileEdgePercent(value) {
  let number = Number(value);
  if (!Number.isFinite(number)) return "—";
  if (Math.abs(number) > 1 && Math.abs(number) <= 100) number = number / 100;
  if (Math.abs(number) > 100) return "—";
  return number > 0 ? `+${number.toFixed(2)}` : number.toFixed(2);
}

async function renderTeamSlateProps(league, teamName) {
  const anchor = document.getElementById("team-slate-odds") || document.getElementById("team-profile-guide")?.closest("section") || document.getElementById("team-header");
  if (!anchor || document.getElementById("team-slate-props")) return;
  const section = document.createElement("section");
  section.id = "team-slate-props";
  section.className = "team-section";
  section.innerHTML = `
    <div class="container">
      <h2>All Player Props</h2>
      <div id="team-slate-props-content"><p class="player-directory-message">Loading player props.</p></div>
    </div>
  `;
  anchor.insertAdjacentElement("afterend", section);
  const content = document.getElementById("team-slate-props-content");
  const name = String(teamName || "").trim().toLowerCase();
  try {
    const props = await fetchHomepageProps(league);
    const rows = props
      .filter((prop) =>
        String(prop.awayTeam || "").trim().toLowerCase() === name ||
        String(prop.homeTeam || "").trim().toLowerCase() === name
      )
      .sort((a, b) => (b.sportacularScore ?? -1) - (a.sportacularScore ?? -1));
    if (!rows.length) {
      const urls = { nba: NBA_CSV_URL, nhl: NHL_CSV_URL, mlb: MLB_CSV_URL, nfl: NFL_CSV_URL };
      const games = await fetchLeagueGames(urls[league]).catch(() => []);
      const hasGame = games.some((game) =>
        String(game.awayTeam || "").trim().toLowerCase() === name ||
        String(game.homeTeam || "").trim().toLowerCase() === name
      );
      content.innerHTML = `<p class="player-directory-message">${hasGame
        ? "Props are posted, but none of them are an Over or Under play."
        : "This team does not have an open game on the current slate."}</p>`;
      return;
    }
    content.innerHTML = `
      <div class="odds-table-wrap pin-last-col">
        <table class="odds-table">
          <thead>
            <tr>
              <th>Player</th>
              <th>Prop</th>
              <th>Side</th>
              <th>Line</th>
              <th>Odds</th>
              <th>Score</th>
              <th>EV</th>
              <th>Book</th>
              <th>Add</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((prop) => {
              const playerName = getPropFullName(prop) || "Player";
              const playerCell = prop.playerId
                ? `<a class="player-link" href="player.html?league=${encodeURIComponent(league)}&id=${encodeURIComponent(prop.playerId)}">${slateOddsText(playerName)}</a>`
                : slateOddsText(playerName);
              const score = Number.isFinite(Number(prop.sportacularScore))
                ? Number(prop.sportacularScore).toFixed(2)
                : "—";
              const add = gameHasStarted(prop.scheduleStatus)
                ? ""
                : parlayAddLink(parlayPropHref(prop, league, playerName));
              return `
                <tr>
                  <td>${playerCell}</td>
                  <td>${slateOddsText(formatPropTypeLabel(prop.propType))}</td>
                  <td>${slateOddsText(prop.bestSide || prop.betType || "—")}</td>
                  <td>${slateOddsText(formatLineValue(prop.lineValue))}</td>
                  <td>${slateOddsText(formatAmericanOdds(prop.genericOdds))}</td>
                  <td>${score}</td>
                  <td>${profileEdgePercent(prop.sportacularEdge)}</td>
                  <td>${slateOddsText(displayBook(prop.vendor))}</td>
                  <td>${add}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  } catch (error) {
    console.error("Team slate props failed:", error);
    content.innerHTML = `<p class="player-directory-message">Unable to load player props right now.</p>`;
  }
}

function renderTeamIdentity(league, teamName, tonight) {
  const slot = document.getElementById("team-identity");
  if (!slot || typeof profileSummaryTable !== "function") return;
  const text = typeof slateOddsText === "function" ? slateOddsText : (value) => String(value ?? "");
  if (!league || !teamName) {
    slot.innerHTML = profileSummaryTable([["League", "Please choose a team."]]);
    return;
  }
  const oddsLabel = league === "nfl" ? "Open Odds" : "Today's Odds";
  const propsLabel = league === "nfl" ? "Open Props" : "Today's Props";
  const rows = [
    ["League", text(league.toUpperCase())],
    ["Odds", `<a class="player-link" href="${league}-odds.html?team=${encodeURIComponent(teamName)}">${text(oddsLabel)}</a>`],
    ["Props", `<a class="player-link" href="${league}-props.html?team=${encodeURIComponent(teamName)}">${text(propsLabel)}</a>`]
  ];
  if (tonight) {
    const away = String(tonight["Away Team"] || "").trim();
    const home = String(tonight["Home Team"] || "").trim();
    const isAway = away.toLowerCase() === String(teamName).trim().toLowerCase();
    const opponent = isAway ? home : away;
    const kickoff = String(tonight.Kickoff || tonight["Start Time"] || tonight["Game Date"] || "").trim();
    const kickoffDate = /^\d{4}-\d{2}-\d{2}/.test(kickoff)
      ? kickoff.slice(0, 10)
      : (Number.isNaN(new Date(kickoff).getTime()) ? "" : new Intl.DateTimeFormat("en-CA", { timeZone: "America/Phoenix" }).format(new Date(kickoff)));
    const label = kickoffDate && kickoffDate !== getTodayDateString() ? "Next game" : "Tonight";
    rows.push([label, `${isAway ? "at" : "vs"} ${text(opponent)} · ${text(tonight.Status || "Scheduled")}`]);
  }
  slot.innerHTML = `<div class="team-identity">${profileSummaryTable(rows)}</div>`;
}

async function initTeamProfilePage() {

  console.log("Initializing Team Profile Page...");

  const { league, team } = getTeamProfileParameters();

  console.log("League:", league);
  console.log("Team:", team);

  if (!league || !team) {

    document.getElementById("team-name").textContent =
      "No Team Selected";

    renderTeamIdentity("", "");

    return;

  }

  updateTeamProfileSEO(
    league,
    team
  );

  renderTeamProfileGuide(league);

  document.getElementById("team-name").textContent =
    decodeURIComponent(team);

  const teamName = decodeURIComponent(team);
  const tonight = await teamTonight(league, teamName);
  renderTeamIdentity(league, teamName, tonight);

  await renderTeamSlateOdds(league, decodeURIComponent(team));
  await renderTeamSlateProps(league, decodeURIComponent(team));

  //-------------------------------------------------------
  // NEW CODE STARTS HERE
  //-------------------------------------------------------

  let stats = [];
  let seasonStatsLoadError = false;

  try {

    stats =
      await fetchTeamSeasonStats(league);

  } catch (error) {

    seasonStatsLoadError = true;

    console.error(
      "Team season stats load error:",
      error
    );

  }

  let trends = [];
  let teamTrendsLoadError = false;

  try {

    trends =
      await fetchTeamTrends(league);

  } catch (error) {

    teamTrendsLoadError = true;

    console.error(
      "Team trends load error:",
      error
    );

  }

  let teamGameLogs = [];
  let teamGameLogsLoadError = false;

  try {

    teamGameLogs =
      await fetchTeamGameLogs(league);

  } catch (error) {

    teamGameLogsLoadError = true;

    console.error(
      "Team game logs load error:",
      error
    );

  }

  console.log(
    "Team Game Logs:",
    teamGameLogs
  );

  const teamTrends = trends.filter(
    row => row.Team === decodeURIComponent(team)
  );

  CURRENT_TEAM_TRENDS = teamTrends;

  // =====================================================
  // MLB TEAM HERO RATINGS
  // =====================================================

  if (league === "mlb" && teamTrends.length) {

    const ratingRow = teamTrends[0];

    // -----------------------------------------------------
    // MLB OVERALL TEAM RANKING
    // -----------------------------------------------------

    const mlbTeamRatingsMap = new Map();

    trends.forEach(row => {

      const teamName =
        String(row["Team"] || "").trim();

      const overallRating =
        Number(row["Overall Rating"]);

      if (
        teamName &&
        !Number.isNaN(overallRating) &&
        !mlbTeamRatingsMap.has(teamName)
      ) {
        mlbTeamRatingsMap.set(
          teamName,
          overallRating
        );
      }

    });

    const mlbOverallRankings =
      [...mlbTeamRatingsMap.entries()]
        .map(([teamName, overallRating]) => ({
          teamName,
          overallRating
        }))
        .sort(
          (a, b) =>
            b.overallRating - a.overallRating
        );

    const currentTeamName =
      decodeURIComponent(team);

    const currentTeamRankIndex =
      mlbOverallRankings.findIndex(
        item =>
          item.teamName === currentTeamName
      );

    const overallLeagueRank =
      currentTeamRankIndex >= 0
        ? currentTeamRankIndex + 1
        : null;

    const overallRankScore =
      overallLeagueRank !== null &&
      mlbOverallRankings.length > 1
        ? (
            100 *
            (
              1 -
              (overallLeagueRank - 1) /
              (mlbOverallRankings.length - 1)
            )
          ).toFixed(1)
        : null;

    const setHeroValue = (id, value) => {

      const element =
        document.getElementById(id);

      if (!element) return;

      element.textContent =
        value !== undefined &&
        value !== null &&
        String(value).trim() !== ""
          ? value
          : "--";

    };

    setHeroValue(
      "league-rank",
      overallLeagueRank !== null
        ? `#${overallLeagueRank}`
        : "--"
    );

    setHeroValue(
      "rank-score",
      overallRankScore
    );


    setHeroValue(
      "offensive-rating",
      ratingRow["Offensive Rating"]
    );

    setHeroValue(
      "pitching-rating",
      ratingRow["Pitching Rating"]
    );

    setHeroValue(
      "overall-rating",
      ratingRow["Overall Rating"]
    );

    setHeroValue(
      "rating-tier",
      ratingRow["Rating Tier"]
    );

    setHeroValue(
      "rating-notes",
      ratingRow["Rating Notes"]
    );

    setHeroValue(
      "last-updated",
      ratingRow["Last Updated"]
    );

  }

  // =====================================================
  // NBA TEAM HERO RATINGS
  // =====================================================

  if (league === "nba" && teamTrends.length) {

    const ratingRow = teamTrends[0];

    // -----------------------------------------------------
    // NBA OVERALL TEAM RANKING
    // -----------------------------------------------------

    const nbaTeamRatingsMap = new Map();

    trends.forEach(row => {

      const teamName =
        String(row["Team"] || "").trim();

      const overallRating =
        Number(row["Overall Rating"]);

      if (
        teamName &&
        !Number.isNaN(overallRating) &&
        String(row["Overall Rating"] || "").trim() !== "" &&
        !nbaTeamRatingsMap.has(teamName)
      ) {

        nbaTeamRatingsMap.set(
          teamName,
          overallRating
        );

      }

    });

    const nbaOverallRankings =
      [...nbaTeamRatingsMap.entries()]
        .map(([teamName, overallRating]) => ({
          teamName,
          overallRating
        }))
        .sort(
          (a, b) =>
            b.overallRating - a.overallRating
        );

    const currentTeamName =
      decodeURIComponent(team);

    const currentTeamRankIndex =
      nbaOverallRankings.findIndex(
        item =>
          item.teamName === currentTeamName
      );

    const overallLeagueRank =
      currentTeamRankIndex >= 0
        ? currentTeamRankIndex + 1
        : null;

    const overallRankScore =
      overallLeagueRank !== null &&
      nbaOverallRankings.length > 1
        ? (
            100 *
            (
              1 -
              (overallLeagueRank - 1) /
              (nbaOverallRankings.length - 1)
            )
          ).toFixed(1)
        : null;

    const setHeroValue = (id, value) => {

      const element =
        document.getElementById(id);

      if (!element) return;

      element.textContent =
        value !== undefined &&
        value !== null &&
        String(value).trim() !== ""
          ? value
          : "--";

    };

    setHeroValue(
      "league-rank",
      overallLeagueRank !== null
        ? `#${overallLeagueRank}`
        : "--"
    );

    setHeroValue(
      "rank-score",
      overallRankScore
    );

    setHeroValue(
      "offensive-rating",
      ratingRow["Offensive Rating"]
    );

    setHeroValue(
      "defensive-rating",
      ratingRow["Defensive Rating"]
    );

    setHeroValue(
      "overall-rating",
      ratingRow["Overall Rating"]
    );

    setHeroValue(
      "rating-tier",
      ratingRow["Rating Tier"]
    );

    setHeroValue(
      "rating-notes",
      ratingRow["Rating Notes"]
    );

    setHeroValue(
      "last-updated",
      ratingRow["Last Updated"]
    );

  }

  // =====================================================
  // NHL TEAM HERO RATINGS
  // =====================================================

  if (league === "nhl" && teamTrends.length) {

    const ratingRow = teamTrends[0];

    // -----------------------------------------------------
    // NHL OVERALL TEAM RANKING
    // -----------------------------------------------------

    const nhlTeamRatingsMap = new Map();

    trends.forEach(row => {

      const teamName =
        String(row["Team"] || "").trim();

      const overallRating =
        Number(row["Overall Rating"]);

      if (
        teamName &&
        !Number.isNaN(overallRating) &&
        String(row["Overall Rating"] || "").trim() !== "" &&
        !nhlTeamRatingsMap.has(teamName)
      ) {

        nhlTeamRatingsMap.set(
          teamName,
          overallRating
        );

      }

    });

    const nhlOverallRankings =
      [...nhlTeamRatingsMap.entries()]
        .map(([teamName, overallRating]) => ({
          teamName,
          overallRating
        }))
        .sort(
          (a, b) =>
            b.overallRating - a.overallRating
        );

    const currentTeamName =
      decodeURIComponent(team);

    const currentTeamRankIndex =
      nhlOverallRankings.findIndex(
        item =>
          item.teamName === currentTeamName
      );

    const overallLeagueRank =
      currentTeamRankIndex >= 0
        ? currentTeamRankIndex + 1
        : null;

    const overallRankScore =
      overallLeagueRank !== null &&
      nhlOverallRankings.length > 1
        ? (
            100 *
            (
              1 -
              (overallLeagueRank - 1) /
              (nhlOverallRankings.length - 1)
            )
          ).toFixed(1)
        : null;

    const setHeroValue = (id, value) => {

      const element =
        document.getElementById(id);

      if (!element) return;

      element.textContent =
        value !== undefined &&
        value !== null &&
        String(value).trim() !== ""
          ? value
          : "--";

    };

    setHeroValue(
      "league-rank",
      overallLeagueRank !== null
        ? `#${overallLeagueRank}`
        : "--"
    );

    setHeroValue(
      "rank-score",
      overallRankScore
    );

    setHeroValue(
      "offensive-rating",
      ratingRow["Offensive Rating"]
    );

    setHeroValue(
      "defensive-rating",
      ratingRow["Defensive Rating"]
    );

    setHeroValue(
      "overall-rating",
      ratingRow["Overall Rating"]
    );

    setHeroValue(
      "rating-tier",
      ratingRow["Rating Tier"]
    );

    setHeroValue(
      "rating-notes",
      ratingRow["Rating Notes"]
    );

    setHeroValue(
      "last-updated",
      ratingRow["Last Updated"]
    );

  }

  // =====================================================
  // NFL TEAM HERO RATINGS
  // =====================================================

  if (league === "nfl" && teamTrends.length) {

    const ratingRow = teamTrends[0];

    // -----------------------------------------------------
    // NFL OVERALL TEAM RANKING
    // -----------------------------------------------------

    const nflTeamRatingsMap = new Map();

    trends.forEach(row => {

      const teamName =
        String(row["Team"] || "").trim();

      const overallRating =
        Number(row["Overall Rating"]);

      if (
        teamName &&
        !Number.isNaN(overallRating) &&
        String(row["Overall Rating"] || "").trim() !== "" &&
        !nflTeamRatingsMap.has(teamName)
      ) {

        nflTeamRatingsMap.set(
          teamName,
          overallRating
        );

      }

    });

    const nflOverallRankings =
      [...nflTeamRatingsMap.entries()]
        .map(([teamName, overallRating]) => ({
          teamName,
          overallRating
        }))
        .sort(
          (a, b) =>
            b.overallRating - a.overallRating
        );

    const currentTeamName =
      decodeURIComponent(team);

    const currentTeamRankIndex =
      nflOverallRankings.findIndex(
        item =>
          item.teamName === currentTeamName
      );

    const overallLeagueRank =
      currentTeamRankIndex >= 0
        ? currentTeamRankIndex + 1
        : null;

    const overallRankScore =
      overallLeagueRank !== null &&
      nflOverallRankings.length > 1
        ? (
            100 *
            (
              1 -
              (overallLeagueRank - 1) /
              (nflOverallRankings.length - 1)
            )
          ).toFixed(1)
        : null;

    const setHeroValue = (id, value) => {

      const element =
        document.getElementById(id);

      if (!element) return;

      element.textContent =
        value !== undefined &&
        value !== null &&
        String(value).trim() !== ""
          ? value
          : "--";

    };

    setHeroValue(
      "league-rank",
      overallLeagueRank !== null
        ? `#${overallLeagueRank}`
        : "--"
    );

    setHeroValue(
      "rank-score",
      overallRankScore
    );

    setHeroValue(
      "overall-rating",
      ratingRow["Overall Rating"]
    );

    setHeroValue(
      "offensive-rating",
      ratingRow["Offensive Rating"]
    );

    setHeroValue(
      "defensive-rating",
      ratingRow["Defensive Rating"]
    );

    setHeroValue(
      "rating-tier",
      ratingRow["Rating Tier"]
    );

    setHeroValue(
      "rating-notes",
      ratingRow["Rating Notes"]
    );

    setHeroValue(
      "last-updated",
      ratingRow["Last Updated"]
    );

  }

  const power = teamPowerByName(league, trends, teamGameLogs);
  const selectedPower = power.get(decodeURIComponent(team));
  if (selectedPower && Number.isFinite(selectedPower.overall)) {
    const ranked = [...power.values()]
      .filter((item) => Number.isFinite(item.overall))
      .sort((a, b) => b.overall - a.overall);
    const place = ranked.findIndex((item) => item === selectedPower);
    const rankScore = place >= 0 && ranked.length > 1
      ? (100 * (1 - place / (ranked.length - 1))).toFixed(1)
      : "--";
    const setPowerValue = (id, value) => {
      const element = document.getElementById(id);
      if (element) element.textContent = value;
    };
    setPowerValue("league-rank", place >= 0 ? `#${place + 1}` : "--");
    setPowerValue("rank-score", rankScore);
    setPowerValue("overall-rating", selectedPower.overall.toFixed(1));
    setPowerValue("rating-tier", selectedPower.tier || "--");
    const ratingsBody = document.querySelector(".mlb-team-right tbody");
    if (ratingsBody && !document.getElementById("team-record")) {
      const recordRow = document.createElement("tr");
      recordRow.innerHTML = `<th scope="row">Record</th><td id="team-record">${selectedPower.record || "--"}</td>`;
      const rankRow = document.getElementById("league-rank")?.closest("tr");
      if (rankRow) rankRow.insertAdjacentElement("afterend", recordRow);
    }
  }

  console.log("First Team Trend:", teamTrends[0]);

  console.log("All Trends:", trends);

  console.log("Team Trends:", teamTrends);

  console.log("Trend Count:", teamTrends.length);

  console.table(teamTrends);

  const teamStats = stats.find(row => row.Team === decodeURIComponent(team));

  const selectedTeam =
    decodeURIComponent(team);

  const teamGames =
    teamGameLogs.filter(game => {

      return (
        String(game["Team"] || "").trim() ===
        selectedTeam
      );

    });

  console.log(
    "Filtered Team Game Logs:",
    teamGames
  );

  console.log("Team Games:", teamGames);

  console.log("Season Stats:", teamStats);

  /*

  const model =
    buildTeamModelEdge(teamStats, teamTrends);

  document.getElementById(
    "team-model-edge-content"
  ).innerHTML =
    renderModelEdge(model);

  */

  const statsContainer =
    document.getElementById("team-season-stats-content");

if (seasonStatsLoadError) {

  statsContainer.innerHTML =
    "<p>Unable to load season statistics right now.</p>";

} else if (!teamStats) {

  statsContainer.innerHTML =
    "<p>No season statistics found.</p>";

} else {

  const statFields = league === "mlb"
    ? [
        ["Runs", "Runs / Game", "Runs Against", "Runs Against / Game", "Runs For"],
        ["Hits", "Hits / Game", "Hits Against", "Hits Against / Game", "Hits"],
        ["Home Runs", "Home Runs / Game", "Home Runs Against", "Home Runs Against / Game", "Home Runs"],
        ["Total Bases", "Total Bases / Game", "Total Bases Against", "Total Bases Against / Game", "Total Bases"],
        ["Strikeouts", "Strikeouts / Game", "Strikeouts Against", "Strikeouts Against / Game", "Strikeouts"]
      ]
    : league === "nba"
      ? [
          ["Points", "Points / Game", "Points Against", "Points Against / Game", "Points For"],
          ["Rebounds", "Rebounds / Game", "Rebounds Against", "Rebounds Against / Game", "Rebounds"],
          ["Assists", "Assists / Game", "Assists Against", "Assists Against / Game", "Assists"],
          ["Threes", "Threes / Game", "Threes Against", "Threes Against / Game", "Threes"],
          ["Turnovers", "Turnovers / Game", "Turnovers Against", "Turnovers Against / Game", "Turnovers"]
        ]
      : league === "nhl"
        ? [
            ["Goals", "Goals / Game", "Goals Against", "Goals Against / Game", "Goals For"],
            ["Shots on Goal", "Shots on Goal / Game", "Shots Against", "Shots Against / Game", "Shots On Goal"],
            ["Assists", "Assists / Game", "Assists Against", "Assists Against / Game", "Assists"],
            ["Points", "Points / Game", "Points Against", "Points Against / Game", "Points"],
            ["Saves", "Saves / Game", "Saves Against", "Saves Against / Game", "Saves"]
          ]
        : [
            ["Points", "Points / Game", "Points Against", "Points Against / Game", "Points For"],
            ["Passing Yards", "Passing Yards / Game", "Passing Yards Against", "Passing Yards Against / Game", "Passing Yards"],
            ["Rushing Yards", "Rushing Yards / Game", "Rushing Yards Against", "Rushing Yards Against / Game", "Rushing Yards"],
            ["Turnovers", "Turnovers / Game", "Turnovers Against", "Turnovers Against / Game", "Turnovers"],
            ["Sacks", "Sacks / Game", "Sacks Against", "Sacks Against / Game", "Sacks"]
          ];

  const gamesById = new Map();
  teamGameLogs.forEach((row) => {
    const id = String(row["Game ID"] || "").trim();
    if (!id) return;
    if (!gamesById.has(id)) gamesById.set(id, []);
    gamesById.get(id).push(row);
  });

  const ownTotals = Object.fromEntries(statFields.map((field) => [field[4], 0]));
  const againstTotals = Object.fromEntries(statFields.map((field) => [field[4], 0]));
  let gamesPlayed = 0;
  teamGames.forEach((game) => {
    const id = String(game["Game ID"] || "").trim();
    const opponent = (gamesById.get(id) || []).find((row) => String(row["Team"] || "").trim() !== selectedTeam);
    if (!opponent) return;
    gamesPlayed += 1;
    statFields.forEach((field) => {
      const key = field[4];
      const ownValue = Number(game[key]);
      const againstValue = Number(opponent[key]);
      ownTotals[key] += Number.isFinite(ownValue) ? ownValue : 0;
      againstTotals[key] += Number.isFinite(againstValue) ? againstValue : 0;
    });
  });

  if (!gamesPlayed) {
    statsContainer.innerHTML = "<p>No season statistics found.</p>";
  } else {

  const seasonNumber = (value, decimals) => {
    const num = Number(value);
    if (!Number.isFinite(num)) return "--";
    return decimals === 0 ? String(Math.round(num)) : num.toFixed(1);
  };
  const seasonRows = (mode, side) => [
    ["Games Played", String(gamesPlayed)],
    ...statFields.map(([ownTotal, ownPer, againstTotal, againstPer, field]) => {
      const total = side === "own" ? ownTotals[field] : againstTotals[field];
      return [
        mode === "totals"
          ? (side === "own" ? ownTotal : againstTotal)
          : (side === "own" ? ownPer : againstPer),
        seasonNumber(mode === "totals" ? total : total / gamesPlayed, mode === "totals" ? 0 : 1)
      ];
    })
  ];

  statsContainer.innerHTML = `
    <div class="season-view-head">
      <label class="season-view-toggle">
        <span>View</span>
        <select id="team-season-mode" aria-label="Season snapshot view">
          <option value="totals">Season totals</option>
          <option value="per-game">Per game</option>
        </select>
      </label>
    </div>
    <details class="home-accordion season-accordion" open>
      <summary>Team</summary>
      <div class="home-accordion-body" id="team-season-own"></div>
    </details>
    <details class="home-accordion season-accordion" open>
      <summary>Opponents</summary>
      <div class="home-accordion-body" id="team-season-against"></div>
    </details>
  `;

  const seasonSelect = document.getElementById("team-season-mode");
  const ownTable = document.getElementById("team-season-own");
  const againstTable = document.getElementById("team-season-against");
  const drawSeason = () => {
    const mode = seasonSelect ? seasonSelect.value : "totals";
    if (ownTable) ownTable.innerHTML = profileSummaryTable(seasonRows(mode, "own"));
    if (againstTable) againstTable.innerHTML = profileSummaryTable(seasonRows(mode, "against"));
  };
  if (seasonSelect) seasonSelect.onchange = drawSeason;
  drawSeason();

  }

}

const trendsContainer =
  document.getElementById("team-trends-content");

if (teamTrendsLoadError) {

  trendsContainer.innerHTML =
    "<p>Unable to load team trends right now.</p>";

} else if (!teamTrends.length) {

  trendsContainer.innerHTML =
    "<p>No current team trends found.</p>";

} else {

  const rankedTeamTrends = [...teamTrends].sort(
    (a, b) => Number(b["Trend Score"]) - Number(a["Trend Score"])
  );

  trendsContainer.innerHTML = `
    <div class="odds-table-wrap">
      <table class="odds-table">
        <thead>
          <tr>
            <th>Trend</th>
            <th>Strength</th>
            <th>Direction</th>
            <th>Trend Score</th>
            <th>Above Season</th>
            <th>Last 3</th>
            <th>Last 5</th>
            <th>Last 10</th>
            <th>Season</th>
            <th>Confidence</th>
            <th>Risk</th>
          </tr>
        </thead>
        <tbody>
          ${rankedTeamTrends.map((row) => {
            const note = String(row["Trend Note"] || "").trim();
            const scoreRaw = row["Trend Score"];
            const score = scoreRaw === undefined || String(scoreRaw).trim() === "" ? "—" : formatTrendScore(scoreRaw);
            return `
              <tr>
                <td${note ? ` title="${slateOddsText(note)}"` : ""}>${slateOddsText(row["Metric"] || "Trend")}</td>
                <td>${slateOddsText(row["Trend Strength"] || "—")}</td>
                <td>${slateOddsText(row["Trend Direction"] || "—")}</td>
                <td>${slateOddsText(score)}</td>
                <td>${slateOddsText(formatAboveSeason(row["Above Season %"]) || "—")}</td>
                <td>${slateOddsText(teamTrendWindowCell(row, "Last 3 Avg", "Hit Rate Last 3"))}</td>
                <td>${slateOddsText(teamTrendWindowCell(row, "Last 5 Avg", "Hit Rate Last 5"))}</td>
                <td>${slateOddsText(teamTrendWindowCell(row, "Last 10 Avg", "Hit Rate Last 10"))}</td>
                <td>${slateOddsText(teamTrendWindowCell(row, "Season Avg"))}</td>
                <td>${slateOddsText(row["Confidence Score"] || "—")}</td>
                <td>${slateOddsText(row["Risk Tier"] || "—")}</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

console.log(teamGames);
console.log(teamGames[0]);

if (teamGameLogsLoadError) {

  const gameLogContainer =
    document.getElementById(
      "team-game-log-content"
    );

  if (gameLogContainer) {
    gameLogContainer.innerHTML = `
      <p class="player-directory-message">Unable to load recent games right now.</p>
    `;
  }

} else {

  renderTeamGameLog(
    teamGames,
    league
  );

}

}

/* ==========================================================
   PLAYER PROFILE DIRECTORY
   Shared directory engine for all leagues
========================================================== */

const PLAYER_PROFILE_DIRECTORY_CONFIG = {

  nfl: {
    label: "NFL",
    rosterUrl: NFL_ROSTERS_CSV_URL,
    type: "standard"
  },

  nba: {
    label: "NBA",
    rosterUrl: NBA_ROSTERS_CSV_URL,
    type: "standard"
  },

  nhl: {
    label: "NHL",
    rosterUrl: NHL_PLAYERS_CSV_URL,
    type: "nhl"
  },

  mlb: {
    label: "MLB",
    rosterUrl: MLB_ROSTERS_CSV_URL,
    type: "standard"
  }

};

function getNHLCurrentTeam(teamsValue) {

  if (!teamsValue) {
    return "";
  }

  let teams;

  try {
    teams = JSON.parse(teamsValue);
  } catch (error) {
    return "";
  }

  if (!Array.isArray(teams) || !teams.length) {
    return "";
  }

  /*
    The NHL Players sheet contains team history.
    Use the highest season as the player's
    current/latest team.
  */
  const latestTeam =
    [...teams]
      .filter((team) =>
        team &&
        team.full_name &&
        team.season !== undefined &&
        team.season !== null
      )
      .sort(
        (a, b) =>
          Number(b.season) - Number(a.season)
      )[0];

  return latestTeam
    ? String(latestTeam.full_name || "").trim()
    : "";
}

async function initPlayerProfileDirectory(league) {

  const config =
    PLAYER_PROFILE_DIRECTORY_CONFIG[league];

  if (!config) {
    return;
  }


  const leagueLabel =
    config.label;


  const teamSelect =
    document.getElementById(
      `${league}-player-profile-team`
    );

  const list =
    document.getElementById(
      `${league}-player-profile-list`
    );

  const message =
    document.getElementById(
      `${league}-player-profile-directory-message`
    );


  /*
    This allows the same script.js to load on every
    Sportacular page without running directory logic
    unless the required controls actually exist.
  */
  if (
    !teamSelect ||
    !list
  ) {
    return;
  }


  try {

    const response =
      await fetch(config.rosterUrl);


    if (!response.ok) {

      throw new Error(
        `${leagueLabel} roster request failed: ${response.status}`
      );

    }


    const csv =
      await response.text();


    const rows =
      parseCSV(csv);


    /*
      NFL and NBA currently share these exact
      directory-relevant Rosters headers:

      Id
      Full Name
      Team Name
      Position
      Status
    */
    const players =
      rows
        .map((row) => {

          const id =
            String(
              row["Id"] || ""
            ).trim();

          const name =
            String(
              row["Full Name"] || ""
            ).trim();

          /*
            NHL uses:
              Teams
              Position Code

            NFL/NBA use:
              Team Name
              Position
              Status
          */
          if (config.type === "nhl") {

            const standardTeam =
              String(row["Team Name"] || "").trim();

            if (standardTeam || row["Status"]) {

              return {

                id,

                name,

                team: standardTeam,

                position:
                  String(
                    row["Position"] ||
                    row["Position Code"] ||
                    ""
                  ).trim(),

                status:
                  String(row["Status"] || "active").trim()

              };

            }

            return {

              id,

              name,

              team:
                getNHLCurrentTeam(
                  row["Teams"]
                ),

              position:
                String(
                  row["Position Code"] || ""
                ).trim(),

              status: "active"

            };

          }

          return {

            id,

            name,

            team:
              String(
                row["Team Name"] || ""
              ).trim(),

            position:
              String(
                row["Position"] || ""
              ).trim(),

            status:
              String(
                row["Status"] || ""
              ).trim()

          };

        })
        .filter((player) =>

          player.id &&
          player.name &&
          player.team &&
          player.status.toLowerCase() === "active"

        );


    if (!players.length) {

      throw new Error(
        `No active ${leagueLabel} players were found in the roster.`
      );

    }


    /*
      Build the team list dynamically from
      the actual active roster.
    */
    const teams =
      [
        ...new Set(
          players.map(
            (player) => player.team
          )
        )
      ]
        .filter(Boolean)
        .sort(
          (a, b) =>
            a.localeCompare(b)
        );


    teamSelect.innerHTML = `
      <option value="">
        Select an ${leagueLabel} team
      </option>
    `;


    teams.forEach((team) => {

      const option =
        document.createElement("option");

      option.value =
        team;

      option.textContent =
        team;

      teamSelect.appendChild(option);

    });


    const renderDirectory = (selectedTeam) => {
      if (message) message.textContent = "";

      if (!selectedTeam) {
        list.innerHTML = `<p class="player-directory-message">Select a team to see its players.</p>`;
        return;
      }

      const teamPlayers = players
        .filter((player) => player.team === selectedTeam)
        .sort((a, b) => a.name.localeCompare(b.name));

      if (!teamPlayers.length) {
        list.innerHTML = "";
        if (message) message.textContent = "No active players were found for this team.";
        return;
      }

      const text = (value) => String(value || "")
        .replace(/&/g, "&" + "amp;")
        .replace(/</g, "&" + "lt;")
        .replace(/>/g, "&" + "gt;")
        .replace(/"/g, "&" + "quot;");

      list.innerHTML = `
        <div class="odds-table-wrap">
          <table class="odds-table">
            <thead>
              <tr>
                <th>Player</th>
                <th>Position</th>
              </tr>
            </thead>
            <tbody>
              ${teamPlayers.map((player) => `
                <tr>
                  <td><a class="player-link" href="player.html?league=${encodeURIComponent(league)}&id=${encodeURIComponent(player.id)}">${text(player.name)}</a></td>
                  <td>${text(player.position) || "—"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    };

    renderDirectory("");

    teamSelect.addEventListener("change", () => {
      renderDirectory(teamSelect.value);
    });


    if (message) {
      message.textContent = "";
    }


    console.log(
      `${leagueLabel} Player Profile Directory:`,
      {
        players: players.length,
        teams: teams.length
      }
    );


  } catch (error) {

    console.error(
      `${leagueLabel} Player Profile Directory Error:`,
      error
    );


    teamSelect.innerHTML = `
      <option value="">
        Unable to load ${leagueLabel} teams
      </option>
    `;


    teamSelect.disabled =
      true;

    list.innerHTML = "";


    if (message) {

      message.textContent =
        `${leagueLabel} player directory data is temporarily unavailable.`;

    }

  }

}


/* ==========================================================
   TEAM PROFILE DIRECTORY
========================================================== */

function teamRankingExplainerHtml(league) {
  const copy = {
    nba: {
      side: "Defense",
      offense: "Points For, Assists, and Threes",
      other: "Points Allowed, Rebounds, and Turnovers",
      lower: "Points Allowed and Turnovers are flipped, so the smaller number ranks higher.",
      record: "Record is the win percentage from the game log."
    },
    nhl: {
      side: "Defense",
      offense: "Goals For, Shots on Goal, Assists, and Points",
      other: "Goals Allowed and Saves",
      lower: "Goals Allowed is flipped, so the smaller number ranks higher.",
      record: "Record is the win percentage from the game log, including an overtime or shootout loss as half a win."
    },
    nfl: {
      side: "Defense",
      offense: "Points For, Passing Yards, Rushing Yards, and Turnovers",
      other: "Points Allowed and Sacks",
      lower: "Points Allowed and Turnovers are flipped, so the smaller number ranks higher.",
      record: "Record is the win percentage from the game log, including a tie as half a win."
    },
    mlb: {
      side: "Pitching",
      offense: "Hits, Home Runs, Runs For, and Total Bases",
      other: "Runs Allowed and Strikeouts",
      lower: "Runs Allowed is flipped, so the smaller number ranks higher.",
      record: "Record is the win percentage from the game log."
    }
  }[league];
  if (!copy) return "";
  return `<div id="team-ranking-explainer" class="guide-panel ranking-explainer">
    <h3 class="guide-panel-title">How Sportacular Ranks These Teams</h3>
    <ol>
      <li>Every stat becomes a rank score from 0 to 100. The best team in that stat gets 100. The last team gets 0. Everyone else is spaced evenly between them. ${copy.lower}</li>
      <li>Offense is the average of the rank scores for ${copy.offense}. ${copy.side} is the average of the rank scores for ${copy.other}.</li>
      <li>${copy.record} That percentage is turned into the same 0 to 100 rank score. The best record gets 100.</li>
      <li>Overall Rating is 15% Offense, 10% ${copy.side}, and 75% Record.</li>
      <li>The list is ordered by the Overall Rating. The same number is the Overall Rating on the team page, so the place in this list matches the profile.</li>
      <li>Rating Tier comes from Overall Rating. Elite is 90 or higher. Strong is 75 to 89.9. Average is 55 to 74.9. Below Average is 40 to 54.9. Weak is under 40.</li>
    </ol>
  </div>`;
}

function showTeamRankingExplainer(league, anchor) {
  if (!anchor || document.getElementById("team-ranking-explainer")) return;
  const html = teamRankingExplainerHtml(league);
  if (!html) return;
  anchor.insertAdjacentHTML("afterend", html);
}

function directoryRating(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number.toFixed(1) : "—";
}

function teamResultColumns(league) {
  if (league === "nhl") return ["Goals For", "Goals Allowed"];
  if (league === "mlb") return ["Runs For", "Runs Allowed"];
  return ["Points For", "Points Allowed"];
}

function teamRecordsFromLogs(league, logs) {
  if (league === "nhl") return nhlRecordsFromLogs(logs);
  const [forKey, allowedKey] = teamResultColumns(league);
  const records = new Map();
  (logs || []).forEach((row) => {
    const name = String(row.Team || "").trim();
    const scored = Number(row[forKey]);
    const allowed = Number(row[allowedKey]);
    if (!name || !Number.isFinite(scored) || !Number.isFinite(allowed)) return;
    if (!records.has(name)) records.set(name, { wins: 0, losses: 0, ties: 0 });
    const record = records.get(name);
    if (scored > allowed) record.wins += 1;
    else if (scored < allowed) record.losses += 1;
    else record.ties += 1;
  });
  records.forEach((record) => {
    const games = record.wins + record.losses + record.ties;
    record.winPct = games ? (record.wins + record.ties * 0.5) / games : null;
    record.label = record.ties
      ? `${record.wins}-${record.losses}-${record.ties}`
      : `${record.wins}-${record.losses}`;
  });
  return records;
}

function nhlRecordsFromLogs(logs) {
  const records = new Map();
  (logs || []).forEach((row) => {
    const name = String(row.Team || "").trim();
    if (!name) return;
    if (!records.has(name)) records.set(name, { wins: 0, losses: 0, otLosses: 0 });
    const record = records.get(name);
    const result = String(row.Result || "").trim().toUpperCase();
    const scored = Number(row["Goals For"]);
    const allowed = Number(row["Goals Allowed"]);

    if (result === "W" || result === "OTW" || result === "SOW") record.wins += 1;
    else if (result === "OTL" || result === "SOL") record.otLosses += 1;
    else if (result === "L") record.losses += 1;
    else if (Number.isFinite(scored) && Number.isFinite(allowed)) {
      if (scored > allowed) record.wins += 1;
      else if (scored < allowed) record.losses += 1;
      else record.otLosses += 1;
    }
  });
  records.forEach((record) => {
    const games = record.wins + record.losses + record.otLosses;
    record.ties = record.otLosses;
    record.winPct = games ? (record.wins + record.otLosses * 0.5) / games : null;
    record.label = record.otLosses
      ? `${record.wins}-${record.losses}-${record.otLosses}`
      : `${record.wins}-${record.losses}`;
  });
  return records;
}

function percentileRank(value, values) {
  const nums = values.filter(Number.isFinite);
  if (!Number.isFinite(value) || nums.length < 2) return null;
  const below = nums.filter((number) => number < value).length;
  const same = nums.filter((number) => number === value).length;
  return ((below + (same - 1) / 2) / (nums.length - 1)) * 100;
}

function blendedTeamOverall(offense, defense, recordScore) {
  const off = Number(offense);
  const def = Number(defense);
  if (!Number.isFinite(off) || !Number.isFinite(def)) return null;
  if (!Number.isFinite(recordScore)) return off * 0.6 + def * 0.4;
  return off * 0.15 + def * 0.10 + recordScore * 0.75;
}

function ratingTierFromOverall(overall) {
  if (!Number.isFinite(overall)) return "";
  if (overall >= 90) return "Elite";
  if (overall >= 75) return "Strong";
  if (overall >= 55) return "Average";
  if (overall >= 40) return "Below Average";
  return "Weak";
}

function teamPowerByName(league, trends, logs) {
  const sideKey = league === "mlb" ? "Pitching Rating" : "Defensive Rating";
  const records = teamRecordsFromLogs(league, logs);
  const byTeam = new Map();
  (trends || []).forEach((row) => {
    const name = String(row.Team || "").trim();
    if (name && !byTeam.has(name)) byTeam.set(name, row);
  });
  const names = [...byTeam.keys()];
  const winPcts = names.map((name) => records.get(name)?.winPct).filter(Number.isFinite);
  const power = new Map();
  names.forEach((name) => {
    const row = byTeam.get(name);
    const record = records.get(name);
    const recordScore = record ? percentileRank(record.winPct, winPcts) : null;
    const overall = blendedTeamOverall(row["Offensive Rating"], row[sideKey], recordScore);
    power.set(name, {
      overall,
      offense: row["Offensive Rating"],
      side: row[sideKey],
      record: record?.label || "",
      tier: ratingTierFromOverall(overall)
    });
  });
  return power;
}

async function initTeamProfileDirectory() {
  const directory = document.querySelector(".team-directory");
  const firstLink = directory?.querySelector("a");
  if (!directory || !firstLink) return;

  const league = new URL(firstLink.href, window.location.href).searchParams.get("league");
  if (!league || !TEAM_PROFILE_CONFIG[league]) return;

  showTeamRankingExplainer(league, document.querySelector(".league-description"));

  let trends = [];
  let logs = [];
  try {
    [trends, logs] = await Promise.all([
      fetchTeamTrends(league),
      fetchTeamGameLogs(league).catch(() => [])
    ]);
  } catch (error) {
    console.error("Team directory ratings failed:", error);
    return;
  }

  const sideLabel = league === "mlb" ? "Pitching" : "Defense";
  const power = teamPowerByName(league, trends, logs);

  const teams = [...directory.querySelectorAll("a")].map((link) => {
    const name = link.textContent.trim();
    const rating = power.get(name) || {};
    const overall = Number(rating.overall);
    return {
      name,
      href: link.getAttribute("href"),
      overall: Number.isFinite(overall) ? overall : null,
      offense: rating.offense,
      side: rating.side,
      record: rating.record || "",
      tier: rating.tier || ""
    };
  });

  const rated = teams.filter((team) => team.overall !== null).sort((a, b) => b.overall - a.overall);
  const unrated = teams.filter((team) => team.overall === null).sort((a, b) => a.name.localeCompare(b.name));
  const ordered = [...rated, ...unrated];

  const rows = ordered.map((team, index) => {
    const rank = team.overall === null ? "—" : index + 1;
    const safeName = team.name.replaceAll("&", "&").replaceAll("<", "<");
    return `<tr>
      <td>${rank}</td>
      <td><a href="${team.href}">${safeName}</a></td>
      <td>${directoryRating(team.overall)}</td>
      <td>${team.record || "—"}</td>
      <td>${directoryRating(team.offense)}</td>
      <td>${directoryRating(team.side)}</td>
      <td>${team.tier || "—"}</td>
    </tr>`;
  }).join("");

  directory.innerHTML = `
    <div class="odds-table-wrap">
      <table class="odds-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Team</th>
            <th>Overall</th>
            <th>Record</th>
            <th>Offense</th>
            <th>${sideLabel}</th>
            <th>Tier</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <p class="player-directory-message">Ordered by Overall Rating. Record is wins and losses from the game log. # is the league rank. A missing rating says —.</p>
  `;
}

/* ==========================================================
   PLAYER PROFILE DIRECTORY INITIALIZATION
========================================================== */

document.addEventListener(
  "DOMContentLoaded",
  () => {

    initPlayerProfileDirectory("nfl");
    initPlayerProfileDirectory("nba");
    initPlayerProfileDirectory("nhl");
    initPlayerProfileDirectory("mlb");
    initTeamProfileDirectory();

  }
);

document.addEventListener("DOMContentLoaded", () => {
  const leaguePages = {
    nba: "nba-odds.html",
    nhl: "nhl-odds.html",
    mlb: "mlb-odds.html",
    nfl: "nfl-odds.html"
  };

  document.querySelectorAll(".dropdown > a").forEach((link) => {
    const page = leaguePages[link.textContent.trim().toLowerCase()];
    if (page) link.setAttribute("href", page);
  });

  if (!document.getElementById("about")) {
    document.querySelectorAll('a[href="#about"]').forEach((link) => {
      link.setAttribute("href", "index.html#about");
    });
  }
});

/* Keep the name column on screen while a phone table scrolls sideways. */
(function installMobileTablePins() {
  const rankHeaders = new Set(["#", "rank", "no.", "no"]);
  let frame = 0;

  function pinTable(table) {
    if (table.classList.contains("odds-summary-table")) return;
    const rankOnly = Boolean(table.closest(".pin-rank-only"));
    const headers = [...table.querySelectorAll(":scope > thead > tr:first-child > th")];
    if (!headers.length) return;
    const first = headers[0].textContent.replace(/\s+/g, " ").trim().toLowerCase();
    const rankFirst = headers.length > 1 && (headers[0].classList.contains("rank-col") || rankHeaders.has(first));
    const labelIndex = rankOnly ? -1 : (rankFirst ? 1 : 0);
    const mark = (cells) => {
      cells.forEach((cell, index) => {
        if (rankFirst && index === 0 && !cell.classList.contains("rank-col")) cell.classList.add("rank-col");
        if (rankOnly) cell.classList.remove("pin-label");
        else if (index === labelIndex && !cell.classList.contains("pin-label")) cell.classList.add("pin-label");
      });
    };
    mark(headers);
    table.querySelectorAll(":scope > tbody > tr").forEach((row) => mark([...row.children]));
    const width = rankFirst ? Math.ceil(headers[0].getBoundingClientRect().width) : 0;
    const next = width + "px";
    if (table.style.getPropertyValue("--pin-left") !== next) table.style.setProperty("--pin-left", next);
  }

  function run() {
    frame = 0;
    document.querySelectorAll("table.odds-table").forEach(pinTable);
  }

  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(run);
  }

  document.addEventListener("DOMContentLoaded", schedule);
  document.addEventListener("DOMContentLoaded", installScoreGuides);
  window.addEventListener("resize", schedule);
  window.addEventListener("load", schedule);
  document.addEventListener("click", schedule);
  if (document.body) {
    new MutationObserver(schedule).observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["hidden"]
    });
  }
})();