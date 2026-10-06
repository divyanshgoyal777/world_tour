const r = require("raylib");

function setup() {
    const world = {
        HEIGHT: 440,
        WIDTH: 440,
        TITLE: "Spanish Gap",
        FPS: 60,
        flag: {
            numOfStrips: 10,
            stripY: 0,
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
    return i % 2 === 0 ? r.GOLD : r.RED;
}

function drawSpanishGap(world) {
    let stripX = world.flag.gapWidth / 2;
    for (let i = 0; i < world.flag.numOfStrips; i = i + 1) {
        let color = chooseColor(i);
        r.DrawRectangle(stripX, world.flag.stripY, world.flag.stripWidth, world.HEIGHT, color);
        stripX = stripX + world.flag.stripWidth + world.flag.gapWidth;
    }
}

function draw(world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);
    drawSpanishGap(world);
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