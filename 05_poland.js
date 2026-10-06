const r = require("raylib");

function setup() {
    const world = {
        HEIGHT: 740,
        WIDTH: 1040,
        TITLE: "Poland",
        FPS: 60,
        flag: {
            numOfStrips: 50,
            gapWidth: 2,
        },
    };
    world.flag.stripWidth = Math.ceil(world.WIDTH / world.flag.numOfStrips - world.flag.gapWidth);
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
    r.SetTargetFPS(world.FPS);

    return world;
}

function checkIsPrime(n, divisor) {
    if (n < 2) return false;
    if (divisor > Math.sqrt(n)) return true;
    if (n % divisor === 0) return false;
    return checkIsPrime(n, divisor + 1);
}

function isPrime(n) {
    return checkIsPrime(n, 2);
}

function chooseColor(i) {
    return isPrime(i) ? r.RED : r.WHITE;
}

function drawPoland(world) {
    let stripX = world.flag.gapWidth / 2;
    let stripY = 0
    for (let i = 0; i <= world.flag.numOfStrips; i = i + 1) {
        let color = chooseColor(i);
        r.DrawRectangle(stripX, stripY, world.flag.stripWidth, world.HEIGHT, color);
        stripX = stripX + world.flag.stripWidth + world.flag.gapWidth;
    }
}

function draw(world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    drawPoland(world);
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