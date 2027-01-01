import {
  guard
} from "./doris-chunk-NKZJPNI2.js";

// dist/read-video.js?v=441
import { Input, BlobSource, MP4, QTFF, WEBM, VideoSampleSink } from "./vision/mediabunny-1.66.8.mjs";
async function openVideo(file, signal) {
  guard(signal);
  if (typeof VideoDecoder === "undefined") throw Error("codec");
  const input = new Input({ source: new BlobSource(file), formats: [MP4, QTFF, WEBM] });
  let disposed = false;
  function close() {
    if (disposed) return;
    disposed = true;
    signal.removeEventListener("abort", close);
    input.dispose();
  }
  signal.addEventListener("abort", close, { once: true });
  try {
    const track = await input.getPrimaryVideoTrack();
    if (!track || !await track.canDecode()) throw Error("codec");
    guard(signal);
    const stats = await track.computePacketStats();
    const first = await track.getFirstTimestamp(), end = await track.computeDuration();
    guard(signal);
    if (!stats.packetCount || end <= first || !Number.isFinite(end)) throw Error("incomplete");
    const sink = new VideoSampleSink(track);
    return {
      total: stats.packetCount,
      first,
      duration: end - first,
      samples: sink.samples(),
      atTimes: (times) => new VideoSampleSink(track).samplesAtTimestamps(times),
      close
    };
  } catch (e) {
    close();
    guard(signal);
    throw Error(e.message === "codec" ? "codec" : "incomplete");
  }
}
export {
  openVideo
};
