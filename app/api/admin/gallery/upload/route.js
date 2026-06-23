// POST /api/admin/gallery/upload — multipart image upload.
// Uploads through the Admin SDK to Firebase Storage (so the bucket stays
// private to clients) and returns a public download URL to store on the
// gallery doc's `src` field.
import { randomUUID } from "crypto";
import sharp from "sharp";
import { verifyAdmin } from "../../../../lib/adminAuth";
import { getBucket } from "../../../../lib/firebaseAdmin";

export const runtime = "nodejs";

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export async function POST(req) {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }

  let form;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ ok: false, error: "Expected multipart form data" }, { status: 400 });
  }

  const file = form.get("file");
  if (!file || typeof file === "string") {
    return Response.json({ ok: false, error: "No file provided" }, { status: 400 });
  }
  if (!ALLOWED.includes(file.type)) {
    return Response.json({ ok: false, error: "Unsupported image type" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return Response.json({ ok: false, error: "Image exceeds 8 MB" }, { status: 400 });
  }

  // Optional folder so non-gallery images (logo/hero/services) stay organised
  // in Storage. Sanitised + defaults to "gallery" to preserve old behaviour.
  const rawFolder = form.get("folder");
  const folder =
    typeof rawFolder === "string" && rawFolder
      ? rawFolder.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 30) || "gallery"
      : "gallery";

  try {
    const raw = Buffer.from(await file.arrayBuffer());

    // Compress to WebP (max 1920px wide, quality 82) — keeps file size small
    // so Firebase Storage serves fast and Next.js optimizer has less to fetch.
    const compressed = await sharp(raw)
      .resize({ width: 1920, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();

    const safe = (file.name || "image").replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 40);
    const objectPath = `${folder}/${Date.now()}-${safe}.webp`;

    // A Firebase download token yields a public, stable URL that works even
    // with uniform bucket-level access (no ACLs / public-bucket needed).
    const token = randomUUID();
    const bucket = getBucket();
    const blob = bucket.file(objectPath);
    await blob.save(compressed, {
      metadata: {
        contentType: "image/webp",
        // Public long-lived cache so CDN edges serve instantly after first hit.
        cacheControl: "public, max-age=31536000",
        metadata: { firebaseStorageDownloadTokens: token },
      },
      resumable: false,
    });

    const url = `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(objectPath)}?alt=media&token=${token}`;
    return Response.json({ ok: true, url });
  } catch (err) {
    console.error("[admin/gallery/upload] failed:", err.message);
    return Response.json({ ok: false, error: "Upload failed: " + err.message }, { status: 500 });
  }
}
