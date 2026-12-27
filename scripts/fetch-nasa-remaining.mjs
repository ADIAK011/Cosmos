import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "COSMOS-App/1.0" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function fetchNasa(query, destRelPath, preferTerms = []) {
  const data = await fetchJson(
    `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image&page_size=20`
  );
  const items = data?.collection?.items || [];
  if (items.length === 0) throw new Error(`No NASA results for "${query}"`);

  let chosen = items[0];
  if (preferTerms.length > 0) {
    const scored = items
      .map((item) => {
        const text = `${item.data?.[0]?.title || ""} ${item.data?.[0]?.description || ""}`.toLowerCase();
        const score = preferTerms.reduce((acc, term) => acc + (text.includes(term.toLowerCase()) ? 1 : 0), 0);
        return { item, score };
      })
      .sort((a, b) => b.score - a.score);
    chosen = scored[0].item;
  }

  let url = chosen.links?.find((l) => l.rel === "preview")?.href;
  if (chosen.href) {
    try {
      const m = await fetchJson(chosen.href);
      if (Array.isArray(m)) {
        url =
          m.find((u) => /~medium\.jpe?g$/i.test(u)) ||
          m.find((u) => /~large\.jpe?g$/i.test(u)) ||
          m.find((u) => /\.jpe?g$/i.test(u) && !/~thumb/i.test(u)) ||
          url;
      }
    } catch {}
  }

  const res = await fetch(url.replace(/^http:\/\//i, "https://"), {
    headers: { "User-Agent": "COSMOS-App/1.0" },
  });
  if (!res.ok) throw new Error(`Download HTTP ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  const destPath = path.join(ROOT, "public", destRelPath);
  await fs.promises.mkdir(path.dirname(destPath), { recursive: true });
  await fs.promises.writeFile(destPath, buffer);
  console.log(
    `[nasa] ${destRelPath} (${Math.round(buffer.length / 1024)} KB) <- ${chosen.data?.[0]?.nasa_id} "${chosen.data?.[0]?.title?.slice(0, 56)}"`
  );
}

async function run() {
  const jobs = [
    ["Andromeda Galaxy", "images/deep-space/andromeda.jpg", ["M31", "galaxy", "spiral"]],
    ["Orion Nebula", "images/deep-space/orion-nebula.jpg", ["Hubble", "M42", "mosaic"]],
    ["Crab Nebula", "images/deep-space/crab-nebula.jpg", ["Hubble", "Webb", "M1"]],
    ["Pillars of Creation", "images/deep-space/pillars-of-creation.jpg", ["Webb", "NIRCam", "Eagle"]],
    ["Eagle Nebula", "images/deep-space/eagle-nebula.jpg", ["spire", "Hubble", "M16"]],
    ["Sagittarius A*", "images/deep-space/sagittarius-a.jpg", ["Event Horizon Telescope", "black hole", "EHT"]],
    ["Cassiopeia A", "images/deep-space/supernova-remnant.jpg", ["Webb", "NIRCam", "supernova"]],
    ["Vela pulsar", "images/deep-space/neutron-star.jpg", ["Chandra", "jet", "neutron"]],
    ["SMACS 0723", "images/deep-space/galaxy-cluster.jpg", ["Webb", "deep field", "cluster"]],
    ["Hubble Servicing Mission 4", "images/missions/hubble.jpg", ["Hubble", "Earth", "orbit"]],
    ["Neptune Full Disk", "images/missions/voyager-2.jpg", ["Voyager", "Neptune", "PIA"]],
  ];

  let failed = 0;
  for (const [q, dest, prefer] of jobs) {
    try {
      await fetchNasa(q, dest, prefer);
    } catch (e) {
      failed++;
      console.error(`[fail] ${dest}:`, e.message);
    }
  }
  console.log(`\nNASA fetch complete. Failed: ${failed}`);
}

run();
