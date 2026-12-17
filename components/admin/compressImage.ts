/**
 * Shrinks big photos in the browser before upload (longest side at most `maxSize` px, WebP).
 * Safari can't write WebP and would return a huge PNG, so photos become JPEG there.
 * PNGs keep their transparency unless `opaque` is set.
 */
export async function compressImage(file: File, maxSize = 1600, quality = .86, opaque = false): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const encode = (type: string) => new Promise<Blob | null>(resolve => canvas.toBlob(resolve, type, quality));
  let blob = await encode("image/webp");
  if (blob?.type !== "image/webp" && (opaque || file.type !== "image/png")) blob = await encode("image/jpeg");
  return blob ?? file;
}
