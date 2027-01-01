// dist/sequence.js?v=441
function classify(score) {
  if (!Number.isFinite(score) || score < 0 || score > 1) throw Error("incomplete");
  return score >= 0.75 ? "strong" : score < 0.5 ? "weak" : "unsure";
}
function describe(scores) {
  if (!scores.length) throw Error("incomplete");
  const counts = { strong: 0, weak: 0, unsure: 0 };
  for (const score of scores) counts[classify(score)]++;
  return verdict(counts, scores.length);
}
function verdict(counts, n) {
  if (!n) return "unsure";
  if (counts.strong >= Math.ceil(n * 0.6)) return "strong";
  if (counts.weak === n) return "weak";
  if (counts.strong) return "mixed";
  return "unsure";
}
function guard(signal) {
  if (signal.aborted) throw new DOMException("Canceled", "AbortError");
}
async function scanSequence({ samples, total, duration, first = 0, signal, draw, infer, progress, lanes = 1, onStartSummary, observer }) {
  if (!Number.isSafeInteger(total) || total < 1 || !Number.isFinite(duration) || duration <= 0 || !Number.isFinite(first) || ![1, 2, 3].includes(lanes)) throw Error("incomplete");
  const pending = [];
  const counts = { strong: 0, weak: 0, unsure: 0 };
  let submitted = 0, done = 0, last = -Infinity, until = -Infinity, dim = 0;
  async function consume() {
    const { lowDetail, end, answer, pic, time } = pending.shift();
    const result = await answer;
    guard(signal);
    if (result.error) throw result.error;
    const decision = classify(result.score);
    observer?.add(pic, result.score, time - first);
    if (lowDetail) dim++;
    else counts[decision]++;
    done++;
    if (onStartSummary && total > 16 && done === 12) {
      const useful2 = done - dim;
      onStartSummary(useful2 < 8 ? "unsure" : verdict(counts, useful2));
    }
    progress(done, total, Math.min(duration, Math.max(0, end - first)));
    guard(signal);
  }
  guard(signal);
  progress(0, total, 0);
  for await (const sample of samples) {
    let pic, time;
    const lane = submitted % lanes;
    try {
      guard(signal);
      time = sample.timestamp;
      if (!Number.isFinite(time) || time < last || submitted >= total) throw Error("incomplete");
      if (!submitted && Math.abs(time - first) > 2e-3) throw Error("incomplete");
      last = time;
      until = Math.max(until, time + (sample.duration || 0));
      pic = draw(sample, lane);
    } finally {
      sample.close();
    }
    const answer = Promise.resolve(infer(pic.data, lane, time)).then((score) => ({ score }), (error) => ({ error }));
    pending.push({ pic, time, lowDetail: pic.dim, end: until, answer });
    submitted++;
    if (pending.length === lanes) await consume();
  }
  while (pending.length) await consume();
  guard(signal);
  if (done !== total || until - first + 0.01 < duration) throw Error("incomplete");
  const useful = total - dim;
  return {
    level: useful < Math.ceil(total * 0.6) ? "unsure" : verdict(counts, useful),
    count: done,
    dim,
    duration
  };
}
function photoRegions(w, h) {
  if (![w, h].every((n2) => Number.isInteger(n2) && n2 > 0)) throw Error("incomplete");
  if (w === h) return [[0, 0, w, h]];
  const wide = w > h, short = Math.min(w, h), long = Math.max(w, h);
  const n = Math.min(9, 1 + 2 * Math.ceil((long / short - 1) / 1.5));
  const span = Math.max(short, Math.ceil(long / n));
  return Array.from({ length: n }, (_, i) => {
    const offset = Math.round((long - span) * i / (n - 1));
    return wide ? [offset, 0, span, short] : [0, offset, short, span];
  });
}
function photoLevel(scores, total) {
  if (!scores.length || scores.length < Math.ceil(total * 0.6)) return "unsure";
  const types = scores.map(classify);
  if (types.includes("weak") && types.includes("strong")) return "mixed";
  return describe(scores);
}

export {
  classify,
  describe,
  guard,
  scanSequence,
  photoRegions,
  photoLevel
};
