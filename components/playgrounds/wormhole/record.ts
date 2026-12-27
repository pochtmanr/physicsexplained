/**
 * Saves what the canvas shows as a video, with the browser's own recorder. The
 * picture is copied to a second canvas first, so captions can be written on it
 * and the size stays fixed while the window changes.
 */
export type Aspect = "free" | "16:9" | "9:16" | "1:1";

export const ASPECTS: Record<Exclude<Aspect, "free">, [number, number]> = {
  "16:9": [16, 9],
  "9:16": [9, 16],
  "1:1": [1, 1],
};

/** Size of the video: 1080 lines or columns, whichever is the short side. */
export function videoSize(aspect: number): [number, number] {
  const even = (n: number) => Math.round(n / 2) * 2;
  return aspect >= 1 ? [even(1080 * Math.min(aspect, 2.4)), 1080] : [1080, even(1080 / Math.max(aspect, 0.42))];
}

const TYPES = ["video/mp4;codecs=avc1.640033", "video/mp4;codecs=avc1.4d0033", "video/mp4", "video/webm;codecs=vp9", "video/webm"];

const videoType = () =>
  typeof MediaRecorder === "undefined" || typeof HTMLCanvasElement.prototype.captureStream !== "function"
    ? undefined
    : TYPES.find((type) => MediaRecorder.isTypeSupported(type));

export const canRecord = () => videoType() !== undefined;

export interface Caption {
  text: string;
  /** 0 to 1. */
  alpha: number;
}

function drawCaption(ctx: CanvasRenderingContext2D, caption: Caption, width: number, height: number, font: string, rtl: boolean) {
  if (caption.alpha < 0.01 || !caption.text) return;
  const size = Math.round(Math.min(width, height) * (width >= height ? 0.036 : 0.042));
  ctx.save();
  ctx.font = `500 ${size}px ${font}`;
  ctx.direction = rtl ? "rtl" : "ltr";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  const most = width * (width >= height ? 0.62 : 0.84);
  const lines: string[] = [];
  for (const word of caption.text.split(" ")) {
    const longer = lines.length ? `${lines[lines.length - 1]} ${word}` : word;
    if (lines.length && ctx.measureText(longer).width <= most) lines[lines.length - 1] = longer;
    else lines.push(word);
  }
  ctx.globalAlpha = caption.alpha;
  ctx.fillStyle = "#FFFFFF";
  ctx.shadowColor = "rgba(0,0,0,0.9)";
  ctx.shadowBlur = size * 0.6;
  const bottom = height * (width >= height ? 0.92 : 0.86);
  lines.forEach((line, i) => ctx.fillText(line, width / 2, bottom - (lines.length - 1 - i) * size * 1.35));
  ctx.restore();
}

export class VideoRecorder {
  private readonly canvas = document.createElement("canvas");
  private readonly ctx: CanvasRenderingContext2D;
  private readonly recorder: MediaRecorder;
  private readonly chunks: Blob[] = [];
  private readonly type: string;

  constructor(
    aspect: number,
    private readonly font: string,
    private readonly rtl: boolean,
    private readonly name: string,
    onStop: () => void,
  ) {
    const type = videoType();
    const ctx = this.canvas.getContext("2d", { alpha: false });
    if (!type || !ctx) throw new Error("This browser cannot record a canvas");
    this.type = type;
    this.ctx = ctx;
    [this.canvas.width, this.canvas.height] = videoSize(aspect);
    const stream = this.canvas.captureStream(60);
    this.recorder = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 24_000_000 });
    this.recorder.ondataavailable = (event) => {
      if (event.data.size) this.chunks.push(event.data);
    };
    const finish = (save: boolean) => {
      for (const track of stream.getTracks()) track.stop();
      if (save && this.chunks.length) this.save();
      onStop();
    };
    this.recorder.onstop = () => finish(true);
    this.recorder.onerror = (event) => {
      console.error("[wormhole] recording failed", event);
      finish(false);
    };
    this.recorder.start(1000);
  }

  /** Call right after the picture is drawn, in the same frame. */
  frame(source: HTMLCanvasElement, caption: Caption | null) {
    if (this.recorder.state !== "recording") return;
    const { ctx, canvas } = this;
    // Cover the frame, whatever shape the source is.
    const k = Math.max(canvas.width / source.width, canvas.height / source.height);
    const w = source.width * k;
    const h = source.height * k;
    ctx.drawImage(source, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    if (caption) drawCaption(ctx, caption, canvas.width, canvas.height, this.font, this.rtl);
  }

  stop() {
    if (this.recorder.state !== "inactive") this.recorder.stop();
  }

  private save() {
    const url = URL.createObjectURL(new Blob(this.chunks, { type: this.type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${this.name}.${this.type.startsWith("video/mp4") ? "mp4" : "webm"}`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }
}
