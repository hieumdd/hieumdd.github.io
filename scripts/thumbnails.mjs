import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const worksDir = "public/images/works";
const width = 1200;
const height = 675;

const allThumbnails = () =>
  fs
    .readdirSync(worksDir)
    .map((slug) => path.join(worksDir, slug, "thumbnail.svg"))
    .filter((file) => fs.existsSync(file));

const files = process.argv.length > 2 ? process.argv.slice(2) : allThumbnails();

for (const file of files) {
  const output = file.replace(/\.svg$/, ".png");
  await sharp(file, { density: 144 }).resize(width, height, { fit: "cover" }).png({ compressionLevel: 9 }).toFile(output);
  console.log(`${file} -> ${output}`);
}
