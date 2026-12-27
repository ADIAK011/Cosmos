import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

async function dl(url, destRel) {
  const res = await fetch(url.replace(/^http:\/\//i, "https://"), {
    headers: { "User-Agent": "COSMOS-App/1.0" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.promises.writeFile(path.join(ROOT, "public", destRel), buf);
  console.log(`[saved] ${destRel} (${Math.round(buf.length / 1024)} KB) <- ${url}`);
}

async function nasaAsset(id, destRel) {
  const meta = await fetch(`https://images-api.nasa.gov/search?nasa_id=${encodeURIComponent(id)}`).then((r) => r.json());
  const title = meta?.collection?.items?.[0]?.data?.[0]?.title || id;
  const manifest = await fetch(`https://images-api.nasa.gov/asset/${encodeURIComponent(id)}`).then((r) => r.json());
  const urls = (manifest?.collection?.items || []).map((i) => i.href);
  const pick =
    urls.find((u) => /~medium\.jpe?g$/i.test(u)) ||
    urls.find((u) => /~large\.jpe?g$/i.test(u)) ||
    urls.find((u) => /\.jpe?g$/i.test(u) && !/~thumb/i.test(u));
  if (!pick) throw new Error(`No jpg for ${id}`);
  console.log(`  title for ${id}: "${title}"`);
  await dl(pick, destRel);
}

async function run() {
  // Eagle Nebula ghostly pillars (verified from previous search!)
  await nasaAsset("PIA15260", "images/deep-space/eagle-nebula.jpg");
  // Chandra X-ray Observatory official Vela Pulsar jet (public domain NASA/CXC)
  try {
    await dl("https://chandra.harvard.edu/photo/2013/vela/vela_lg.jpg", "images/deep-space/neutron-star.jpg");
  } catch (e) {
    console.log("chandra fallback:", e.message);
    await nasaAsset("PIA20970", "images/deep-space/neutron-star.jpg");
  }
}

run();
