import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One reusable formula: verbatim face + light locks, slots, scenes, checklist.
const entry = `INES DUARTE: paste FACE+LIGHT verbatim first; never paraphrase/age/mirror.
FACE: 43, long oval, jaw .72x cheek width; hazel eyes 1 eye-width apart; 18mm scar outer LEFT brow; 3mm mole below RIGHT mouth; straight nose, lower lip fuller, 2mm teeth gap; center-part black hair, 2cm silver streak RIGHT temple, low braid.
LIGHT/STYLE: matte gouache, dry-brush, no gloss; palette #1E2A32 #C96F4A #E8DCC8 #5F7A6A; key 3200K camera-left 45/30deg, 3:1; teal rim right; catchlights 10 o'clock.
USE: [FACE][LIGHT]+[POSE=3/4][WEAR=rust jacket][CAM=85mm waist-up][SCENE=ferry dawn]; change slots only. Negative: younger/symmetrical/beauty-filter/flipped scar/extra fingers.
SCENES: 1 ferry engine room. 2 flooded tram, waist-deep, key left. 3 mirrored lift, infinite Ineses, each scar LEFT/mole RIGHT, unmirrored.
CHECK: pass only if scar L, mole R, eye-gap=1 eye, streak R, catchlight 10, key left, 4 colours, 5 fingers; else reject+regenerate, never edit FACE. Same woman, same light; only the world moves.`;

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
