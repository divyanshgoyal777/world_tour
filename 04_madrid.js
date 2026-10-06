const r = require("raylib");

function setup() {
    const world = {
        HEIGHT: 440,
        WIDTH: 440,
        TITLE: "Madrid",
        FPS: 60,
        flag: {
            numOfStrips: 20,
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
    return (i % 2 === 0 && (i % 3 === 2 || i % 3 === 0)) ? r.RED : r.GOLD;
}

function drawMadrid(world) {
    let stripX = world.flag.gapWidth / 2;
    let stripY = 0
    for (let i = 1; i <= world.flag.numOfStrips; i = i + 1) {
        let color = chooseColor(i);
        r.DrawRectangle(stripX, stripY, world.flag.stripWidth, world.HEIGHT, color);
        stripX = stripX + world.flag.stripWidth + world.flag.gapWidth;
    }
}

function draw(world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);
    drawMadrid(world);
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