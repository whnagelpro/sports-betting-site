// ======================================================
// Sportacular Analytics
// Game Log Mapper
// ======================================================

function mapGameLogs(gameLogs, position) {

    if (!Array.isArray(gameLogs)) {
        return [];
    }

    const isPitcher = ["SP", "RP", "P", "CL"].includes(
        (position || "").toUpperCase()
    );

    return gameLogs.map(log => {

        if (isPitcher) {

            return {
                gameDate: log["Game Date"],
                gameId: log["Game ID"],
                opponent: log["Opponent"],

                strikeouts: Number(
                    log["Pitcher Strikeouts"] || 0
                ),

                outs: Number(
                    log["Pitcher Outs"] || 0
                ),

                earnedRuns: Number(
                    log["Pitcher Earned Runs"] || 0
                ),

                hitsAllowed: Number(
                    log["Pitcher Hits Allowed"] || 0
                ),

                walks: Number(
                    log["Pitcher Walks"] || 0
                ),

                wins: log["Wins"] === undefined || log["Wins"] === "" ? null : Number(log["Wins"]),
                losses: log["Losses"] === undefined || log["Losses"] === "" ? null : Number(log["Losses"]),

                raw: log
            };
        }

        // --------------------------------------------------
        // NBA PLAYER GAME LOG
        // --------------------------------------------------

        if (
            log["Points"] !== undefined ||
            log["Rebounds"] !== undefined ||
            log["Assists"] !== undefined
        ) {

            return {

                gameDate: log["Game Date"],

                gameId: log["Game ID"],

                opponent: log["Opponent"],

                minutes: Number(
                    log["Minutes"] || 0
                ),

                points: Number(
                    log["Points"] || 0
                ),

                rebounds: Number(
                    log["Rebounds"] || 0
                ),

                assists: Number(
                    log["Assists"] || 0
                ),

                threes: Number(
                    log["Threes"] || 0
                ),

                steals: Number(
                    log["Steals"] || 0
                ),

                blocks: Number(
                    log["Blocks"] || 0
                ),

                turnovers: Number(
                    log["Turnovers"] || 0
                ),

                pra:
                    Number(log["Points"] || 0) +
                    Number(log["Rebounds"] || 0) +
                    Number(log["Assists"] || 0),

                raw: log

            };

        }

        if (
            log["Passing Yards"] !== undefined ||
            log["Rushing Yards"] !== undefined ||
            log["Receiving Yards"] !== undefined
        ) {

            return {

                gameDate: log["Game Date"],

                gameId: log["Game ID"],

                opponent: log["Opponent"],

                passingYards: Number(log["Passing Yards"] || 0),

                passingTDs: Number(log["Passing TDs"] || 0),

                interceptions: Number(log["Interceptions"] || 0),

                completions: Number(log["Completions"] || 0),

                passAttempts: Number(log["Pass Attempts"] || 0),

                rushingYards: Number(log["Rushing Yards"] || 0),

                rushingAttempts: Number(log["Rushing Attempts"] || 0),

                rushingTDs: Number(log["Rushing TDs"] || 0),

                receptions: Number(log["Receptions"] || 0),

                receivingYards: Number(log["Receiving Yards"] || 0),

                receivingTDs: Number(log["Receiving TDs"] || 0),

                raw: log

            };

        }

        return {
            gameDate: log["Game Date"],
            gameId: log["Game ID"],
            opponent: log["Opponent"],

            hits: Number(
                log["Hits"] || 0
            ),

            runs: Number(
                log["Runs"] || 0
            ),

            rbis: Number(
                log["RBIs"] || 0
            ),

            homeRuns: Number(
                log["Home Runs"] || 0
            ),

            totalBases: Number(
                log["Total Bases"] || 0
            ),

            strikeouts: Number(
                log["Strikeouts"] || 0
            ),

            walks: Number(
                log["Walks"] || 0
            ),

            stolenBases: Number(
                log["Stolen Bases"] || 0
            ),

            hitsRunsRBIs: Number(
                log["Hits + Runs + RBIs"] || 0
            ),

            atBats: log["At Bats"] === undefined || log["At Bats"] === "" ? null : Number(log["At Bats"]),
            hitByPitch: log["Hit By Pitch"] === undefined || log["Hit By Pitch"] === "" ? null : Number(log["Hit By Pitch"]),
            sacFlies: log["Sac Flies"] === undefined || log["Sac Flies"] === "" ? null : Number(log["Sac Flies"]),

            raw: log
        };
    });
}

export {
    mapGameLogs
};