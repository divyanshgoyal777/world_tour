function setup() {
    const world = {}
    return world
}

function draw(world) {
}

function loop() {
    while(!r.WindowShouldClose()) {
    // no update!
        draw(world);
    }
}

function main() {
    const world = setup()
    loop(world);
}