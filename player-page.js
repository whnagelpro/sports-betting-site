// ======================================================
// Sportacular Analytics
// Player Profile Page
// ======================================================

"use strict";

// ------------------------------------------------------
// Global State
// ------------------------------------------------------

let currentLeague = "";
let currentPlayerId = "";
let player = null;
let trendHitRates = {};
let propHitRates = {};
let playerTrendRows = [];

const PLAYER_TREND_CSV = {
    nba: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=1458653646&single=true&output=csv",
    nhl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=620239444&single=true&output=csv",
    mlb: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=1443511953&single=true&output=csv",
    nfl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=1953623841&single=true&output=csv"
};

const PLAYER_SCHEDULE_CSV = {
    nba: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=1724367340&single=true&output=csv",
    nhl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=2048323486&single=true&output=csv",
    mlb: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=314629327&single=true&output=csv",
    nfl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=1131205016&single=true&output=csv"
};

let closedPropKeys = new Set();
let playerGameHasStarted = false;
let playerSlateGame = null;

const PLAYER_PROPS_CSV = {
    nba: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=590324617&single=true&output=csv",
    nhl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=1839953184&single=true&output=csv",
    mlb: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=1502960090&single=true&output=csv",
    nfl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=2077637558&single=true&output=csv"
};

const NFL_PLAYER_GAME_LOGS_CSV_URL =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=528043960&single=true&output=csv";

const NHL_GOALIE_TEAM_LOGS_CSV_URL =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=593607447&single=true&output=csv";

// ------------------------------------------------------
// Startup
// ------------------------------------------------------

document.addEventListener(
    "DOMContentLoaded",
    initPlayerPage
);

// ------------------------------------------------------
// Initialize
// ------------------------------------------------------

function renderPlayerProfileGuide() {
    const slot = document.getElementById("player-profile-guide");
    if (!slot || slot.dataset.ready === "1" || typeof guideItem !== "function") return;
    slot.dataset.ready = "1";
    slot.innerHTML = `<div class="guide-panel profile-guide">
        <h3 class="guide-panel-title">How to Read This Player Profile</h3>
        <p class="guide-panel-text">Tap a term to read the definition. On a computer, hover works too.</p>
        <div class="guide-panel-links">
            ${guideItem("Player", "The table on the left side of the player card. Team is the player's current roster team. Position is the roster position. The game row says Tonight or Next game. The cell says at or vs the opponent, then the status, such as Scheduled. That row is hidden when the team has no open game.")}
            ${guideItem("Rating", "The Rating column on the featured play. Up to five stars. The page can say a mix of ★, ½, and ☆, or ☆☆☆☆☆ when a rating is not available.")}
            ${guideItem("Confidence", "The Confidence column on the featured play. The page can say Early when fewer than 3 games are available, or Elite, Strong, Solid, or Lean.")}
            ${guideItem("Recommendation", "The Side column on the featured play. The page can say Over, Under, No Play, or -.")}
            ${guideItem("Model Edge", "The EV column on the featured play and in All Player Props. The page can say a percent such as 10.0%, or -.")}
            ${guideItem("Best Prop", "The Best Prop row. The name of the prop Sportacular ranks first for this player, or -.")}
            ${guideItem("Suggested Play", "The Suggested Play row. The page can say Over or Under plus the line, such as Over 24.5, or -.")}
            ${guideItem("Sportsbook", "The Book column on the featured play and in All Player Props. The page can say Bally Bet, BetMGM, BetParx, BetRivers, Betway, Caesars, DraftKings, Fanatics, FanDuel, Kalshi, Polymarket, or Rebet.")}
            ${guideItem("Line", "The Line column on the featured play and in All Player Props. The number the sportsbook set. The page can say a number such as 24.5, or - when no line is posted.")}
            ${guideItem("Odds", "The Odds column on the featured play and in All Player Props. The page can say an American price such as -115 or +120, or -.")}
            ${guideItem("Slate Game Odds", "The table under the player card. It lists the markets Sportacular would play for this player's open game. Market can say Total, Spread, or Moneyline. Side can say Over, Under, or a team name. Line can say a number such as 224.5 or -3.5, — for a moneyline, or N/A. Odds can say -110, +150, or N/A. Score can say a number such as 82.4, or —. Book can say Bally Bet, BetMGM, BetParx, BetRivers, Betway, Caesars, DraftKings, Fanatics, FanDuel, Kalshi, Polymarket, or Rebet. Add opens the parlay page when the game has not started, and is blank once it has. Add stays pinned on the right while the other columns scroll. If the player has no open game, the page says: This player does not have an open game on the current slate. If odds are posted but nothing qualifies, the page says: Odds are posted, but none of them are a Sportacular play.")}
            ${guideItem("Featured Play", `The one-row table at the top of ${currentLeague === "nfl" ? "Open Player Props" : "Today's Player Props"}. It is the prop Sportacular ranks first. If there is no qualifying play, Prop says No Recommended Play and the other cells say -. Rating can say a mix of ★, ½, and ☆, or ☆☆☆☆☆. Confidence can say Early, Elite, Strong, Solid, or Lean. Add opens the parlay page when the game has not started, and is hidden once it has. View Trends jumps to Current Player Trends.${currentLeague === "nfl" ? " Kickers, defensive players, and other positions with no counting columns in the game log do not get that button." : ""}`)}
            ${guideItem("All Player Props", "The table under the featured play. It lists every Over or Under play for this player. If the player has a game but no props are posted, the page says: This player has a game on the slate, but no props are on the board yet. If the player has no game on the slate, the page says: This player does not have a game on the current slate, so there are no props to show. If props are posted but none are an Over or Under, the page says: Props are posted, but none of them are an Over or Under play. If the only props are for a finished game, the page says: This player's props are for a game that is already final, postponed, or cancelled. Add opens the parlay page when the game has not started, and is blank once it has. Add stays pinned on the right while the other columns scroll.")}
            ${guideItem("Prop", "The Prop column on the featured play and in All Player Props. The name of the market, such as Points, Rebounds, or Passing Yards. The featured play can also say No Recommended Play.")}
            ${guideItem("Side", "The Side column on the featured play and in All Player Props. The page can say Over, Under, or No Play.")}
            ${guideItem("Score", "The question it answers: which Play should rank first on the board? This is the sort. The Score column is a 0 to 100 Sportacular Score. The page can say a number such as 82.40, or -.")}
            ${guideItem("Sportacular Edge", "The question it answers: how good is the price, blending price edge and EV? This is not the win chance. On the props board it is the Edge column.")}
            ${guideItem("Model Confidence", "The question it answers: how much support is behind that output? On a prop it uses the probability and the price edge. On a game it uses how many games are logged. It is not Trend Confidence.")}
            ${guideItem("Trend Score", "The question it answers: is the last 5 above or below the season average? This one can be negative. +16.7 means 16.7% above the season rate. The Trend Score column in Current Player Trends can say +12.4 or -8.1.")}
            ${guideItem("Trend Confidence", "The question it answers: which trend rows deserve the top of the trend list? Used only to rank trends. It is not Model Confidence and it is not the Confidence word on the featured play.")}
            ${guideItem("Overall Rating", "The question it answers: where does the team sit in the league? 15% offense, 10% defense or pitching, 75% record. This is not a bet score and it is not the star rating on the featured play. Open the team profile for the number.")}
            ${guideItem("EV", "The EV column on the featured play and in All Player Props. The Model Edge percent. The page can say a percent such as 10.0%, or -.")}
            ${guideItem("Model Probability", "The Model Probability column on the featured play. The page can say a percent such as 58.0%, or -.")}
            ${guideItem("Hit Rate", "The Hit Rate column on the featured play. The page can say a percent such as 70%, or -.")}
            ${guideItem("Analytics Insights", "The table under the player card. Insight is the title. Note is the written sentence. Trend Score can say a number such as 12.4, 12.4 (Early) when fewer than 3 games are available, or -. Strength and Risk say Early in that case. Otherwise Strength can say Elite Trend, Strong Trend, Moderate Trend, Weak Trend, Cold Trend, or Unknown, and Risk can say Low, Medium, High, or Very High. A missing value says -.")}
            ${guideItem("Strength", `The Strength column in Current Player Trends. The page can say Elite Trend, Strong Trend, Moderate Trend, Weak Trend, Cold Trend, or Unknown. If there are no trends, the page says: Sportacular has not generated any qualifying trends for this player yet. Check back after additional games have been played.${currentLeague === "nfl" ? " Kickers, defensive players, and other positions with no counting columns in the game log hide this section instead of showing passing, rushing, or receiving trends." : ""}`)}
            ${guideItem("Direction", "The Direction column in Current Player Trends. The page can say Up, Down, or Flat.")}
            ${guideItem("Above Season", "The Above Season column in Current Player Trends. The page can say a plus percent such as +18.2% or a minus percent such as -6.4%.")}
            ${guideItem("Window", "The Last 3, Last 5, Last 10, and Season columns. Each cell shows the average and the hit rate together, such as 24.60 · 70%. Season shows the average only. A missing cell says —.")}
            ${guideItem("Risk Tier", "The Risk column in Current Player Trends. The page can say Low, Medium, or High.")}
            ${guideItem("Season Production", currentLeague === "nfl"
                ? "The table on the right side of the player card. Use the View menu to switch between Season totals and Per game. The rows match that position’s game log. A quarterback shows passing and rushing. A running back shows rushing and receiving. A receiver or tight end shows receiving. A defensive player shows Tackles, Sacks, Tackles For Loss, Passes Defended, and Defensive Interceptions. A kicker shows Field Goals Made and Kicking Points. A position with no counting columns in the log hides this card. A missing number says —."
                : currentLeague === "nba"
                ? "The table on the right side of the player card. The stats are Games, Points, Rebounds, Assists, Threes, and PRA. Season totals are the counting stats. Per game divides those totals by games played. Use the View menu to switch. A missing number says —."
                : currentLeague === "nhl"
                ? "The table on the right side of the player card. A skater shows Games, Goals, Assists, Points, and Shots on Goal. A goalie shows Games, Record, Saves, GAA, and Save Percentage. Record is wins, regulation losses, and overtime or shootout losses when there is one, such as 7-4 or 7-4-1. Season totals are the counting stats. Per game divides those totals by games played. GAA and Save Percentage stay rates in both views. Save Percentage uses three decimals, such as .912. GAA uses two decimals. Use the View menu to switch. A missing number says —."
                : "The table on the right side of the player card. A hitter shows Games, Hits, Runs, RBIs, Home Runs, Total Bases, Walks, and Strikeouts. AVG, OBP, and SLG are added when the published game log includes at-bats. AVG is hits divided by at-bats. SLG is total bases divided by at-bats. OBP is hits, walks, and hit-by-pitches divided by at-bats, walks, hit-by-pitches, and sacrifice flies. A pitcher shows Games, Innings Pitched, Strikeouts, Earned Runs, Hits Allowed, Walks, WHIP, and ERA. WHIP and ERA are calculated from innings, hits, walks, and earned runs. Wins and Losses are added when the published log includes the decision. Season totals are the counting stats. Per game divides those totals by games played. AVG, OBP, SLG, WHIP, and ERA stay season rates in both views. Use the View menu to switch. A missing number says —.")}
            ${guideItem("Recent Performance", currentLeague === "nfl"
                ? "The table of the last 10 games. Date and Opponent come first. A quarterback then shows Passing Yards, Passing TDs, Interceptions, Completions, Pass Attempts, Rushing Yards, Rushing Attempts, and Rushing TDs. A running back shows Rushing Yards, Rushing Attempts, Rushing TDs, Receptions, Receiving Yards, and Receiving TDs. A receiver or tight end shows Receptions, Receiving Yards, and Receiving TDs. A defensive player shows Tackles, Sacks, Tackles For Loss, Passes Defended, and Defensive Interceptions. A kicker shows Field Goals Made and Kicking Points. A missing number says 0. A missing opponent or date says -. If there are no games, the page says: No recent games available."
                : currentLeague === "nba"
                ? "The table of the last 10 games. The columns are Date, Opponent, MIN, PTS, REB, AST, 3PM, STL, BLK, and TO. A missing number says 0. A missing opponent or date says -. If there are no games, the page says: No recent games available."
                : currentLeague === "nhl"
                ? "The table of the last 10 games. A skater shows Date, Opponent, G, A, PTS, SOG, PPP, HIT, and BLK. A goalie shows Date, Opponent, Result, Saves, Goals Against, and Save %. Current Player Trends for a goalie also includes Goals Allowed, using only the games where that goalie faced every shot. Lower is better. Save % uses three decimals, such as .912. A relief appearance that did not face every shot leaves Result, Goals Against, and Save % as —. A missing skater number says 0. A missing opponent or date says -. If there are no games, the page says: No recent games available."
                : "The table of the last 10 games. A hitter shows Date, Opponent, H, R, RBI, HR, TB, BB, and SO. A pitcher shows Date, Opponent, IP, SO, ER, H, and BB. A missing number says 0. A missing opponent or date says -. If there are no games, the page says: No recent games available.")}
        </div>
    </div>`;
    if (typeof bindProfileGuide === "function") bindProfileGuide(slot);
}

