const r = require("raylib");

function setup() {
    const world = {
        HEIGHT: 880,
        WIDTH: 880,
        TITLE: "Athens Aires",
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
    if (i >= j) {
        return (j % 2 === 1) ? r.SKYBLUE : r.WHITE;
    }
    return ((i + j) % 2 === 1) ? r.SKYBLUE : r.WHITE
}

function drawAthensAires(world) {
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
    r.ClearBackground(r.WHITE);

    drawAthensAires(world);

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