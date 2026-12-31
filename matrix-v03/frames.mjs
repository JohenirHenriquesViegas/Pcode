import { createRequire } from "node:module";
import fs from "node:fs";
const pp = createRequire(import.meta.url)(process.env.PUPPETEER_CORE);
const chrome = await pp.launch({
  executablePath: process.env.HF_CHROME,
  headless: "shell",
  args: [
    "--disable-dev-shm-usage",
    "--no-sandbox",
    "--disable-gpu",
    "--allow-file-access-from-files",
  ],
});
try {
  let p = await chrome.newPage();
  p.on("pageerror", console.error);
  await p.goto(new URL("index.html", import.meta.url).href);
  await p.evaluate(() => window.__hf.buildReady.arte);
  let data = await p.evaluate(([start, end]) => {
    let shots = film.cuts
      .filter((a) => a.s >= start && a.s <= end)
      .flatMap((a) => [a.t + 0.21, a.t + a.d * 0.72]);
    let c = document.createElement("canvas");
    c.width = 1200;
    c.height = 135 * Math.ceil(shots.length / 5);
    let ctx = c.getContext("2d");
    shots.forEach((t, j) => {
      draw(t);
      ctx.drawImage(
        document.querySelector("canvas"),
        (j % 5) * 240,
        Math.floor(j / 5) * 135,
        240,
        135,
      );
    });
    return c.toDataURL("image/jpeg", 0.9).split(",")[1];
  }, process.argv.slice(2));
  fs.writeFileSync(
    "/tmp/opencode/s" + process.argv[2] + ".jpg",
    Buffer.from(data, "base64"),
  );
} finally {
  await chrome.close();
}