async function initPlayerPage() {

    getUrlParameters();

    const labels = getLeagueLabels(currentLeague);

    applyLeagueLabels(labels);

    setupBackButtons();

    renderPlayerProfileGuide();

    try {

        player = await fetchPlayer();

        await applyCurrentRoster();
        await applyNflSheetGameLogs();
        correctMismatchedSeasonPanels();
        alignNflSeasonToLogs();
        applyMlbRateStats();
        await applyNhlGoalieProfile();
        shapeNhlSkaterCard();

        console.log("Player Object:");

        console.log(player);

        updatePlayerProfileSEO();

        renderHero();

        renderInsights();

        renderQuickStats();

        renderSeasonPanels();

        trendHitRates = await fetchPlayerTrendHitRates().catch(() => ({}));
        propHitRates = await fetchPlayerPropHitRates().catch(() => ({}));
        await renderPlayerTonight();
        if (typeof renderPlayerSlateOdds === "function") {
            await renderPlayerSlateOdds(currentLeague, player?.hero?.team || "");
        }

        renderProps();

        renderTrendCards();

        renderGameLogs();

    }

    catch (error) {

        console.error(error);

        const playerName =
            document.getElementById("player-name");

        if (playerName) {

            if (error?.status === 404) {

                playerName.textContent =
                    "Player Not Found.";

            } else {

                playerName.textContent =
                    "Unable to Load Player Right Now.";

            }

        }

    }

}

function applyLeagueLabels(labels) {

    const ids = {
        backText: "backLink",
        footerTitle: "footerTitle",
        footerSubtitle: "footerSubtitle",
        footerButton: "footerButton",
        propsHeading: "propsHeading"
    };

    Object.entries(ids).forEach(([key, id]) => {

        const el = document.getElementById(id);

        if (el) {
            el.textContent = labels[key];
        }

    });

}

function formatGameDate(dateString) {

    if (!dateString) return "-";

    const raw = String(dateString).trim();

    // Preserve calendar-only dates without UTC/local-time shifting.
    const dateOnlyMatch =
        raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);

    if (dateOnlyMatch) {

        const month =
            Number(dateOnlyMatch[2]);

        const day =
            Number(dateOnlyMatch[3]);

        const monthNames = [
            "Jan", "Feb", "Mar", "Apr",
            "May", "Jun", "Jul", "Aug",
            "Sep", "Oct", "Nov", "Dec"
        ];

        return `${monthNames[month - 1]} ${day}`;
    }

    const date = new Date(raw);

    if (Number.isNaN(date.getTime())) {
        return raw;
    }

    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric"
    });
}

function getLeagueLabels(league) {

    switch ((league || "").toLowerCase()) {

        case "nfl":
            return {
                backText: "← Back to NFL Player Props",
                footerTitle: "Continue Exploring NFL Player Props",
                footerSubtitle:
                    "View every available NFL player prop, sportsbook, expected value, and trend from the open slate.",
                footerButton:
                    "← Back to NFL Player Props",
                propsHeading: "Open Player Props"
            };

        case "nba":
            return {
                backText: "← Back to NBA Player Props",
                footerTitle: "Continue Exploring NBA Player Props",
                footerSubtitle:
                    "View every available NBA player prop, sportsbook, expected value, and trend from today's slate.",
                footerButton:
                    "← Back to NBA Player Props",
                propsHeading: "Today's Player Props"
            };

        case "nhl":
            return {
                backText: "← Back to NHL Player Props",
                footerTitle: "Continue Exploring NHL Player Props",
                footerSubtitle:
                    "View every available NHL player prop, sportsbook, expected value, and trend from today's slate.",
                footerButton:
                    "← Back to NHL Player Props",
                propsHeading: "Today's Player Props"
            };

        default:
            return {
                backText: "← Back to MLB Player Props",
                footerTitle: "Continue Exploring MLB Player Props",
                footerSubtitle:
                    "View every available MLB player prop, sportsbook, expected value, and trend from today's slate.",
                footerButton:
                    "← Back to MLB Player Props",
                propsHeading: "Today's Player Props"
            };

    }

}

// ------------------------------------------------------
// URL Parameters
// ------------------------------------------------------

function getUrlParameters() {

    const params = new URLSearchParams(
        window.location.search
    );

    currentLeague = (
        params.get("league") || "mlb"
    ).toLowerCase();

    currentPlayerId = params.get("id");

}

// ------------------------------------------------------
// API
// ------------------------------------------------------

async function fetchPlayer() {

    const response = await fetch(

        `/.netlify/functions/player?league=${currentLeague}&id=${currentPlayerId}`

    );

    if (response.status === 404) {

        const error =
            new Error("Player Not Found.");

        error.status = 404;

        throw error;

    }

    if (!response.ok) {

        const error =
            new Error("Unable to load player.");

        error.status = response.status;

        throw error;

    }

    return await response.json();

}

// ------------------------------------------------------
// SEO
// ------------------------------------------------------

