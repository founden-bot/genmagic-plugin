// Runnable starter: Estimate ($0) -> Storyboard -> Batch Video -> Voiceover -> Free MP4 Join
// npm install genmagic@0.6.0
// Free API key ($0.50 starter credit): https://genmagic.co/get-api-key?utm_source=github&utm_medium=starter-kit
import GenMagic from "genmagic";

const gm = new GenMagic(); // reads GENMAGIC_API_KEY
const dryRun = !process.argv.includes("--run");

const quote = await gm.estimate({
  model: "google/veo-3.1-lite",
  count: 6,
  duration: 5,
  resolution: "720p",
  generateAudio: false,
});
console.log("Upfront quote ($0):", JSON.stringify(quote, null, 2));

if (dryRun) {
  console.log("\nDry run complete. Pass --run with GENMAGIC_API_KEY set to render and join the film.");
  process.exit(0);
}

const board = await gm.createStoryboard(
  "A minimalist coffee roaster opens at sunrise in Tokyo: 6 vertical shots following one barista from roasting beans to pouring golden latte art.",
  { scenes: 6, aspectRatio: "9:16", videoModel: "google/veo-3.1-lite", duration: 5, resolution: "720p" },
);
console.log("Storyboard ready:", board.id, "scenes:", board.scenes?.length);

const filmed = await gm.batch(board.batch.items, {
  type: "video",
  model: board.batch.model,
  aspectRatio: "9:16",
  duration: 5,
  resolution: "720p",
  maxTotalCents: 400,
});
const voice = await gm.speech(
  "Every morning starts before the street wakes up. One roast, one pour, six moments in warm morning light.",
  { model: "openai/gpt-audio-mini", voice: "nova" },
);
const film = await gm.joinVideos({ batch: filmed.id, audioUrl: voice.url, clipVolume: 0.25 });
console.log("Finished MP4 ($0 join):", film.url);
