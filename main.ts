import * as fs from "node:fs";
import * as path from "node:path";

const line =
  "DEAR I LEFT CAPS LOCK ON AGAIN. YOUR COUSIN THINKS I'M SHOUTING ABOUT THE MEATLOAF. I AM. IT'S DRY.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