function updatePlayerProfileSEO() {

    const playerName = player?.hero?.name;

    if (!playerName || !currentPlayerId) {
        return;
    }

    const league =
        (currentLeague || "").toLowerCase();

    const leagueLabel =
        league.toUpperCase();

    const canonicalUrl =
        new URL(
            "/player.html",
            window.location.origin
        );

    canonicalUrl.searchParams.set(
        "league",
        league
    );

    canonicalUrl.searchParams.set(
        "id",
        currentPlayerId
    );

    document.title =
        `${playerName} ${leagueLabel} Player Profile | Sportacular Analytics`;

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
        `Explore ${playerName}'s ${leagueLabel} player profile with statistics, trends, game logs, props, and Sportacular analytics.`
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

// ------------------------------------------------------
// Hero
// ------------------------------------------------------

function renderHero() {

    renderFields({

        "player-name": player.hero.name,

        "analytics-score": player.hero.analyticsScore

    });

    renderPlayerIdentity();

    renderHeroSeason();

}

function renderPlayerIdentity() {
    const slot = document.getElementById("player-identity");
    if (!slot || typeof profileSummaryTable !== "function") return;
    const text = typeof slateOddsText === "function" ? slateOddsText : (value) => String(value ?? "");
    const team = String(player?.hero?.team || "").trim();
    const position = String(player?.hero?.position || "").trim();
    const rows = [
        ["Team", team && typeof teamProfileLink === "function" ? teamProfileLink(currentLeague, team) : text(team || "—")],
        ["Position", text(position || "—")]
    ];
    if (playerTonightText) rows.push([playerTonightLabel || "Next game", text(playerTonightText)]);
    slot.innerHTML = profileSummaryTable(rows);
}

let playerTonightText = "";
let playerTonightLabel = "Next game";

function rosterCsvUrl(league) {
    const urls = {
        nfl: typeof NFL_ROSTERS_CSV_URL !== "undefined" ? NFL_ROSTERS_CSV_URL : "",
        nba: typeof NBA_ROSTERS_CSV_URL !== "undefined" ? NBA_ROSTERS_CSV_URL : "",
        nhl: typeof NHL_PLAYERS_CSV_URL !== "undefined" ? NHL_PLAYERS_CSV_URL : "",
        mlb: typeof MLB_ROSTERS_CSV_URL !== "undefined" ? MLB_ROSTERS_CSV_URL : ""
    };
    return urls[league] || "";
}

const rosterRecordCache = {};

async function currentRosterRecord(league, playerId, name) {
    const url = rosterCsvUrl(league);
    if (!url || typeof parseProfileCSV !== "function") return null;
    if (!rosterRecordCache[league]) {
        const response = await fetch(url);
        if (!response.ok) return null;
        rosterRecordCache[league] = parseProfileCSV(await response.text());
    }
    const id = String(playerId || "").trim();
    const full = String(name || "").trim().toLowerCase();
    const rows = rosterRecordCache[league];
    return rows.find((row) => id && String(row.Id || "").trim() === id)
        || rows.find((row) => full && String(row["Full Name"] || "").trim().toLowerCase() === full)
        || null;
}

async function applyCurrentRoster() {
    if (!player?.hero) return;
    try {
        const row = await currentRosterRecord(currentLeague, currentPlayerId, player.hero.name);
        if (!row) return;
        const team = String(row["Team Name"] || "").trim();
        const position = String(row.Position || "").trim();
        if (team) player.hero.team = team;
        if (position) player.hero.position = position;
    } catch (error) {
        console.error("Current roster lookup failed:", error);
    }
}

function nflSheetNumber(value) {
    if (value === undefined || value === null || String(value).trim() === "") return 0;
    const num = Number(value);
    return Number.isFinite(num) ? num : 0;
}

function isNflDefensivePlayer() {
    return String(player?.positionGroup || "").toUpperCase() === "DEFENSE"
        || isNflDefensivePosition(player?.hero?.position);
}

function isNflKickerPlayer() {
    const value = String(player?.hero?.position || "").trim().toUpperCase();
    return value.includes("KICK") && !value.includes("RETURN");
}

function dedupeNflLogRows(rows) {
    const seen = new Set();
    return rows.filter(row => {
        const key = String(row["Game ID"] || "") || `${row["Game Date"] || ""}|${row["Opponent"] || ""}`;
        if (!key || seen.has(key)) return false;
        seen.add(key);
        return true;
    });
}

async function applyNflSheetGameLogs() {
    if ((currentLeague || "").toLowerCase() !== "nfl") return;
    const defense = isNflDefensivePlayer();
    const kicker = isNflKickerPlayer();
    if (!defense && !kicker) return;
    if (typeof parseCSV !== "function") return;

    try {
        const response = await fetch(NFL_PLAYER_GAME_LOGS_CSV_URL);
        if (!response.ok) return;

        const id = String(currentPlayerId || "");
        const rows = dedupeNflLogRows(
            parseCSV(await response.text()).filter(row => String(row["Player ID"] || "") === id)
        );
        const games = rows
            .map(row => defense ? {
                gameDate: row["Game Date"] || "",
                gameId: row["Game ID"] || "",
                opponent: row["Opponent"] || "",
                tackles: nflSheetNumber(row["Tackles"]),
                sacks: nflSheetNumber(row["Sacks"]),
                tacklesForLoss: nflSheetNumber(row["Tackles For Loss"]),
                passesDefended: nflSheetNumber(row["Passes Defended"]),
                defensiveInterceptions: nflSheetNumber(row["Defensive Interceptions"])
            } : {
                gameDate: row["Game Date"] || "",
                gameId: row["Game ID"] || "",
                opponent: row["Opponent"] || "",
                fieldGoalsMade: nflSheetNumber(row["Field Goals Made"]),
                kickingPoints: nflSheetNumber(row["Kicking Points"])
            })
            .filter(game => game.gameDate)
            .sort((a, b) => String(b.gameDate).localeCompare(String(a.gameDate)));

        if (!games.length) return;

        player.gameLogs = games;
        if (player.dataAvailability) player.dataAvailability.gameLogs = true;
    } catch (error) {
        console.error("NFL game log lookup failed:", error);
    }
}

function panelsAreMlbHitterStats(panels) {
    const labels = (panels || []).flatMap(panel =>
        (panel?.stats || []).map(stat => String(stat?.label || "").trim().toLowerCase())
    );
    return labels.includes("hits") && labels.includes("rbis") && labels.includes("home runs");
}

function baseballOuts(value) {
    const text = String(value ?? "").trim();
    const baseball = text.match(/^(\d+)\.(\d)$/);
    if (baseball) return Number(baseball[1]) * 3 + Number(baseball[2]);
    const number = Number(text);
    if (!Number.isFinite(number)) return 0;
    const whole = Math.floor(number);
    const tenth = Math.round((number - whole) * 10);
    if (tenth >= 0 && tenth <= 2) return whole * 3 + tenth;
    return Math.round(number * 3);
}

function goalieGoalsAllowedTrend() {
    if (!isNhlGoalie() || !player) return null;
    const dated = (player.gameLogs || [])
        .filter((game) => Number.isFinite(Number(game.goalsAgainst)))
        .sort((a, b) => String(b.gameDate || "").localeCompare(String(a.gameDate || "")));
    if (dated.length < 3) return null;
    const nums = dated.map((game) => Number(game.goalsAgainst));
    const mean = (list) => list.reduce((sum, value) => sum + value, 0) / list.length;
    const season = mean(nums);
    const windowAvg = (count) => mean(nums.slice(0, Math.min(count, nums.length)));
    const hit = (count) => {
        const slice = nums.slice(0, Math.min(count, nums.length));
        return slice.filter((value) => value <= season).length / slice.length;
    };
    const last5 = windowAvg(5);
    const score = season ? ((last5 - season) / season) * 100 : 0;
    let strength = "Moderate Trend";
    let direction = "Flat";
    if (score <= -15) {
        strength = "Elite Trend";
        direction = "Down";
    } else if (score <= -8) {
        strength = "Strong Trend";
        direction = "Down";
    } else if (score < -3) {
        direction = "Down";
    } else if (score >= 15) {
        strength = "Cold Trend";
        direction = "Up";
    } else if (score > 3) {
        strength = "Weak Trend";
        direction = "Up";
    }
    return {
        "Stat Type": "Goals Allowed",
        "Trend Strength": strength,
        "Trend Direction": direction,
        "Trend Score": score,
        "Above Season %": score,
        "Last 3 Avg": windowAvg(3),
        "Last 5 Avg": last5,
        "Last 10 Avg": windowAvg(10),
        "Season Avg": season,
        "Hit Rate Last 3": hit(3),
        "Hit Rate Last 5": hit(5),
        "Hit Rate Last 10": hit(10),
        "Risk Tier": dated.length < 5 ? "Medium" : "Low",
        "Trend Note": "Goals allowed in games where this goalie faced every shot. Lower is better. A negative Trend Score means the last 5 allowed fewer goals than the season rate."
    };
}

function sheetLogNumber(game, key) {
    if (!game || !Object.prototype.hasOwnProperty.call(game, key) || game[key] === null || game[key] === "") return null;
    const number = Number(game[key]);
    return Number.isFinite(number) ? number : null;
}

function decisionTotal(values) {
    const nums = values.filter((value) => value !== null && Number.isFinite(value) && value >= 0);
    if (!nums.length) return null;
    if (nums.some((value) => value > 1)) return Math.max(...nums);
    return nums.reduce((sum, value) => sum + value, 0);
}

function pushSeasonRate(stats, label, value) {
    if (!Array.isArray(stats) || !Number.isFinite(value)) return;
    if (stats.some((stat) => String(stat?.label || "").toUpperCase() === label.toUpperCase())) return;
    stats.push({ label, value });
}

function applyMlbRateStats() {
    if ((currentLeague || "").toLowerCase() !== "mlb" || !player) return;
    const season = (player.seasonPanels || []).find((panel) => panel?.title === "Season Production");
    if (!season || !Array.isArray(season.stats)) return;
    const logs = player.gameLogs || [];

    if (!isMlbHitterPlayer()) {
        const valueOf = (label) => season.stats.find((stat) => String(stat?.label || "").toLowerCase() === label)?.value;
        const outs = baseballOuts(valueOf("innings pitched"));
        const hits = Number(valueOf("hits allowed"));
        const walks = Number(valueOf("walks"));
        const earnedRuns = Number(valueOf("earned runs"));
        if (outs && [hits, walks, earnedRuns].every(Number.isFinite)) {
            const innings = outs / 3;
            pushSeasonRate(season.stats, "WHIP", (hits + walks) / innings);
            pushSeasonRate(season.stats, "ERA", (earnedRuns * 9) / innings);
            const perGame = (player.seasonPanels || []).find((panel) => String(panel?.title || "").toLowerCase() === "per game");
            if (perGame && Array.isArray(perGame.stats)) {
                pushSeasonRate(perGame.stats, "WHIP", (hits + walks) / innings);
                pushSeasonRate(perGame.stats, "ERA", (earnedRuns * 9) / innings);
            }
        }
        const wins = decisionTotal(logs.map((game) => sheetLogNumber(game, "wins")));
        const losses = decisionTotal(logs.map((game) => sheetLogNumber(game, "losses")));
        if (wins !== null) pushSeasonRate(season.stats, "Wins", wins);
        if (losses !== null) pushSeasonRate(season.stats, "Losses", losses);
        return;
    }

    const atBats = logs.reduce((total, game) => {
        const value = sheetLogNumber(game, "atBats");
        return value === null ? total : total + value;
    }, 0);
    const hasAtBats = logs.some((game) => sheetLogNumber(game, "atBats") !== null);
    if (!hasAtBats || !atBats) return;
    const hits = sumGameLog("hits");
    const walks = sumGameLog("walks");
    const totalBases = sumGameLog("totalBases");
    const hitByPitch = logs.reduce((total, game) => total + (sheetLogNumber(game, "hitByPitch") || 0), 0);
    const sacFlies = logs.reduce((total, game) => total + (sheetLogNumber(game, "sacFlies") || 0), 0);
    const obpDenom = atBats + walks + hitByPitch + sacFlies;
    pushSeasonRate(season.stats, "AVG", hits / atBats);
    pushSeasonRate(season.stats, "SLG", totalBases / atBats);
    if (obpDenom) pushSeasonRate(season.stats, "OBP", (hits + walks + hitByPitch) / obpDenom);
}

function isMlbHitterPlayer() {
    if ((currentLeague || "").toLowerCase() !== "mlb") return false;
    const group = String(player?.positionGroup || "").toUpperCase();
    const position = String(player?.hero?.position || "").toUpperCase();
    if (group === "PITCHER" || position === "P" || position === "SP" || position === "RP" || position.includes("PITCH")) {
        return false;
    }
    return true;
}

function sumGameLog(key) {
    return (player?.gameLogs || []).reduce((total, game) => total + Number(game?.[key] || 0), 0);
}

function countingSeasonPanels(stats, games) {
    return [
        {
            title: "Season Production",
            stats: [
                { label: "Games", value: games },
                ...stats.map(([label, value]) => ({ label, value }))
            ]
        },
        {
            title: "Per Game",
            stats: stats.map(([label, value]) => ({
                label: `${label} / Game`,
                value: games ? Number(value) / games : 0
            }))
        }
    ];
}

function correctMismatchedSeasonPanels() {
    if (!player || !panelsAreMlbHitterStats(player.seasonPanels) || isMlbHitterPlayer()) return;

    if ((currentLeague || "").toLowerCase() === "nfl" && isNflDefensivePlayer() && nflLogsIncludeDefenseStats()) {
        player.seasonPanels = countingSeasonPanels([
            ["Tackles", sumGameLog("tackles")],
            ["Sacks", sumGameLog("sacks")],
            ["Tackles For Loss", sumGameLog("tacklesForLoss")],
            ["Passes Defended", sumGameLog("passesDefended")],
            ["Defensive Interceptions", sumGameLog("defensiveInterceptions")]
        ], (player.gameLogs || []).length);
        return;
    }

    if ((currentLeague || "").toLowerCase() === "nfl" && isNflKickerPlayer() && nflLogsIncludeKickingStats()) {
        player.seasonPanels = countingSeasonPanels([
            ["Field Goals Made", sumGameLog("fieldGoalsMade")],
            ["Kicking Points", sumGameLog("kickingPoints")]
        ], (player.gameLogs || []).length);
        return;
    }

    player.seasonPanels = (player.seasonPanels || []).filter(panel => {
        const labels = (panel?.stats || []).map(stat => String(stat?.label || "").trim().toLowerCase());
        return !labels.some(label => label === "hits" || label === "rbis" || label === "home runs" || label.startsWith("hits /"));
    });
}

const NFL_LOG_STAT_KEYS = {
    "Passing Yards": "passingYards",
    "Passing TDs": "passingTDs",
    "Interceptions": "interceptions",
    "Completions": "completions",
    "Pass Attempts": "passAttempts",
    "Rushing Yards": "rushingYards",
    "Rushing Attempts": "rushingAttempts",
    "Rushing TDs": "rushingTDs",
    "Receptions": "receptions",
    "Receiving Yards": "receivingYards",
    "Receiving TDs": "receivingTDs",
    "Tackles": "tackles",
    "Sacks": "sacks",
    "Tackles For Loss": "tacklesForLoss",
    "Passes Defended": "passesDefended",
    "Defensive Interceptions": "defensiveInterceptions",
    "Field Goals Made": "fieldGoalsMade",
    "Kicking Points": "kickingPoints"
};

function nflCountingHeaders() {
    return getGameLogHeaders("nfl").filter((header) => header !== "Date" && header !== "Opponent");
}

function alignNflSeasonToLogs() {
    if ((currentLeague || "").toLowerCase() !== "nfl" || !player) return;
    const logs = player.gameLogs || [];

    if (isNflDefensivePlayer() && nflLogsIncludeDefenseStats()) {
        player.seasonPanels = countingSeasonPanels([
            ["Tackles", sumGameLog("tackles")],
            ["Sacks", sumGameLog("sacks")],
            ["Tackles For Loss", sumGameLog("tacklesForLoss")],
            ["Passes Defended", sumGameLog("passesDefended")],
            ["Defensive Interceptions", sumGameLog("defensiveInterceptions")]
        ], logs.length);
        return;
    }

    if (isNflKickerPlayer() && nflLogsIncludeKickingStats()) {
        player.seasonPanels = countingSeasonPanels([
            ["Field Goals Made", sumGameLog("fieldGoalsMade")],
            ["Kicking Points", sumGameLog("kickingPoints")]
        ], logs.length);
        return;
    }

    const headers = nflCountingHeaders();
    if (!headers.length) {
        player.seasonPanels = [];
        return;
    }
    if (!logs.length) return;

    player.seasonPanels = countingSeasonPanels(
        headers.map((label) => [label, sumGameLog(NFL_LOG_STAT_KEYS[label])]),
        logs.length
    );
}

function isNhlGoalie() {
    if ((currentLeague || "").toLowerCase() !== "nhl") return false;
    const position = String(player?.hero?.position || "").trim().toUpperCase();
    const group = String(player?.positionGroup || "").trim().toUpperCase();
    return position === "G" || position === "GOALIE" || position === "GOALTENDER"
        || group === "G" || group === "GOALIE" || group === "GOALTENDER";
}

function nhlSavesLabel(label) {
    return /^saves(\s*\/\s*game)?$/i.test(String(label || "").trim());
}

function shapeNhlSkaterCard() {
    if ((currentLeague || "").toLowerCase() !== "nhl" || !player || isNhlGoalie()) return;
    (player.seasonPanels || []).forEach((panel) => {
        if (Array.isArray(panel?.stats)) {
            panel.stats = panel.stats.filter((stat) => !nhlSavesLabel(stat?.label));
        }
    });
    const cards = player.quickStats?.cards;
    if (Array.isArray(cards)) {
        player.quickStats.cards = cards.filter((stat) => !nhlSavesLabel(stat?.label));
    }
}

function formatSavePercentage(value) {
    if (value === null || value === undefined || value === "") return "—";
    const number = Number(value);
    if (!Number.isFinite(number)) return "—";
    const text = number.toFixed(3);
    return text.startsWith("0.") ? text.slice(1) : text;
}

async function applyNhlGoalieProfile() {
    if (!isNhlGoalie() || !player) return;
    const logs = player.gameLogs || [];
    let teamRows = [];

    try {
        if (typeof parseCSV === "function") {
            const response = await fetch(NHL_GOALIE_TEAM_LOGS_CSV_URL);
            if (response.ok) teamRows = parseCSV(await response.text());
        }
    } catch (error) {
        console.error("NHL goalie team log lookup failed:", error);
    }

    const byGameOpponent = new Map();
    teamRows.forEach((row) => {
        const key = `${String(row["Game ID"] || "").trim()}|${String(row.Opponent || "").trim().toLowerCase()}`;
        if (key !== "|") byGameOpponent.set(key, row);
    });

    let wins = 0;
    let losses = 0;
    let extra = 0;
    let matched = 0;
    let goalsAgainst = 0;
    let matchedSaves = 0;
    let saves = 0;

    logs.forEach((game) => {
        const gameSaves = Number(game.saves);
        if (Number.isFinite(gameSaves)) saves += gameSaves;
        const key = `${String(game.gameId || "").trim()}|${String(game.opponent || "").trim().toLowerCase()}`;
        const team = byGameOpponent.get(key);
        const teamSaves = team ? Number(team.Saves) : NaN;
        const facedEveryShot = Boolean(team)
            && Number.isFinite(gameSaves)
            && Number.isFinite(teamSaves)
            && gameSaves === teamSaves;

        if (!facedEveryShot) {
            game.result = "";
            game.goalsAgainst = null;
            game.savePct = null;
            return;
        }

        const result = String(team.Result || "").trim().toUpperCase();
        const allowed = Number(team["Goals Allowed"]);
        game.result = result;
        game.goalsAgainst = Number.isFinite(allowed) ? allowed : null;
        game.savePct = Number.isFinite(allowed) && gameSaves + allowed > 0
            ? gameSaves / (gameSaves + allowed)
            : null;

        if (result === "W" || result === "OTW" || result === "SOW") wins += 1;
        else if (result === "L") losses += 1;
        else if (result === "OTL" || result === "SOL") extra += 1;

        if (Number.isFinite(allowed)) {
            matched += 1;
            goalsAgainst += allowed;
            matchedSaves += gameSaves;
        }
    });

    const record = (wins || losses || extra)
        ? (extra ? `${wins}-${losses}-${extra}` : `${wins}-${losses}`)
        : null;
    const gaa = matched ? goalsAgainst / matched : null;
    const savePct = matchedSaves + goalsAgainst > 0
        ? matchedSaves / (matchedSaves + goalsAgainst)
        : null;
    const games = logs.length;

    player.seasonPanels = [
        {
            title: "Season Production",
            stats: [
                { label: "Games", value: games },
                { label: "Record", value: record },
                { label: "Saves", value: saves },
                { label: "GAA", value: gaa },
                { label: "Save Percentage", value: savePct }
            ]
        },
        {
            title: "Per Game",
            stats: [
                { label: "Games", value: games },
                { label: "Record", value: record },
                { label: "Saves / Game", value: games ? saves / games : null },
                { label: "GAA", value: gaa },
                { label: "Save Percentage", value: savePct }
            ]
        }
    ];

    if (player.quickStats && typeof player.quickStats === "object") {
        player.quickStats.cards = [
            { label: "Record", value: record },
            { label: "Saves", value: saves },
            { label: "GAA", value: gaa },
            { label: "Save Percentage", value: savePct }
        ];
    }
}

function seasonStatRows(stats) {
    return (stats || []).map((stat) => [
        stat.label,
        formatStatValue(stat.value, stat.label)
    ]);
}

function heroSeasonViews() {
    const panels = (player?.seasonPanels || []).filter((panel) => {
        const title = String(panel?.title || "").trim().toLowerCase();
        return title && !title.includes("trend");
    });
    const named = Object.fromEntries(
        panels.map((panel) => [String(panel.title).trim().toLowerCase(), panel])
    );

    if (named["season production"] && named["per game"]) {
        return [
            { id: "totals", label: "Season totals", rows: seasonStatRows(named["season production"].stats) },
            { id: "per-game", label: "Per game", rows: seasonStatRows(named["per game"].stats) }
        ];
    }

    const stats = panels.flatMap((panel) => panel.stats || []);
    const gamesStat = stats.find((stat) => String(stat.label || "").trim().toLowerCase() === "games");
    const games = Number(gamesStat?.value);
    const perGame = [];
    const totals = [];

    if (Number.isFinite(games)) {
        const gamesLabel = formatStatValue(games, "Games");
        totals.push(["Games", gamesLabel]);
        perGame.push(["Games", gamesLabel]);
    }

    stats.forEach((stat) => {
        const label = String(stat.label || "").trim();
        if (!label || label.toLowerCase() === "games") return;
        const number = Number(stat.value);
        perGame.push([label, formatStatValue(stat.value, label)]);
        if (Number.isFinite(number) && Number.isFinite(games) && games > 0 && !/\/\s*game/i.test(label)) {
            const totalLabel = label.replace(/\s*\/\s*game/i, "");
            totals.push([totalLabel, formatStatValue(number * games, totalLabel)]);
        }
    });

    if (!totals.length && !perGame.length) return [];
    return [
        { id: "totals", label: "Season totals", rows: totals },
        { id: "per-game", label: "Per game", rows: perGame }
    ];
}

function renderHeroSeason() {
    const card = document.getElementById("player-season-card");
    const table = document.getElementById("player-season-table");
    const select = document.getElementById("player-season-mode");
    const views = heroSeasonViews();
    if (!card || !table || !select || !views.length) return;

    const draw = () => {
        const view = views.find((item) => item.id === select.value) || views[0];
        table.innerHTML = profileSummaryTable(view.rows);
    };

    select.onchange = draw;
    card.hidden = false;
    draw();

    const snapshot = document.getElementById("quick-stats-section");
    if (snapshot) snapshot.hidden = true;
}

function profileGameHasStarted(status) {
    const value = String(status || "").trim().toLowerCase();
    if (!value || value === "scheduled" || value === "pregame" || value === "delayed") return false;
    if (/^\d{1,2}:\d{2}/.test(value)) return false;
    return true;
}

async function renderPlayerTonight() {
    const teamName = String(player?.hero?.team || "").trim();
    const url = PLAYER_SCHEDULE_CSV[currentLeague];
    if (!teamName || !url) return;

    try {
        const response = await fetch(url);
        if (!response.ok) return;
        const rows = parseProfileCSV(await response.text());
        const name = teamName.toLowerCase();
        const tonight = findPlayerSlateGame(rows, teamName);
        playerSlateGame = tonight;
        if (!tonight) return;

        const away = String(tonight["Away Team"] || "").trim();
        const home = String(tonight["Home Team"] || "").trim();
        const isAway = away.toLowerCase() === name;
        playerGameHasStarted = profileGameHasStarted(tonight.Status);
        const kickoffDate = profileKickoffDate(tonight);
        const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Phoenix" }).format(new Date());
        const label = kickoffDate && kickoffDate !== today ? "Next game" : "Tonight";
        playerTonightLabel = label;
        playerTonightText = `${isAway ? "at" : "vs"} ${isAway ? home : away} · ${tonight.Status || (playerGameHasStarted ? "Started" : "Scheduled")}`;
        renderPlayerIdentity();
    } catch (error) {
        console.error("Player schedule lookup failed:", error);
    }
}

function renderQuickStats() {

    const seasonDataAvailable =
        player?.dataAvailability?.seasonStats !== false;

    const grid = document.getElementById(

        "quick-stats-grid"

    );

    if (!grid) return;

    grid.innerHTML = "";

    const cards =
        player.quickStats?.cards ??
        player.quickStats ??
        [];

    const rows = cards.map((stat) => [
        stat.label,
        seasonDataAvailable ? formatStatValue(stat.value, stat.label) : "—"
    ]);

    grid.innerHTML = rows.length ? profileSummaryTable(rows) : "";

    const snapshot = document.getElementById("quick-stats-section");
    const heroCard = document.getElementById("player-season-card");
    const heroShowing = heroCard && !heroCard.hidden;
    if (snapshot && !heroShowing) snapshot.hidden = !rows.length;

}

function renderSeasonPanels() {

    const section = document.getElementById(
    "season-stats-section"
);

if (!section) return;

if (!player.seasonPanels?.length) {

    section.hidden = true;

    return;

}

section.hidden = false;

console.log("Season Panels:");
console.log(player.seasonPanels);

    const dashboard = document.getElementById(

        "season-dashboard"

    );

    if (!dashboard) return;

    dashboard.innerHTML = "";

    const heroIsShowing = document.getElementById("player-season-card") &&
        !document.getElementById("player-season-card").hidden;

    const visiblePanels = (player.seasonPanels || []).filter((panel) => {
        const title = String(panel?.title || "").trim().toLowerCase();
        if (!title || title.includes("trend")) return false;
        if (heroIsShowing) return false;
        return true;
    });

    if (!visiblePanels.length) {
        section.hidden = true;
        return;
    }

    visiblePanels.forEach(panel => {

        console.log("Appending panel:", panel.title);

        const section = createSeasonPanel(panel);

        dashboard.appendChild(section);

    });

}

function nflLogsIncludeDefenseStats() {
    return (player?.gameLogs || []).some(game =>
        [
            "tackles",
            "Tackles",
            "sacks",
            "Sacks",
            "tacklesForLoss",
            "Tackles For Loss",
            "passesDefended",
            "Passes Defended",
            "defensiveInterceptions",
            "Defensive Interceptions"
        ].some(name => game?.[name] !== undefined && game?.[name] !== null && game?.[name] !== "")
    );
}

function nflLogsIncludeKickingStats() {
    return (player?.gameLogs || []).some(game =>
        ["fieldGoalsMade", "Field Goals Made", "kickingPoints", "Kicking Points"]
            .some(name => game?.[name] !== undefined && game?.[name] !== null && game?.[name] !== "")
    );
}

function isNflDefensivePosition(position) {
    const value = String(position || "").trim().toUpperCase();
    return [
        "DE", "DT", "NT", "DL", "EDGE",
        "LB", "ILB", "OLB", "MLB",
        "CB", "S", "FS", "SS", "DB",
        "DEFENSIVE END", "DEFENSIVE TACKLE", "NOSE TACKLE", "DEFENSIVE LINE", "EDGE RUSHER",
        "LINEBACKER", "INSIDE LINEBACKER", "OUTSIDE LINEBACKER", "MIDDLE LINEBACKER",
        "CORNERBACK", "SAFETY", "FREE SAFETY", "STRONG SAFETY", "DEFENSIVE BACK"
    ].includes(value);
}

function nflLogNumber(game, names) {
    for (const name of names) {
        const value = game?.[name];
        if (value !== undefined && value !== null && value !== "") {
            return typeof formatAtMostTwoDecimals === "function"
                ? formatAtMostTwoDecimals(value, "0")
                : value;
        }
    }
    return "0";
}

function showLogStat(value, fallback = "0") {
    if (typeof formatAtMostTwoDecimals === "function") {
        return formatAtMostTwoDecimals(value, fallback);
    }
    if (value === null || value === undefined || value === "") return fallback;
    return value;
}

function getGameLogHeaders(league) {

    switch ((league || "").toLowerCase()) {

        case "nfl": {

            const position =
                String(player?.hero?.position || "")
                    .trim()
                    .toUpperCase();

            const isQB =
                position === "QB" ||
                position === "QUARTERBACK";

            const isRB =
                position === "RB" ||
                position === "RUNNING BACK";

            const isWR =
                position === "WR" ||
                position === "WIDE RECEIVER";

            const isTE =
                position === "TE" ||
                position === "TIGHT END";

            if (isNflDefensivePlayer() && (!player?.gameLogs?.length || nflLogsIncludeDefenseStats())) {
                return [
                    "Date",
                    "Opponent",
                    "Tackles",
                    "Sacks",
                    "Tackles For Loss",
                    "Passes Defended",
                    "Defensive Interceptions"
                ];
            }

            if (isNflKickerPlayer() && (!player?.gameLogs?.length || nflLogsIncludeKickingStats())) {
                return [
                    "Date",
                    "Opponent",
                    "Field Goals Made",
                    "Kicking Points"
                ];
            }

            if (isQB) {
                return [
                    "Date",
                    "Opponent",
                    "Passing Yards",
                    "Passing TDs",
                    "Interceptions",
                    "Completions",
                    "Pass Attempts",
                    "Rushing Yards",
                    "Rushing Attempts",
                    "Rushing TDs"
                ];
            }

            if (isRB) {
                return [
                    "Date",
                    "Opponent",
                    "Rushing Yards",
                    "Rushing Attempts",
                    "Rushing TDs",
                    "Receptions",
                    "Receiving Yards",
                    "Receiving TDs"
                ];
            }

            if (isWR || isTE) {
                return [
                    "Date",
                    "Opponent",
                    "Receptions",
                    "Receiving Yards",
                    "Receiving TDs"
                ];
            }

            return [
                "Date",
                "Opponent"
            ];
        }

        case "nba": {

            return [
                "Date",
                "Opponent",
                "MIN",
                "PTS",
                "REB",
                "AST",
                "3PM",
                "STL",
                "BLK",
                "TO"
            ];

        }

        case "nhl": {

            if (isNhlGoalie()) {
                return [
                    "Date",
                    "Opponent",
                    "Result",
                    "Saves",
                    "Goals Against",
                    "Save %"
                ];
            }

            return [
                "Date",
                "Opponent",
                "G",
                "A",
                "PTS",
                "SOG",
                "PPP",
                "HIT",
                "BLK"
            ];

        }

        case "mlb": {

            const isPitcher =
                player.positionGroup === "PITCHER";

            if (isPitcher) {

                return [

                    "Date",
                    "Opponent",
                    "IP",
                    "SO",
                    "ER",
                    "H",
                    "BB"

                ];

            }

            return [

                "Date",
                "Opponent",
                "H",
                "R",
                "RBI",
                "HR",
                "TB",
                "BB",
                "SO"

            ];

        }

        default:

            return [

                "Date",
                "Opponent"

            ];
    }

}

function getGameLogRenderer(league) {

    switch ((league || "").toLowerCase()) {

        case "nfl":
            return createNFLGameLogRow;

        case "nba":
            return createNBAGameLogRow;

        case "nhl":
            return createNHLGameLogRow;

        case "mlb":
        default:
            return createMLBGameLogRow;

    }

}

function renderGameLogs() {

    const currentLeague =
        new URLSearchParams(window.location.search)
            .get("league") || "mlb";

    console.log("Game Log League:", currentLeague);

    console.log(
        "Headers:",
        getGameLogHeaders(currentLeague)
    );

    const section = document.getElementById(
    "game-log-section"
);

if (!section) return;

section.hidden = false;

    const body = document.getElementById("game-log-body");

    const header = document.getElementById("game-log-header");

    const headers = getGameLogHeaders(currentLeague);

    const createRow = getGameLogRenderer(currentLeague);

    if (header) {

        header.innerHTML = headers
            .map(text => `<th>${text}</th>`)
            .join("");

    }

    if (!body) return;

    body.innerHTML = "";

    if (!player.gameLogs?.length) {

        body.innerHTML = `

            <tr>

                <td colspan="${headers.length}">

                    No recent games available.

                </td>

            </tr>

        `;

        return;

    }

    console.log("Rendered Game Logs");

    console.table(player.gameLogs);

    console.log("First NFL Game Log:", player.gameLogs[0]);

    const recentGames =
        (player.gameLogs || [])
            .slice(0, 10);

    recentGames.forEach(game => {

        body.appendChild(

            createRow(game, player)

        );

    });

}

function createMLBGameLogRow(game) {

    const tr = document.createElement("tr");

    const isPitcher =
        player?.positionGroup === "PITCHER";

    if (isPitcher) {

        tr.innerHTML = `
            <td>${formatGameDate(game.gameDate)}</td>
            <td>${game.opponent ?? "-"}</td>
            <td>${showLogStat(game.inningsPitched, "0")}</td>
            <td>${showLogStat(game.strikeouts, "0")}</td>
            <td>${showLogStat(game.earnedRuns, "0")}</td>
            <td>${showLogStat(game.hitsAllowed, "0")}</td>
            <td>${showLogStat(game.walks, "0")}</td>
        `;

        return tr;
    }

    tr.innerHTML = `
        <td>${formatGameDate(game.gameDate)}</td>
        <td>${game.opponent ?? "-"}</td>
        <td>${showLogStat(game.hits, "0")}</td>
        <td>${showLogStat(game.runs, "0")}</td>
        <td>${showLogStat(game.rbis, "0")}</td>
        <td>${showLogStat(game.homeRuns, "0")}</td>
        <td>${showLogStat(game.totalBases, "0")}</td>
        <td>${showLogStat(game.walks, "0")}</td>
        <td>${showLogStat(game.strikeouts, "0")}</td>
    `;

    return tr;
}

function createNFLGameLogRow(game) {

    const tr = document.createElement("tr");

    const position =
        String(player?.hero?.position || "")
            .trim()
            .toUpperCase();

    const isQB =
        position === "QB" ||
        position === "QUARTERBACK";

    const isRB =
        position === "RB" ||
        position === "RUNNING BACK";

    const isWR =
        position === "WR" ||
        position === "WIDE RECEIVER";

    const isTE =
        position === "TE" ||
        position === "TIGHT END";

    if (isNflDefensivePlayer() && nflLogsIncludeDefenseStats()) {
        tr.innerHTML = `
            <td>${formatGameDate(game.gameDate)}</td>
            <td>${game.opponent ?? "-"}</td>
            <td>${nflLogNumber(game, ["tackles", "Tackles"])}</td>
            <td>${nflLogNumber(game, ["sacks", "Sacks"])}</td>
            <td>${nflLogNumber(game, ["tacklesForLoss", "Tackles For Loss"])}</td>
            <td>${nflLogNumber(game, ["passesDefended", "Passes Defended"])}</td>
            <td>${nflLogNumber(game, ["defensiveInterceptions", "Defensive Interceptions"])}</td>
        `;
        return tr;
    }

    if (isNflKickerPlayer() && nflLogsIncludeKickingStats()) {
        tr.innerHTML = `
            <td>${formatGameDate(game.gameDate)}</td>
            <td>${game.opponent ?? "-"}</td>
            <td>${nflLogNumber(game, ["fieldGoalsMade", "Field Goals Made"])}</td>
            <td>${nflLogNumber(game, ["kickingPoints", "Kicking Points"])}</td>
        `;
        return tr;
    }

    if (isQB) {

        tr.innerHTML = `

            <td>${formatGameDate(game.gameDate)}</td>
            <td>${game.opponent ?? "-"}</td>

            <td>${showLogStat(game.passingYards, "0")}</td>
            <td>${showLogStat(game.passingTDs, "0")}</td>
            <td>${showLogStat(game.interceptions, "0")}</td>

            <td>${showLogStat(game.completions, "0")}</td>
            <td>${showLogStat(game.passAttempts, "0")}</td>

            <td>${showLogStat(game.rushingYards, "0")}</td>
            <td>${showLogStat(game.rushingAttempts, "0")}</td>
            <td>${showLogStat(game.rushingTDs, "0")}</td>

        `;

        return tr;

    }

    if (isRB) {

        tr.innerHTML = `

            <td>${formatGameDate(game.gameDate)}</td>
            <td>${game.opponent ?? "-"}</td>

            <td>${showLogStat(game.rushingYards, "0")}</td>
            <td>${showLogStat(game.rushingAttempts, "0")}</td>
            <td>${showLogStat(game.rushingTDs, "0")}</td>

            <td>${showLogStat(game.receptions, "0")}</td>
            <td>${showLogStat(game.receivingYards, "0")}</td>
            <td>${showLogStat(game.receivingTDs, "0")}</td>

        `;

        return tr;

    }

    if (isWR || isTE) {

        tr.innerHTML = `

            <td>${formatGameDate(game.gameDate)}</td>
            <td>${game.opponent ?? "-"}</td>

            <td>${showLogStat(game.receptions, "0")}</td>
            <td>${showLogStat(game.receivingYards, "0")}</td>
            <td>${showLogStat(game.receivingTDs, "0")}</td>

        `;

        return tr;
    }

    tr.innerHTML = `
        <td>${formatGameDate(game.gameDate)}</td>
        <td>${game.opponent ?? "-"}</td>
    `;

    return tr;

}

function createNBAGameLogRow(game) {

    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${formatGameDate(game.gameDate)}</td>
        <td>${game.opponent ?? "-"}</td>
        <td>${showLogStat(game.minutes, "-")}</td>
        <td>${showLogStat(game.points, "-")}</td>
        <td>${showLogStat(game.rebounds, "-")}</td>
        <td>${showLogStat(game.assists, "-")}</td>
        <td>${showLogStat(game.threes, "-")}</td>
        <td>${showLogStat(game.steals, "-")}</td>
        <td>${showLogStat(game.blocks, "-")}</td>
        <td>${showLogStat(game.turnovers, "-")}</td>
    `;

    return tr;
}

function createNHLGameLogRow(game) {

    const tr = document.createElement("tr");

    if (isNhlGoalie()) {
        const goalsAgainst = game.goalsAgainst === null || game.goalsAgainst === undefined || game.goalsAgainst === ""
            ? "—"
            : showLogStat(game.goalsAgainst, "—");
        tr.innerHTML = `
            <td>${formatGameDate(game.gameDate)}</td>
            <td>${game.opponent ?? "-"}</td>
            <td>${game.result || "—"}</td>
            <td>${showLogStat(game.saves, "0")}</td>
            <td>${goalsAgainst}</td>
            <td>${formatSavePercentage(game.savePct)}</td>
        `;
        return tr;
    }

    tr.innerHTML = `
        <td>${formatGameDate(game.gameDate)}</td>
        <td>${game.opponent ?? "-"}</td>
        <td>${showLogStat(game.goals, "0")}</td>
        <td>${showLogStat(game.assists, "0")}</td>
        <td>${showLogStat(game.points, "0")}</td>
        <td>${showLogStat(game.shotsOnGoal, "0")}</td>
        <td>${showLogStat(game.powerPlayPoints, "0")}</td>
        <td>${showLogStat(game.hits, "0")}</td>
        <td>${showLogStat(game.blockedShots, "0")}</td>
    `;

    return tr;
}

function getSportacularStarRating(score) {

    const number = Number(score);

    if (!Number.isFinite(number)) {
        return "☆☆☆☆☆";
    }

    let stars = 1;

    if (number >= 90) {
        stars = 5;
    } else if (number >= 80) {
        stars = 4;
    } else if (number >= 70) {
        stars = 3;
    } else if (number >= 60) {
        stars = 2;
    }

    return "★".repeat(stars) +
        "☆".repeat(5 - stars);
}

function featuredRating(value) {
    const numericStars = Number(value);
    if (!Number.isFinite(numericStars)) return "☆☆☆☆☆";
    const bounded = Math.max(0, Math.min(5, numericStars));
    const full = Math.floor(bounded);
    const half = bounded - full >= 0.5;
    return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(Math.max(0, 5 - full - (half ? 1 : 0)));
}

function featuredConfidence(prop) {
    const analytics = prop?.analytics ?? {};
    const best = player?.analytics?.bestProp ?? {};
    const raw = prop?.confidenceTier ?? analytics.confidence ?? prop?.confidence ?? best.confidence ?? player?.analytics?.confidence ?? "-";
    const sample = getTrendSampleSize(player?.trends?.[0] ?? null);
    if (sample !== null && sample < 3) return "Early";
    return raw === null || raw === undefined || String(raw).trim() === "" ? "-" : raw;
}

function setFeaturedParlay(prop) {
    const link = document.getElementById("top-prop-add");
    if (!link) return;
    if (!prop || playerGameHasStarted || typeof parlayPropHref !== "function") {
        link.hidden = true;
        return;
    }
    link.href = parlayPropHref({
        propType: prop.propType || prop.displayName,
        line: prop.line,
        recommendation: prop.analytics?.recommendation ?? prop.recommendation,
        sportsbook: prop.sportsbook,
        playerId: currentPlayerId,
        gameId: prop.gameId || ""
    }, currentLeague, player?.hero?.name || "");
    link.hidden = false;
}

function renderProps() {

    const section = document.getElementById(
        "player-props-section"
    );

    if (!section) return;

    section.hidden = false;

    if (!document.getElementById("player-board-link") && player?.hero?.name) {
        const header = section.querySelector(".section-header");
        if (header) {
            const link = document.createElement("a");
            link.id = "player-board-link";
            link.className = "card-link";
            link.href = `${currentLeague}-props.html?player=${encodeURIComponent(player.hero.name)}`;
            link.textContent = "All Props on the Board";
            header.appendChild(link);
        }
    }

    if (!player.props?.length) {

        section.hidden = false;

        const featuredProp =
            document.getElementById("featured-prop");

        if (featuredProp) {
            featuredProp.hidden = true;
            featuredProp.style.display = "none";
        }

        const grid =
            document.getElementById(
                "props-grid"
            );

        if (grid) {

            grid.innerHTML = `<p class="player-directory-message">${playerSlateGame
                ? "This player has a game on the slate, but no props are on the board yet."
                : "This player does not have a game on the current slate, so there are no props to show."}</p>`;

        }

        return;

    }

    section.hidden = false;

    const featuredProp =
        document.getElementById("featured-prop");

    if (featuredProp) {
        featuredProp.hidden = false;
        featuredProp.style.display = "";
    }

    const isActionableProp = prop => {

        const recommendation =
            String(
                prop?.analytics?.recommendation ??
                prop?.recommendation ??
                ""
            )
                .trim()
                .toLowerCase();

        return (
            recommendation === "over" ||
            recommendation === "under"
        );

    };

    const actionableProps =
        (player.props || []).filter(isActionableProp);

    /*
        D10Z — Backend-authoritative MLB Top Prop consumer

        player.analytics.bestProp is the authoritative Top Prop.

        Match that selection back to player.props by ID so the Top Prop
        section can use the complete prop record without independently
        selecting another candidate.

        Score matching remains a compatibility fallback only for older
        responses that do not provide a bestProp ID.

        Do NOT fall back to actionableProps[0]. If the backend does not
        provide a qualifying Top Prop, the frontend should display
        "No Recommended Play" rather than inventing its own selection.
    */

    const authoritativeBestProp =
        player.analytics?.bestProp ??
        null;

    const matchedBestProp =
        authoritativeBestProp?.id != null
            ? (
                actionableProps.find(
                    prop =>
                        prop?.id != null &&
                        String(prop.id) ===
                        String(authoritativeBestProp.id)
                ) ??
                null
            )
            : null;

    const legacyScoreMatchedProp =
        !matchedBestProp &&
        authoritativeBestProp?.id == null &&
        authoritativeBestProp?.score != null
            ? (
                actionableProps.find(
                    prop =>
                        prop?.sportacularScore != null &&
                        Number(prop.sportacularScore) ===
                        Number(authoritativeBestProp.score)
                ) ??
                null
            )
            : null;

    const topProp =
        matchedBestProp ??
        legacyScoreMatchedProp ??
        null;

    if (!topProp) {

        const topPropBadge =
            document.getElementById("top-prop-badge");

        if (topPropBadge) {
            topPropBadge.hidden = true;
            topPropBadge.style.display = "none";
        }

        const topPropEV =
            document.getElementById("top-prop-ev");

        const topPropTrendButton =
            document.getElementById("view-top-prop");

        if (topPropEV) {

            const evCircle =
                topPropEV.closest(".ev-circle");

            if (evCircle) {
                evCircle.style.display = "none";
            }

        }

        if (topPropTrendButton) {
            topPropTrendButton.style.display = "none";
        }

        setFeaturedParlay(null);

        renderFields({

            "top-prop-name":
                "No Recommended Play",

            "top-prop-player":
                player?.hero?.name || "-",

            "top-prop-score":
                "-",

            "top-prop-line":
                "-",

            "top-prop-odds":
                "-",

            "top-prop-book":
                "-",

            "top-prop-ev":
                "-",

            "top-prop-probability":
                "-",

            "top-prop-hit-rate":
                "-",

            "top-prop-rating":
                featuredRating(player?.analytics?.stars),

            "top-prop-confidence":
                featuredConfidence(null),

            "top-prop-recommendation":
                "No Play"

        });

    } else {

    const topPropEV =
        document.getElementById("top-prop-ev");

    const topPropTrendButton =
        document.getElementById("view-top-prop");

    if (topPropEV) {

        const evCircle =
            topPropEV.closest(".ev-circle");

        if (evCircle) {
            evCircle.style.display = "";
        }

    }

    if (topPropTrendButton) {
        if (nflHidesTrendTable()) {
            topPropTrendButton.style.display = "none";
        } else {
            topPropTrendButton.style.display = "";
            topPropTrendButton.onclick = () => {
                document.getElementById("trend-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
            };
        }
    }

    setFeaturedParlay(topProp);

    const topPropBadge =
        document.getElementById("top-prop-badge");

    const topPropRecommendation =
        String(
            topProp?.analytics?.recommendation ??
            topProp?.recommendation ??
            ""
        )
            .trim()
            .toLowerCase();

    const topPropIsActionable =
        topPropRecommendation === "over" ||
        topPropRecommendation === "under";

    if (topPropBadge) {

        topPropBadge.hidden =
            !topPropIsActionable;

        topPropBadge.style.display =
            topPropIsActionable
                ? ""
                : "none";

    }

    const analytics = topProp?.analytics ?? null;

    /*
        D10AA — Normalized MLB Top Prop metrics

        Keep the backend-authoritative Top Prop selection untouched.

        Once the authoritative prop has been matched back to player.props,
        consume the same normalized probability and edge fields used by
        the All Available Props cards.
    */

    const topPropProbability =
        topProp.bestModelProbability ??
        analytics?.probability ??
        topProp.probability ??
        null;

    const topPropModelEdge =
        topProp.sportacularEdge ??
        analytics?.modelEdge ??
        topProp.modelEdge ??
        null;

    const numericTopPropModelEdge =
        topPropModelEdge !== null &&
        topPropModelEdge !== undefined &&
        topPropModelEdge !== "" &&
        Number.isFinite(Number(topPropModelEdge))
            ? Number(topPropModelEdge)
            : null;

    console.log("Dashboard Best Prop:", player.analytics.bestProp);
    console.log("Displayed Top Prop:", topProp);

    console.log("Top Prop");
    console.log(topProp);

    renderFields({

    "top-prop-name":

        topProp.displayName || topProp.propType || "-",

    "top-prop-player":

        player?.hero?.name || "-",

    "top-prop-score":
        Number.isFinite(Number(topProp.sportacularScore ?? analytics?.sportacularScore ?? analytics?.score ?? topProp.score))
            ? Number(topProp.sportacularScore ?? analytics?.sportacularScore ?? analytics?.score ?? topProp.score).toFixed(2)
            : "-",

    "top-prop-line":

        topProp.line,

    "top-prop-odds":

        topProp.odds,

    "top-prop-book":

        formatProfileBook(topProp.sportsbook),

    "top-prop-ev":
        formatEdgePercent(topPropModelEdge),

    "top-prop-probability":
        formatProbability(topPropProbability),

    "top-prop-hit-rate":
        propHitRateFor(topProp),

    "top-prop-rating":
        featuredRating(player?.analytics?.stars),

    "top-prop-confidence":
        featuredConfidence(topProp),

    "top-prop-recommendation":
        analytics?.recommendation ??
        topProp.recommendation ??
        "-"

    });

    }

    const grid =
        document.getElementById(
            "props-grid"
        );

    if (!grid) return;

    grid.innerHTML = "";

    const visibleProps = player.props
        .filter((prop) => {
            const side = String(prop.recommendation ?? prop.bestSide ?? "").trim().toLowerCase();
            const propKey = `${String(prop.propType || prop.displayName || "").trim().toLowerCase()}|${Number(prop.line)}`;
            return (side === "over" || side === "under") && !closedPropKeys.has(propKey);
        })
        .sort((a, b) => (Number(b.sportacularScore) || -1) - (Number(a.sportacularScore) || -1));

    if (!visibleProps.length) {
        grid.innerHTML = `<p class="player-directory-message">${playerSlateGame
            ? "Props are posted, but none of them are an Over or Under play."
            : "This player's props are for a game that is already final, postponed, or cancelled."}</p>`;
        return;
    }

    const rows = visibleProps.map((prop) => {
        const analytics = prop.analytics ?? {};
        const recommendation = String(
            analytics.recommendation ??
            prop.recommendation ??
            prop.bestSide ??
            "No Play"
        ).trim();
        const hasValue = (value) => value !== null && value !== undefined && value !== "";
        const scoreNumber = hasValue(prop.sportacularScore ?? analytics.sportacularScore ?? analytics.score ?? prop.score)
            ? Number(prop.sportacularScore ?? analytics.sportacularScore ?? analytics.score ?? prop.score)
            : null;
        const score = Number.isFinite(scoreNumber) ? scoreNumber.toFixed(2) : "-";
        const line = hasValue(prop.line) ? prop.line : "-";
        const odds = hasValue(prop.odds) ? prop.odds : "-";
        const edge = formatEdgePercent(prop.sportacularEdge ?? analytics.modelEdge ?? prop.modelEdge);
        const parlay = playerGameHasStarted || typeof parlayPropHref !== "function"
            ? ""
            : `<a class="table-add-link" href="${parlayPropHref({
                propType: prop.propType || prop.displayName,
                line: prop.line,
                recommendation,
                sportsbook: prop.sportsbook,
                playerId: currentPlayerId,
                gameId: prop.gameId || ""
            }, currentLeague, player.hero?.name || "")}">Add</a>`;
        return `
            <tr>
                <td>${prop.displayName || prop.propType || "Prop"}</td>
                <td>${recommendation}</td>
                <td>${line}</td>
                <td>${odds}</td>
                <td>${score}</td>
                <td>${edge}</td>
                <td>${formatProfileBook(prop.sportsbook)}</td>
                <td>${parlay}</td>
            </tr>
        `;
    }).join("");

    grid.innerHTML = `
        <div class="odds-table-wrap pin-last-col">
            <table class="odds-table">
                <thead>
                    <tr>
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
        </div>
    `;
}

