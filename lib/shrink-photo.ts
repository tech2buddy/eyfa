/**
 * Phone cameras take photos of 4 to 12 MB, over our 5 MB limit and expensive to send on mobile data. Before uploading,
 * large photos are resized on the phone itself to a size where a document is still easy to read. PDFs and small images
 * are sent as they are. If the browser cannot read the image, the original is returned and the normal checks apply.
 */
const LONGEST_SIDE = 2400;
const LEAVE_ALONE = 1.5 * 1024 * 1024;

export async function shrinkPhoto(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  const accepted = file.type === "image/jpeg" || file.type === "image/png";
  if (accepted && file.size <= LEAVE_ALONE) return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, LONGEST_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    // See-through PNG areas would turn black in a JPG.
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.86));
    if (!blob || (accepted && blob.size >= file.size)) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}
