import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

async function dl(url, destRel) {
  const res = await fetch(url, {
    headers: { "User-Agent": "COSMOS-Educational-WebApp/1.0" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 5000) throw new Error(`Too small: ${buf.length}`);
  const p = path.join(ROOT, "public", destRel);
  await fs.promises.mkdir(path.dirname(p), { recursive: true });
  await fs.promises.writeFile(p, buf);
  console.log(`[ok] ${destRel} (${Math.round(buf.length / 1024)} KB)`);
}

async function nasaById(nasaId, destRel) {
  const res = await fetch(`https://images-api.nasa.gov/asset/${encodeURIComponent(nasaId)}`);
  if (!res.ok) throw new Error(`asset HTTP ${res.status} for ${nasaId}`);
  const json = await res.json();
  const items = (json?.collection?.items || []).map((i) => i.href);
  const pick =
    items.find((u) => /~medium\.jpe?g$/i.test(u)) ||
    items.find((u) => /~large\.jpe?g$/i.test(u)) ||
    items.find((u) => /\.jpe?g$/i.test(u) && !/~thumb/i.test(u));
  if (!pick) throw new Error(`no jpg in asset ${nasaId}`);
  await dl(pick.replace(/^http:\/\//i, "https://"), destRel);
}

async function run() {
  const tasks = [
    // Official ESO Event Horizon Telescope Sagittarius A* (CC BY 4.0)
    () => dl("https://cdn.eso.org/images/screen/eso2208-eht-mwa.jpg", "images/deep-space/sagittarius-a.jpg"),
    // JWST Pillars of Creation official STScI image
    () => dl("https://stsci-opo.org/STScI-01GFNN3PWJZB4RXYTH3M8M2Z9W.jpg", "images/deep-space/pillars-of-creation.jpg"),
    // Eagle Nebula spire official NASA/ESA asset
    () => nasaById("GSFC_20171208_Archive_e001435", "images/deep-space/eagle-nebula.jpg"),
    // Hubble iconic portrait in orbit over Earth (STS-125)
    () => nasaById("sts125-s-040", "images/missions/hubble.jpg"),
    // Chandra Vela Pulsar X-ray jet (PIA16420 / official NASA)
    () => nasaById("PIA16695", "images/deep-space/neutron-star.jpg"),
    // JWST golden primary mirror close-up
    () => nasaById("GSFC_20171208_Archive_e000253", "images/missions/jwst.jpg"),
    // Orion Nebula iconic Hubble full mosaic (PIA08653)
    () => nasaById("PIA08653", "images/deep-space/orion-nebula.jpg"),
  ];

  for (const t of tasks) {
    try {
      await t();
    } catch (err) {
      console.error("[fail]", err.message);
    }
  }
}

run();
