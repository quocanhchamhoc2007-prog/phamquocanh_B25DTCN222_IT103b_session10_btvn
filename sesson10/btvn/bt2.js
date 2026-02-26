const player = {
    name: "me si",
    position: "fw",
    goals: 36,
    assists: 18,
    matchesPlayed: 36,
};

const addPerformanceScore = (player) => {
    const hieusuat =
        (player.goals + player.assists) / player.matchesPlayed;

    player.performancePerMatch = Number(hieusuat.toFixed(2));
    player.isKeyPlayer = player.performancePerMatch >= 1.0;

    console.log(player);
};

addPerformanceScore(player);