import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "COSMOS-Educational-WebApp/1.0" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function downloadFile(url, destRelPath) {
  const destPath = path.join(ROOT, "public", destRelPath);
  const res = await fetch(url, {
    headers: { "User-Agent": "COSMOS-Educational-WebApp/1.0" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  if (buffer.length < 4096) throw new Error(`Too small (${buffer.length}B) for ${destRelPath}`);
  await fs.promises.mkdir(path.dirname(destPath), { recursive: true });
  await fs.promises.writeFile(destPath, buffer);
  console.log(`[ok] ${destRelPath} (${Math.round(buffer.length / 1024)} KB)`);
}

async function fetchNasa(query, destRelPath) {
  const data = await fetchJson(
    `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image&page_size=8`
  );
  const item = data?.collection?.items?.[0];
  if (!item) throw new Error(`No NASA result for "${query}"`);
  let url = item.links?.find((l) => l.rel === "preview")?.href;
  if (item.href) {
    try {
      const m = await fetchJson(item.href);
      if (Array.isArray(m)) {
        url =
          m.find((u) => /~medium\.jpe?g$/i.test(u)) ||
          m.find((u) => /~large\.jpe?g$/i.test(u)) ||
          m.find((u) => /\.jpe?g$/i.test(u) && !/~thumb/i.test(u)) ||
          url;
      }
    } catch {}
  }
  await downloadFile(url.replace(/^http:\/\//i, "https://"), destRelPath);
  console.log(`     -> ${item.data?.[0]?.nasa_id} "${item.data?.[0]?.title?.slice(0, 60)}"`);
}

async function fetchWikiSearch(searchQuery, destRelPath, width = 1280) {
  const searchUrl = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srnamespace=6&srsearch=${encodeURIComponent(searchQuery)}&srlimit=5&format=json`;
  const data = await fetchJson(searchUrl);
  const hits = data?.query?.search || [];
  for (const hit of hits) {
    if (!/\.(jpe?g|png)$/i.test(hit.title)) continue;
    const infoData = await fetchJson(
      `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(hit.title)}&prop=imageinfo&iiprop=url|mime&iiurlwidth=${width}&format=json`
    );
    const page = Object.values(infoData?.query?.pages || {})[0];
    const info = page?.imageinfo?.[0];
    if (info && info.mime?.startsWith("image/")) {
      await downloadFile(info.thumburl || info.url, destRelPath);
      console.log(`     -> ${hit.title}`);
      return;
    }
  }
  throw new Error(`No Wikimedia image for "${searchQuery}"`);
}

async function run() {
  const jobs = [
    () => fetchWikiSearch("Andromeda Galaxy (with h-alpha)", "images/deep-space/andromeda.jpg"),
    () => fetchWikiSearch("Orion Nebula Hubble 2006", "images/deep-space/orion-nebula.jpg"),
    () => fetchWikiSearch("Crab Nebula Hubble", "images/deep-space/crab-nebula.jpg"),
    () => fetchWikiSearch("Pillars of Creation NIRCam JWST", "images/deep-space/pillars-of-creation.jpg"),
    () => fetchWikiSearch("Eagle nebula pillars spire hubble", "images/deep-space/eagle-nebula.jpg"),
    () => fetchWikiSearch("Sagittarius A* EHT", "images/deep-space/sagittarius-a.jpg"),
    () => fetchWikiSearch("Cassiopeia A JWST NIRCam", "images/deep-space/supernova-remnant.jpg"),
    () => fetchWikiSearch("Vela pulsar chandra jet", "images/deep-space/neutron-star.jpg"),
    () => fetchWikiSearch("Webb's First Deep Field SMACS 0723", "images/deep-space/galaxy-cluster.jpg"),
    () => fetchNasa("AS11-40-5903", "images/missions/apollo-11.jpg"),
    () => fetchNasa("PIA24542", "images/missions/perseverance.jpg"),
    // Upgrade Hubble & Voyager 2 to iconic orbital/planet portraits
    () => fetchWikiSearch("HST-SM4 hubble space telescope orbit", "images/missions/hubble.jpg"),
    () => fetchWikiSearch("Neptune Full Voyager 2", "images/missions/voyager-2.jpg"),
  ];

  const settled = await Promise.allSettled(jobs.map((fn) => fn()));
  let failed = 0;
  for (const s of settled) {
    if (s.status === "rejected") {
      failed++;
      console.error("[fail]", s.reason?.message || s.reason);
    }
  }
  console.log(`\nCompleted missing fetch. Failed: ${failed}`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
