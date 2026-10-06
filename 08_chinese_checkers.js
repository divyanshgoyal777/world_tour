const r = require("raylib");

function setup() {
    const world = {
        HEIGHT: 800,
        WIDTH: 800,
        TITLE: "Chinese Checkers",
        FPS: 60,
        matrix: {
            row: 8,
            col: 8,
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
    return ((i + j) % 3 === 1) ? r.RED : r.GOLD;
}

function drawChineseCheckers(world) {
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
    r.ClearBackground(r.BLACK);

    drawChineseCheckers(world);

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