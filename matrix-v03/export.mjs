// Exportador local para a composição HyperFrames em canvas único.
// Busca a timeline pausada quadro a quadro e passa a superfície para o encoder.
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
const require = createRequire(import.meta.url);
const pp = require(process.env.PUPPETEER_CORE || "puppeteer-core");
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const [out, from = "0", to] = process.argv.slice(2);
const { dur } = JSON.parse(readFileSync("timing.json"));
const start = Math.round(+from * 30),
  end = Math.round((to ? +to : dur) * 30);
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
  const page = await chrome.newPage();
  await page.setViewport({ width: 1280, height: 720 });
  page.on("pageerror", (e) => {
    throw e;
  });
  await page.goto(new URL("index.html", import.meta.url).href);
  await page.evaluate(() => window.__hf.buildReady.arte);
  const encoder = spawn(
    "ffmpeg",
    [
      "-nostdin",
      "-loglevel",
      "error",
      "-n",
      "-f",
      "image2pipe",
      "-framerate",
      "30",
      "-vcodec",
      "mjpeg",
      "-threads",
      "2",
      "-i",
      "pipe:0",
      "-ss",
      String(start / 30),
      "-t",
      String((end - start) / 30),
      "-i",
      "assets/mix.wav",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-preset",
      "veryfast",
      "-threads",
      "2",
      "-crf",
      "20",
      "-g",
      "90",
      "-c:a",
      "aac",
      "-b:a",
      "144k",
      "-ar",
      "48000",
      "-movflags",
      "+faststart",
      resolve(out),
    ],
    { stdio: ["pipe", "inherit", "inherit"] },
  );
  const done = once(encoder, "exit");
  for (let n = start; n < end; n += 6) {
    const batch = await page.evaluate(
      ([n, end]) => {
        const frames = [];
        for (let j = n; j < Math.min(n + 6, end); j++) {
          window.__timelines.matrix.seek(j / 30, false);
          frames.push(
            document
              .getElementById("praca")
              .toDataURL("image/jpeg", 0.956)
              .split(",")[1],
          );
        }
        return frames;
      },
      [n, end],
    );
    for (let frame of batch)
      if (!encoder.stdin.write(Buffer.from(frame, "base64")))
        await once(encoder.stdin, "drain");
    if ((n - start) % 900 === 0) console.log(n, end);
  }
  encoder.stdin.end();
  if ((await done)[0]) throw Error("Falha no encoder");
} finally {
  await chrome.close();
}
