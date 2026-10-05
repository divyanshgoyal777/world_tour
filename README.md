# World Tour

All commands below are run from the **project root** — the `world-tour/` directory that
holds the `.js` files and this README:

```
world-tour/            ← project root
├── 01_spain.js
├── 02_spanish_gap.js
├── ...
├── 12_athens_aires.js
├── images/
├── .gitignore
└── README.md
```

## Install the raylib package

Run this once, at the root:

```bash
npm install raylib
```

This creates `node_modules/` at the root.

## How to run a program

From the root, pass the file you want to run to `node`:

```bash
node 01_spain.js
```

Any of the numbered files works the same way:

```bash
node 03_barcelona.js
node 06_italy.js
```

## Keep node_modules in .gitignore

Keep `node_modules/` out of git. Add the below line in `.gitignore` at the root:

```
node_modules/
```