function getTrendVisualState(trend) {

    const score = Number(
        trend?.trendScore ??
        trend?.score
    );

    const strength = String(
        trend?.trendStrength ??
        trend?.strength ??
        ""
    )
        .trim()
        .toLowerCase();

    const risk = String(
        trend?.riskTier ??
        trend?.risk ??
        ""
    )
        .trim()
        .toLowerCase();

    let direction = "neutral";
    let icon = "➡️";
    let label = "Stable";

    /*
        D10O — Sample-size-aware momentum direction

        Do not characterize a player's momentum as Rising
        or Falling until at least 3 games are available.

        The underlying Trend Score remains untouched.
    */
    const directionSampleSize =
        getTrendSampleSize(trend);

    const hasEstablishedDirectionSample =
        directionSampleSize === null ||
        directionSampleSize >= 3;

    if (
        Number.isFinite(score) &&
        hasEstablishedDirectionSample
    ) {

        if (score >= 10) {
            direction = "positive";
            icon = "↗";
            label = "Rising";
        }

        else if (score <= -10) {
            direction = "negative";
            icon = "↘";
            label = "Falling";
        }
    }

    let strengthClass = "moderate";

    if (strength === "strong") {
        strengthClass = "strong";
    }

    else if (strength === "weak") {
        strengthClass = "weak";
    }

    let riskClass = "moderate";

    if (risk === "low") {
        riskClass = "low";
    }

    else if (risk === "high") {
        riskClass = "high";
    }

    return {
        direction,
        icon,
        label,
        strengthClass,
        riskClass
    };
}

