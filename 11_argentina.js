const r = require("raylib");

function setup() {
    const world = {
        HEIGHT: 800,
        WIDTH: 800,
        TITLE: "Argentina",
        FPS: 60,
        matrix: {
            row: 11,
            col: 11,
        },
    };

    world.matrix.cellHeight = world.HEIGHT / world.matrix.row;
    world.matrix.cellWidth = world.WIDTH / world.matrix.col;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
    r.SetTargetFPS(world.FPS);

    return world;
}

function chooseColor(i, j) {
    return ((i % 5 === j % 5 && i % 5 !== 0) || (i + j) % 5 === 0 && i % 5 !== 0) ? r.WHITE : r.SKYBLUE;
    // const str = "" + i + j;
    // return ((str % 11 === 0 && str % 5 !== 0) || (str % 9 === 1 && str % 5 !== 0)) ? r.WHITE : r.SKYBLUE;
    // return ((i % 5 === j && i % 5 !== 0) || (j % 5 === i && j % 5 !== 0) || (i == j && str % 5 !== 0)) ? r.WHITE : r.SKYBLUE;
    // return (i == j && str % 5 !== 0) ? r.WHITE : r.SKYBLUE;
}

function drawArgentina(world) {
    for (let i = 0; i <= world.matrix.row; i++) {
        const cellY = i * world.matrix.cellHeight;
        for (let j = 0; j <= world.matrix.col; j++) {
            const cellX = j * world.matrix.cellWidth;
            const color = chooseColor(i, j);
            r.DrawRectangle(cellX, cellY, world.matrix.cellWidth, world.matrix.cellHeight, color);
        }
    }
}

function draw(world) {
    r.BeginDrawing();
    r.ClearBackground(r.SKYBLUE);

    drawArgentina(world);

    r.EndDrawing();
}

function loop(world) {
    while (!r.WindowShouldClose()) {
        // No update!
        draw(world);
    }
}

function main() {
    const world = setup();
    loop(world);
}

main();