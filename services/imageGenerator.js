import {createCanvas, loadImage} from 'canvas';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

const OUT_PATH= process.env.SUMMARY_IMAGE_PATH || 'cache/summary.png';

 const generateSummaryImage = async (countries, lastRefreshedAt) => {
   // Defensive defaults: callers may pass undefined — treat as empty list
   if (!Array.isArray(countries)) countries = [];
   if (!lastRefreshedAt) lastRefreshedAt = Date.now();
    const width = 1200;
    const height = 630;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#111';
    ctx.font = 'bold 36px Sans';
    ctx.fillText('Countries Summary', 40, 60);

    ctx.font = '20px Sans';
    ctx.fillText(`Total Countries: ${countries.length}`, 40, 110);

    ctx.fillText(`Last Refreshed: ${new Date(lastRefreshedAt).toLocaleString()}`, 40, 145);

     ctx.font = "18px Sans";
  ctx.fillText("Top 5 countries by estimated GDP:", 40, 190);

  // top 5
  const sorted = countries
    .filter((c) => typeof c.estimated_gdp === "number" && !Number.isNaN(c.estimated_gdp))
    .sort((a, b) => b.estimated_gdp - a.estimated_gdp)
    .slice(0, 5);

  let y = 230;
  ctx.font = "16px Sans";
  for (const c of sorted) {
    const gdpText = Number(c.estimated_gdp).toLocaleString(undefined, { maximumFractionDigits: 2 });
    ctx.fillText(`${c.name} — ${gdpText}`, 60, y);
    y += 30;
  }
  // create cache dir if missing
  const dir = OUT_PATH.split("/").slice(0, -1).join("/");
  if (dir && !fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const buffer = canvas.toBuffer("image/png");
  fs.writeFileSync(OUT_PATH, buffer);
  return OUT_PATH;
};

export default generateSummaryImage;

