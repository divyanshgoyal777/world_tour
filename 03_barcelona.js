const r = require("raylib");

function setup() {
    const world = {
        HEIGHT: 440,
        WIDTH: 440,
        TITLE: "Barcelona",
        FPS: 60,
        flag: {
            numOfStrips: 10,
            gapWidth: 4,
        },
    };
    world.flag.stripWidth = Math.ceil(world.WIDTH / world.flag.numOfStrips - world.flag.gapWidth);
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
    r.SetTargetFPS(world.FPS);

    return world;
}

function chooseColor(i) {
    return i % 3 === 1 ? r.RED : r.GOLD;
}

function drawBarcelona(world) {
    let stripX = world.flag.gapWidth / 2;
    let stripY = 0
    for (let i = 0; i < world.flag.numOfStrips; i = i + 1) {
        let color = chooseColor(i);
        r.DrawRectangle(stripX, stripY, world.flag.stripWidth, world.HEIGHT, color);
        stripX = stripX + world.flag.stripWidth + world.flag.gapWidth;
    }
}

function draw(world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);
    drawBarcelona(world);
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