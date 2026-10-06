const r = require("raylib");

function setup() {
    const world = {
        HEIGHT: 800,
        WIDTH: 800,
        TITLE: "Kung fu",
        FPS: 60,
        matrix: {
            row: 16,
            col: 16,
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
    const sum = i + j
    if (sum % 5 === 2 || sum % 5 === 4) {
        return r.GOLD;
    }
    if (sum % 5 === 3) {
        return r.WHITE;
    }
    return r.RED
}

function drawkungfu(world) {
    let side = 0;
    for (let i = 0; i <= world.matrix.row; i++) {
        const cellY = i * world.matrix.cellHeight;
        side = side + 2;
        for (let j = 0; j <= world.matrix.col; j++) {
            const cellX = j * world.matrix.cellWidth;
            const color = chooseColor(i, j + side);
            r.DrawRectangle(cellX, cellY, world.matrix.cellWidth, world.matrix.cellHeight, color);
        }
    }
}

function draw(world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    drawkungfu(world);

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