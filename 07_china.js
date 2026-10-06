const r = require("raylib");

function setup() {
    const world = {
        HEIGHT: 800,
        WIDTH: 800,
        TITLE: "China",
        FPS: 60,
        matrix: {
            row: 10,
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

function chooseColor(row, col) {
    return ((row + col) % 2 !== 0) ? r.RED : r.GOLD;
}

function drawChina(world) {
    for (let row = 0; row <= world.matrix.row; row++) {
        const cellY = row * world.matrix.cellHeight;
        for (let col = 0; col <= world.matrix.col; col++) {
            const cellX = col * world.matrix.cellWidth;
            const color = chooseColor(row, col);
            r.DrawRectangle(cellX, cellY, world.matrix.cellWidth, world.matrix.cellHeight, color);
        }
    }
}

function draw(world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    drawChina(world);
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