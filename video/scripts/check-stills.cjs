const { bundle } = require("@remotion/bundler");
const {
  renderStill,
  selectComposition,
  openBrowser,
} = require("@remotion/renderer");
const fs = require("node:fs");
(async () => {
  fs.mkdirSync("out/stills", { recursive: true });
  const url = await bundle({ entryPoint: require.resolve("../src/index.ts") });
  const browser = await openBrowser("chrome");
  try {
    const composition = await selectComposition({
      serveUrl: url,
      id: "FatalMistakes",
      puppeteerInstance: browser,
    });
    console.log(composition.durationInFrames, composition.props);
    const cues = JSON.parse(
      fs
        .readFileSync("src/cues.ts", "utf8")
        .split("=")[1]
        .replace(/;\s*$/, "")
        .replace(/,\s*]/g, "]"),
    );
    const shots = [
      [0, 6],
      [0, 2, 5, 7, 10, 14],
      [1, 4, 6],
      [0, 11, 12, 16],
      [4, 8, 9, 11, 13],
      [1, 4, 5, 6],
      [1, 3, 5, 7],
      [1, 7, 12, 13],
    ];
    for (const [i, section] of composition.props.sections.entries()) {
      for (const j of shots[i]) {
        const seconds =
          cues[i][j] +
          (i === 5 && j === 5 ? -1.5 : i === 2 && j === 6 ? 7 : 1.5);
        const frame =
          section.from +
          Math.min(section.durationInFrames - 1, Math.round(seconds * 30));
        const output = "out/stills/fm-" + (i + 1) + "-" + j + ".png";
        await renderStill({
          composition,
          serveUrl: url,
          frame,
          output,
          scale: 0.25,
          puppeteerInstance: browser,
        });
        console.log(output, frame);
      }
    }
  } finally {
    await browser.close({ silent: true });
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