async function fetchPlayerTrendHitRates() {
    const url = PLAYER_TREND_CSV[currentLeague];
    if (!url || !currentPlayerId) return {};

    const response = await fetch(url);
    if (!response.ok) return {};

    const rows = parseProfileCSV(await response.text());
    playerTrendRows = rows.filter((row) => String(row["Player ID"] || "").trim() === String(currentPlayerId));
    const rates = {};

    playerTrendRows.forEach((row) => {
        const stat = String(row["Stat Type"] || "").trim();
        const hitRate = String(row["Hit Rate Last 5"] || "").trim();
        if (stat && hitRate) rates[stat] = hitRate;
    });

    return rates;
}

async function profileFinalGameIds(league) {
    const url = PLAYER_SCHEDULE_CSV[league];
    if (!url) return new Set();
    const response = await fetch(url);
    if (!response.ok) return new Set();
    const rows = parseProfileCSV(await response.text());
    return new Set(
        rows
            .filter((row) => ["final", "complete", "completed", "postponed", "cancelled", "canceled"].includes(String(row.Status || "").trim().toLowerCase()))
            .map((row) => String(row["Game Id"] || "").trim())
            .filter(Boolean)
    );
}

function profileSheetDate(value) {
    const raw = String(value || "").trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
    const match = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (!match) return "";
    return `${match[3]}-${match[1].padStart(2, "0")}-${match[2].padStart(2, "0")}`;
}

