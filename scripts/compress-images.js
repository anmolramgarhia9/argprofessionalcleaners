// One-off: compress the default photos in public/images in place.
// The originals are 3-4MB phone JPEGs; this resizes to max 1600px wide and
// re-encodes (mozjpeg q80) — typically a 90%+ size cut with no visible loss.
// The logo PNG is shrunk too. Re-run safely; already-small files are skipped.
//
// Run: node scripts/compress-images.js
// (Revert with `git checkout public/images` if you don't like the result.)
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const DIR = path.join(__dirname, "..", "public", "images");
const MAX_W = 1600;       // plenty for full-width display + retina
const LOGO_MAX_W = 512;   // logo is shown ~50px; 512 covers retina + OG use
const SKIP_UNDER = 350 * 1024; // don't bother re-compressing small files

(async () => {
  const files = fs.readdirSync(DIR).filter((f) => /\.(jpe?g|png)$/i.test(f));
  let before = 0, after = 0, done = 0, skipped = 0;

  for (const file of files) {
    const full = path.join(DIR, file);
    const size = fs.statSync(full).size;
    before += size;
    if (size < SKIP_UNDER) { after += size; skipped++; continue; }

    const isPng = /\.png$/i.test(file);
    const isLogo = /logo/i.test(file);
    const buf = fs.readFileSync(full);
    let img = sharp(buf).rotate(); // respect EXIF orientation

    if (isPng || isLogo) {
      img = img.resize({ width: LOGO_MAX_W, withoutEnlargement: true });
      img = isPng
        ? img.png({ compressionLevel: 9, quality: 80, palette: true })
        : img.jpeg({ quality: 82, mozjpeg: true });
    } else {
      img = img
        .resize({ width: MAX_W, withoutEnlargement: true })
        .jpeg({ quality: 80, mozjpeg: true });
    }

    const out = await img.toBuffer();
    // Only overwrite if we actually saved space.
    if (out.length < size) {
      fs.writeFileSync(full, out);
      after += out.length;
      done++;
    } else {
      after += size;
      skipped++;
    }
  }

  const mb = (n) => (n / 1024 / 1024).toFixed(1);
  console.log(`Compressed ${done} file(s), skipped ${skipped}.`);
  console.log(`Total: ${mb(before)} MB -> ${mb(after)} MB (saved ${mb(before - after)} MB)`);
})().catch((e) => { console.error("Compress failed:", e.message); process.exit(1); });
