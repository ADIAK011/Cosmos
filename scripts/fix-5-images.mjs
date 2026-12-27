import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

async function getJson(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "COSMOS-App/1.0" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.json();
}

async function download(url, destRel) {
  const res = await fetch(url.replace(/^http:\/\//i, "https://"), {
    headers: { "User-Agent": "COSMOS-App/1.0" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const full = path.join(ROOT, "public", destRel);
  await fs.promises.mkdir(path.dirname(full), { recursive: true });
  await fs.promises.writeFile(full, buf);
  console.log(`[saved] ${destRel} (${Math.round(buf.length / 1024)} KB) <- ${url}`);
}

async function nasaAsset(id, destRel) {
  const meta = await getJson(`https://images-api.nasa.gov/search?nasa_id=${encodeURIComponent(id)}`);
  const title = meta?.collection?.items?.[0]?.data?.[0]?.title || id;
  const manifest = await getJson(`https://images-api.nasa.gov/asset/${encodeURIComponent(id)}`);
  const urls = (manifest?.collection?.items || []).map((i) => i.href);
  const pick =
    urls.find((u) => /~medium\.jpe?g$/i.test(u)) ||
    urls.find((u) => /~large\.jpe?g$/i.test(u)) ||
    urls.find((u) => /\.jpe?g$/i.test(u) && !/~thumb/i.test(u));
  if (!pick) throw new Error(`No jpg for ${id}`);
  console.log(`  title for ${id}: "${title}"`);
  await download(pick, destRel);
}

async function searchNasa(q) {
  const data = await getJson(
    `https://images-api.nasa.gov/search?q=${encodeURIComponent(q)}&media_type=image&page_size=6`
  );
  console.log(`\n=== Search: ${q} ===`);
  for (const it of data?.collection?.items || []) {
    const d = it.data?.[0];
    console.log(`  ${d?.nasa_id} | ${d?.title}`);
  }
}

async function run() {
  // Exact verified NASA/ESA/Chandra IDs
  await searchNasa("Eagle Nebula pillars");
  await searchNasa("Webb primary mirror cleanroom");
  await searchNasa("Vela pulsar X-ray");
  await searchNasa("PIA15416 Andromeda");
  await searchNasa("Andromeda GALEX");

  // Directly fetch known iconic assets
  try {
    await nasaAsset("PIA15416", "images/deep-space/andromeda.jpg");
  } catch (e) { console.log("andromeda fallback:", e.message); }

  try {
    await nasaAsset("GSFC_20171208_Archive_e001023", "images/missions/jwst.jpg");
  } catch (e) { console.log("jwst fallback:", e.message); }

  try {
    await nasaAsset("PIA00438", "images/deep-space/eagle-nebula.jpg");
  } catch (e) { console.log("eagle fallback:", e.message); }

  try {
    await nasaAsset("PIA12113", "images/deep-space/neutron-star.jpg");
  } catch (e) { console.log("vela fallback:", e.message); }

  // Dark-background Aditya-L1 photo/render from Wikimedia
  try {
    const wiki = await getJson(
      "https://commons.wikimedia.org/w/api.php?action=query&titles=File:Aditya-L1_black.jpg&prop=imageinfo&iiprop=url&iiurlwidth=1280&format=json"
    );
    const page = Object.values(wiki?.query?.pages || {})[0];
    const url = page?.imageinfo?.[0]?.thumburl || page?.imageinfo?.[0]?.url;
    if (url) await download(url, "images/missions/aditya-l1.jpg");
  } catch (e) {
    console.log("aditya-l1 black fallback:", e.message);
  }
}

run();
