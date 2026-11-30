/**
 * Browser only: makes a photo small enough to mail. JPEG, PNG and WebP larger than SHRINK_ABOVE_BYTES or wider/taller
 * than MAX_SIDE are redrawn at most MAX_SIDE px on the long side. PNG/WebP become WebP (keeps transparency for logos)
 * where the browser can encode it, JPEG stays JPEG. GIF (may be animated), SVG, PDF and Word are sent as they are.
 * The smaller of original and redrawn file wins; any failure keeps the original (the size check then decides).
 */
const MAX_SIDE = 2000;
const SHRINK_ABOVE_BYTES = 600_000;
const QUALITY = 0.85;
const SHRINKABLE = new Set(["image/jpeg", "image/png", "image/webp"]);

function encode(canvas: HTMLCanvasElement, type: string): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, QUALITY));
}

function renamed(name: string, type: string): string {
  const base = name.includes(".") ? name.slice(0, name.lastIndexOf(".")) : name;
  return `${base}.${type === "image/webp" ? "webp" : type === "image/png" ? "png" : "jpg"}`;
}

export async function shrinkImage(file: File): Promise<File> {
  if (!SHRINKABLE.has(file.type)) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size <= SHRINK_ABOVE_BYTES) {
      bitmap.close();
      return file;
    }
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("no 2d context");
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    const wanted = file.type === "image/jpeg" ? "image/jpeg" : "image/webp";
    let blob = await encode(canvas, wanted);
    // Safari before 17 cannot encode WebP and hands back PNG; keep that only when it is still smaller.
    if (blob && blob.type !== wanted && wanted === "image/webp") blob = await encode(canvas, "image/png");
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], renamed(file.name, blob.type), { type: blob.type, lastModified: file.lastModified });
  } catch (error) {
    console.warn("[next-steps] could not shrink an image, sending it as it is", error);
    return file;
  }
}