function profileClosedStatus(status) {
    return ["final", "complete", "completed", "postponed", "cancelled", "canceled"].includes(String(status || "").trim().toLowerCase());
}

function profileKickoffDate(row) {
    const dated = profileSheetDate(row["Game Date"]);
    if (dated) return dated;
    const kick = String(row.Kickoff || row["Start Time"] || "").trim();
    if (!kick) return "";
    const parsed = new Date(kick);
    if (Number.isNaN(parsed.getTime())) return profileSheetDate(kick);
    return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Phoenix" }).format(parsed);
}

function findPlayerSlateGame(rows, teamName) {
    const name = String(teamName || "").trim().toLowerCase();
    if (!name) return null;
    const games = rows.filter((row) => {
        const away = String(row["Away Team"] || "").trim().toLowerCase();
        const home = String(row["Home Team"] || "").trim().toLowerCase();
        return away === name || home === name;
    });
    const open = games.filter((row) => !profileClosedStatus(row.Status));
    open.sort((a, b) => String(a.Kickoff || a["Start Time"] || a["Game Date"] || "").localeCompare(String(b.Kickoff || b["Start Time"] || b["Game Date"] || "")));
    return open[0] || null;
}

async function fetchPlayerPropHitRates() {
    const url = PLAYER_PROPS_CSV[currentLeague];
    closedPropKeys = new Set();
    if (!url || !currentPlayerId) return {};

    const response = await fetch(url);
    if (!response.ok) return {};

    const rows = parseProfileCSV(await response.text());
    const finals = await profileFinalGameIds(currentLeague).catch(() => new Set());
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Phoenix" }).format(new Date());
    const rates = {};

    rows.forEach((row) => {
        const playerId = String(row["Player Id"] || row["Player ID"] || "").trim();
        if (playerId !== String(currentPlayerId)) return;

        const propType = String(row["Prop Type"] || "").trim().toLowerCase();
        const line = Number(row["Line Value"]);
        const side = String(row["Best Side"] || "").trim().toLowerCase();
        const hitRate = String(row["Line Hit Rate"] || "").trim();
        const gameId = String(row["Game Id"] || "").trim();
        if (!propType || !Number.isFinite(line)) return;

        if (hitRate) rates[`${propType}|${line}|${side}`] = hitRate;
        if (profileSheetDate(row["Game Date"]) === today && gameId && finals.has(gameId)) {
            closedPropKeys.add(`${propType}|${line}`);
        }
    });

    return rates;
}

