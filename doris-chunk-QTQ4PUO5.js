import {
  classify,
  describe,
  guard
} from "./doris-chunk-NKZJPNI2.js";

// dist/quick.js?v=441
function sampleTimes(first, duration) {
  if (!Number.isFinite(first) || !Number.isFinite(duration) || duration <= 0) throw Error("incomplete");
  return Array.from({ length: 8 }, (_, i) => first + duration * (i + 0.5) / 8);
}
async function quickScan({ first, duration, atTimes, signal, lanes, draw, infer, progress }) {
  const times = sampleTimes(first, duration);
  const cache = /* @__PURE__ */ new Map(), seen = /* @__PURE__ */ new Set(), scores = [], jobs = [];
  let n = 0;
  async function flush() {
    const batch = jobs.splice(0);
    const values = await Promise.allSettled(batch.map(async ({ time, data, dim }, lane) => {
      guard(signal);
      const pixels = data.slice();
      const score = await infer(data, lane);
      classify(score);
      return { time, pixels, score, dim };
    }));
    guard(signal);
    for (const result of values) {
      if (result.status !== "fulfilled") throw result.reason;
      const { time, pixels, score, dim } = result.value;
      cache.set(time, { pixels, score });
      if (!dim) scores.push(score);
    }
    n += values.length;
    progress(n, times.length);
  }
  progress(0, times.length);
  try {
    for await (const frame of atTimes(times)) {
      if (!frame) continue;
      try {
        guard(signal);
        const time = frame.timestamp;
        if (!Number.isFinite(time) || time < first - 2e-3 || time >= first + duration || seen.has(time)) continue;
        seen.add(time);
        const { data, dim } = draw(frame, jobs.length);
        jobs.push({ time, data, dim });
      } finally {
        frame.close();
      }
      if (jobs.length === lanes) await flush();
    }
    if (jobs.length) await flush();
  } catch (error) {
    guard(signal);
    cache.clear();
    return { cache };
  }
  guard(signal);
  let level = seen.size === times.length && scores.length >= 6 ? describe(scores) : null;
  if (level === "mixed" && scores.filter((x) => classify(x) === "strong").length >= 3) level = "sampleSignal";
  return { level, cache };
}
function takePrediction(cache, time, data) {
  const hit = cache?.get(time);
  if (!hit) return;
  cache.delete(time);
  if (hit.pixels.length !== data.length) return;
  for (let i = 0; i < data.length; i++) if (data[i] !== hit.pixels[i]) return;
  return hit.score;
}
export {
  quickScan,
  sampleTimes,
  takePrediction
};
