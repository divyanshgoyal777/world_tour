const r = require("raylib");

function setup() {
    const world = {
        HEIGHT: 740,
        WIDTH: 1000,
        TITLE: "Italy",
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

function fizzBuzz(n) {
    const isFizz = (n % 3 === 0);
    const isBuzz = (n % 5 === 0);
    if (isFizz && isBuzz) return { color1: r.RED, color2: r.GREEN };
    if (isFizz) return { color1: r.GREEN };
    if (isBuzz) return { color1: r.RED };
    return { color1: r.WHITE };
}

function chooseColor(i) {
    return fizzBuzz(i);
}

function drawGradientRect(stripX, stripY, w, c) {
    r.DrawRectangleGradientV(stripX, stripY, w.flag.stripWidth, w.HEIGHT, c.color1, c.color2);
}

function drawItaly(world) {
    let stripX = world.flag.gapWidth / 2;
    const stripY = 0;

    for (let i = 0; i <= world.flag.numOfStrips; i = i + 1) {
        let color = chooseColor(i);
        if (color.color2) {
            drawGradientRect(stripX, stripY, world, color);
        } else {
            r.DrawRectangle(stripX, stripY, world.flag.stripWidth, world.HEIGHT, color.color1);
        }
        stripX = stripX + world.flag.stripWidth + world.flag.gapWidth;
    }
}

function draw(world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    drawItaly(world);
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