function propHitRateFor(prop) {
    const propType = String(prop.propType || prop.displayName || "").trim().toLowerCase();
    const line = Number(prop.line);
    const side = String(prop.recommendation || "").trim().toLowerCase();
    return propHitRates[`${propType}|${line}|${side}`] || "-";
}

function parseProfileCSV(text) {
    const lines = text.split(/\r?\n/).filter((line) => line.trim());
    if (lines.length < 2) return [];

    const parseLine = (line) => {
        const values = [];
        let current = "";
        let quoted = false;
        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            if (char === '"' && line[i + 1] === '"') {
                current += '"';
                i++;
            } else if (char === '"') {
                quoted = !quoted;
            } else if (char === "," && !quoted) {
                values.push(current.trim());
                current = "";
            } else {
                current += char;
            }
        }
        values.push(current.trim());
        return values;
    };

    const headers = parseLine(lines[0]);
    return lines.slice(1).map((line) => {
        const values = parseLine(line);
        const row = {};
        headers.forEach((header, index) => {
            row[header] = values[index] || "";
        });
        return row;
    });
}

function nflProfileTrendAllowed(statType) {
    const headers = new Set(nflCountingHeaders().map((header) => header.toLowerCase()));
    const name = String(statType || "").trim().toLowerCase();
    if (!name || !headers.size) return false;
    if (headers.has(name)) return true;
    const aliases = {
        "rush yards": "rushing yards",
        "rush attempts": "rushing attempts",
        "rush tds": "rushing tds",
        "rushing td": "rushing tds",
        "pass yards": "passing yards",
        "pass tds": "passing tds",
        "passing td": "passing tds",
        "receiving td": "receiving tds"
    };
    return headers.has(aliases[name] || "");
}

function nflHidesTrendTable() {
    if ((currentLeague || "").toLowerCase() !== "nfl") return false;
    return isNflKickerPlayer() || isNflDefensivePlayer() || !nflCountingHeaders().length;
}

function renderTrendCards() {
    
    console.log(
        "renderTrendCards player.trends[0]",
        player.trends?.[0]
    );

    const section = document.getElementById(
        "player-trends-section"
    );

    const grid = document.getElementById(
        "trend-grid"
    );

    if (!grid || !section) return;

    if (nflHidesTrendTable()) {
        section.hidden = true;
        grid.innerHTML = "";
        return;
    }

    let sourceRows = playerTrendRows;
    if ((currentLeague || "").toLowerCase() === "nfl") {
        sourceRows = sourceRows.filter((row) => nflProfileTrendAllowed(row["Stat Type"]));
    }
    if ((currentLeague || "").toLowerCase() === "nhl") {
        sourceRows = sourceRows.filter((row) => {
            const stat = String(row["Stat Type"] || "").trim().toLowerCase();
            if (stat.includes("power play")) return false;
            if (isNhlGoalie()) return stat === "saves";
            return stat !== "saves";
        });
        const goalsAllowed = goalieGoalsAllowedTrend();
        if (goalsAllowed) sourceRows = [...sourceRows, goalsAllowed];
    }

    if (!sourceRows.length) {

        section.hidden = false;

        grid.innerHTML = `<p class="player-directory-message">Sportacular has not generated any qualifying trends for this player yet. Check back after additional games have been played.</p>`;

        return;

    }

    section.hidden = false;

    const text = (value) => String(value ?? "")
        .replace(/&/g, "&" + "amp;")
        .replace(/</g, "&" + "lt;")
        .replace(/>/g, "&" + "gt;")
        .replace(/"/g, "&" + "quot;");

    const ranked = [...sourceRows].sort(
        (a, b) => Number(b["Trend Score"]) - Number(a["Trend Score"])
    );

    const body = ranked.map((row) => {
        const note = String(row["Trend Note"] || "").trim();
        const scoreRaw = row["Trend Score"];
        const score = scoreRaw === undefined || String(scoreRaw).trim() === "" ? "—" : formatTrendScore(scoreRaw);
        return `
            <tr>
                <td${note ? ` title="${text(note)}"` : ""}>${text(row["Stat Type"] || "Trend")}</td>
                <td>${text(row["Trend Strength"] || "—")}</td>
                <td>${text(row["Trend Direction"] || "—")}</td>
                <td>${text(score)}</td>
                <td>${text(formatAboveSeason(row["Above Season %"]) || "—")}</td>
                <td>${text(teamTrendWindowCell(row, "Last 3 Avg", "Hit Rate Last 3"))}</td>
                <td>${text(teamTrendWindowCell(row, "Last 5 Avg", "Hit Rate Last 5"))}</td>
                <td>${text(teamTrendWindowCell(row, "Last 10 Avg", "Hit Rate Last 10"))}</td>
                <td>${text(teamTrendWindowCell(row, "Season Avg"))}</td>
                <td>${text(row["Risk Tier"] || "—")}</td>
            </tr>
        `;
    }).join("");

    grid.innerHTML = `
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
                        <th>Risk</th>
                    </tr>
                </thead>
                <tbody>${body}</tbody>
            </table>
        </div>
    `;
}


// ------------------------------------------------------
// Utilities
// ------------------------------------------------------

function formatProfileBook(value) {
    const raw = String(value || "").trim();
    if (!raw) return "-";
    if (typeof displayBook === "function") {
        const named = displayBook(raw);
        return named === "—" ? "-" : named;
    }
    return raw;
}

function formatEdgePercent(value) {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return "-";
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
        return "-";
    }

    // Sportacular Edge is stored as a probability-point decimal.
    // Example:
    // 0.0997 -> 10.0%
    //
    // Preserve compatibility with older values that may already
    // be stored on a percentage scale.
    if (Math.abs(number) <= 1) {
        return `${(number * 100).toFixed(1)}%`;
    }

    if (Math.abs(number) <= 100) {
        return `${number.toFixed(1)}%`;
    }

    return "-";
}

function formatProbability(value) {

    // Preserve unavailable P15/P16 values.
    // Number(null) and Number("") both become 0,
    // which would incorrectly display missing data as 0.0%.
    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return "-";
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
        return "-";
    }

    // Probability stored as decimal:
    // 0.0851 -> 8.5%
    if (number >= 0 && number <= 1) {
        return `${(number * 100).toFixed(1)}%`;
    }

    // Probability already stored as percentage:
    // 8.51 -> 8.5%
    if (number > 1 && number <= 100) {
        return `${number.toFixed(1)}%`;
    }

    return "-";

}

function setText(id, value) {

    const element =
        document.getElementById(id);

    if (!element) return;

    element.textContent = value;

}

function renderFields(fields) {

    Object.entries(fields).forEach(

        ([id, value]) => {

            setText(id, value);

        }

    );

}

function formatStatValue(value, label = "") {

    /*
      Preserve genuinely unavailable values.

      Important:
      Number(null) === 0
      Number("") === 0

      Those conversions would make missing data
      look like a legitimate statistical zero.
    */
    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return "—";
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
        return value ?? "—";
    }

    const lower = String(label).toLowerCase();

    if (lower === "gaa" || lower.includes("goals against average") || lower === "era" || lower === "whip") {
        return number.toFixed(2);
    }

    if (lower === "avg" || lower === "obp" || lower === "slg") {
        return formatSavePercentage(number);
    }

    if (
        lower === "save %" ||
        lower === "sv%" ||
        lower.includes("save percentage") ||
        lower.includes("save pct")
    ) {
        return formatSavePercentage(number);
    }

    if (
        /\.\d{3,}/.test(String(value).trim()) &&
        typeof formatAtMostTwoDecimals === "function" &&
        lower !== "games" &&
        lower !== "games played"
    ) {
        return formatAtMostTwoDecimals(number, "—");
    }

    // Games should always be whole numbers
    if (
        lower === "games" ||
        lower === "games played"
    ) {
        return Math.round(number);
    }

    if (
        lower.includes("/ game") ||
        lower.includes("per game")
    ) {
        return number.toFixed(1);
    }

    // Integer stats
    if (
        Number.isInteger(number) ||
        Math.abs(number - Math.round(number)) < 0.001
    ) {
        return Math.round(number);
    }

    // Everything else gets one decimal
    return number.toFixed(1);

}

function createStatCard(label, value) {

    const card = document.createElement("article");

    card.className = "stat-card";

    card.innerHTML = `

        <span class="stat-label">

            ${label}

        </span>

        <span class="stat-value">

            ${formatStatValue(value, label)}

        </span>

    `;

    return card;

}

function getTrendSampleSize(trend = null) {

    const rawSampleSize =
        trend?.sampleSize ??
        trend?.games ??
        trend?.gamesPlayed ??
        player?.gameLogs?.length ??
        null;

    if (
        rawSampleSize === null ||
        rawSampleSize === undefined ||
        rawSampleSize === "" ||
        !Number.isFinite(Number(rawSampleSize))
    ) {
        return null;
    }

    return Math.max(
        0,
        Math.round(Number(rawSampleSize))
    );
}

function createSeasonPanel(panel) {

    const section = document.createElement("section");

    section.className = "stats-panel";

    const seasonDataAvailable =
        player?.dataAvailability?.seasonStats !== false;

    const rows = panel.stats.map(stat => {

        let value =
            seasonDataAvailable
                ? stat.value
                : null;

        /*
            D10K — Season Overview trend-strength consistency

            Keep the backend Trend Strength untouched.

            When the profile has fewer than 3 available games,
            display "Early" in the Season Overview Trend Metrics
            panel so it agrees with the Player Momentum cards.
        */

        const isTrendMetricsPanel =
            String(panel?.title || "")
                .trim()
                .toLowerCase() === "trend metrics";

        const isTrendStrengthRow =
            String(stat?.label || "")
                .trim()
                .toLowerCase() === "trend strength";

        const seasonTrendSampleSize =
            getTrendSampleSize(
                player?.trends?.[0] ?? null
            );

        if (
            isTrendMetricsPanel &&
            isTrendStrengthRow &&
            seasonTrendSampleSize !== null &&
            seasonTrendSampleSize < 3
        ) {
            value = "Early";
        }

        /*
            D10S — Season Overview Risk Tier consistency

            Preserve the backend Risk Tier, but when fewer than
            3 games are available display "Early" in the Season
            Overview Trend Metrics panel so it agrees with the
            Player Momentum cards.
        */

        const isRiskTierRow =
            String(stat?.label || "")
                .trim()
                .toLowerCase() === "risk tier";

        if (
            isTrendMetricsPanel &&
            isRiskTierRow &&
            seasonTrendSampleSize !== null &&
            seasonTrendSampleSize < 3
        ) {
            value = "Early";
        }

        const normalizedPanelTitle =
            String(panel?.title || "")
                .trim()
                .toLowerCase();

        const normalizedStatLabel =
            String(stat?.label || "")
                .trim()
                .toLowerCase();

        const formattedValue =
            formatStatValue(
                value,
                stat.label
            );

        let valueClass = "";

        if (normalizedPanelTitle === "trend metrics") {

            if (normalizedStatLabel === "trend strength") {

                const strengthClass =
                    String(formattedValue || "")
                        .trim()
                        .toLowerCase();

                if (
                    strengthClass === "strong" ||
                    strengthClass === "moderate" ||
                    strengthClass === "weak" ||
                    strengthClass === "early"
                ) {
                    valueClass =
                        `trend-badge trend-strength-${strengthClass}`;
                }
            }

            if (normalizedStatLabel === "risk tier") {

                const riskClass =
                    String(formattedValue || "")
                        .trim()
                        .toLowerCase();

                if (
                    riskClass === "low" ||
                    riskClass === "moderate" ||
                    riskClass === "high" ||
                    riskClass === "early"
                ) {
                    valueClass =
                        `trend-badge trend-risk-${riskClass}`;
                }
            }
        }

        return `

        <tr>

            <th scope="row">${stat.label}</th>

            <td class="${valueClass}">

                ${formattedValue}

            </td>

        </tr>
    `;

    }).join("");

    section.innerHTML = `

        <h3>

            ${panel.title}

        </h3>

        <div class="odds-table-wrap">

            <table class="odds-table odds-summary-table">

                <tbody>

                    ${rows}

                </tbody>

            </table>

        </div>

    `;

    return section;

}

function createInsightCard(insight) {

    const formatInsightNumber = (value, decimals = 1) => {
        if (value === null || value === undefined || value === "") return "-";
        const number = Number(value);
        return Number.isFinite(number) ? number.toFixed(decimals) : "-";
    };

    const rawInsightTrendScore = formatInsightNumber(insight.trendScore ?? insight.score);
    const insightSampleSize = getTrendSampleSize(insight);
    const displayTrendScore = rawInsightTrendScore === "-"
        ? "-"
        : (insightSampleSize !== null && insightSampleSize < 3)
            ? `${rawInsightTrendScore} (Early)`
            : rawInsightTrendScore;
    const displayTrendStrength = insightSampleSize !== null && insightSampleSize < 3
        ? "Early"
        : (insight.trendStrength ?? insight.strength ?? "-");
    const displayRisk = insightSampleSize !== null && insightSampleSize < 3
        ? "Early"
        : (insight.riskTier ?? insight.risk ?? "-");
    const text = (value) => String(value ?? "")
        .replace(/&/g, "&" + "amp;")
        .replace(/</g, "&" + "lt;")
        .replace(/>/g, "&" + "gt;");

    return `
        <tr>
            <td>${text(insight.title || "-")}</td>
            <td>${text(insight.text || "-")}</td>
            <td>${text(displayTrendScore)}</td>
            <td>${text(displayTrendStrength)}</td>
            <td>${text(displayRisk)}</td>
        </tr>
    `;
}

function renderInsights() {

    const section = document.getElementById(
        "analytics-insights-section"
    );

    const grid = document.getElementById(
        "analytics-insights-grid"
    );

    if (!grid || !section) return;

    if (!player.insights?.length) {

        section.hidden = true;

        return;

    }

    section.hidden = false;

    grid.innerHTML = `
        <div class="odds-table-wrap">
            <table class="odds-table">
                <thead>
                    <tr>
                        <th>Insight</th>
                        <th>Note</th>
                        <th>Trend Score</th>
                        <th>Strength</th>
                        <th>Risk</th>
                    </tr>
                </thead>
                <tbody>${player.insights.map(createInsightCard).join("")}</tbody>
            </table>
        </div>
    `;
}

function setupBackButtons() {

    const page =
        `${currentLeague}-props.html`;

    const top =
        document.getElementById("backLink");

    const bottom =
        document.getElementById("footerButton");

    if (top) {

        top.href = page;

    }

    if (bottom) {

        bottom.onclick = () => {

            window.location.href = page;

        };

    }

}