import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

async function ensureDir(dir) {
  await fs.promises.mkdir(dir, { recursive: true });
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "COSMOS-Educational-WebApp/1.0 (astronomy education)",
      Accept: "application/json",
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function downloadFile(url, destPath) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "COSMOS-Educational-WebApp/1.0 (astronomy education)",
    },
    redirect: "follow",
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} downloading ${url}`);
  }
  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("text/html")) {
    throw new Error(`Got HTML instead of binary for ${url}`);
  }
  const arrayBuffer = await res.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  if (buffer.length < 4096) {
    throw new Error(`Downloaded file suspiciously small (${buffer.length} bytes) from ${url}`);
  }
  await ensureDir(path.dirname(destPath));
  await fs.promises.writeFile(destPath, buffer);
  return buffer.length;
}

async function fetchNasaImage(query, destRelPath, preferKeyword = "") {
  const destPath = path.join(ROOT, "public", destRelPath);
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 8000) {
    console.log(`[skip] ${destRelPath} (exists)`);
    return { status: "skipped", path: destRelPath };
  }
  const apiUrl = `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image&page_size=12`;
  const data = await fetchJson(apiUrl);
  const items = data?.collection?.items || [];
  if (items.length === 0) {
    throw new Error(`No NASA results for "${query}"`);
  }

  let chosen = items[0];
  if (preferKeyword) {
    const match = items.find((item) => {
      const title = item.data?.[0]?.title?.toLowerCase() || "";
      const desc = item.data?.[0]?.description?.toLowerCase() || "";
      return title.includes(preferKeyword.toLowerCase()) || desc.includes(preferKeyword.toLowerCase());
    });
    if (match) chosen = match;
  }

  const nasaId = chosen.data?.[0]?.nasa_id;
  const title = chosen.data?.[0]?.title || query;
  const previewLink = chosen.links?.find((l) => l.rel === "preview")?.href;
  let downloadUrl = previewLink;

  // Prefer medium/large jpg from asset manifest so file sizes stay fast
  if (chosen.href) {
    try {
      const manifest = await fetchJson(chosen.href);
      if (Array.isArray(manifest)) {
        const medium = manifest.find((u) => /~medium\.(jpe?g|png)$/i.test(u));
        const large = manifest.find((u) => /~large\.(jpe?g|png)$/i.test(u));
        const orig = manifest.find((u) => /\.(jpe?g)$/i.test(u) && !/~thumb/i.test(u));
        downloadUrl = large || medium || orig || previewLink;
      }
    } catch {
      // fall back to preview link
    }
  }

  if (!downloadUrl) {
    throw new Error(`No download URL for NASA item ${nasaId}`);
  }
  // Ensure https
  downloadUrl = downloadUrl.replace(/^http:\/\//i, "https://");
  const bytes = await downloadFile(downloadUrl, destPath);
  console.log(`[nasa] ${destRelPath} (${Math.round(bytes / 1024)} KB) <- ${nasaId} "${title.slice(0, 50)}"`);
  return { status: "downloaded", path: destRelPath, bytes, title, nasaId, url: downloadUrl };
}

async function fetchWikimediaFile(fileTitle, destRelPath, width = 1280) {
  const destPath = path.join(ROOT, "public", destRelPath);
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 8000) {
    console.log(`[skip] ${destRelPath} (exists)`);
    return { status: "skipped", path: destRelPath };
  }
  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(fileTitle)}&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=${width}&format=json`;
  const data = await fetchJson(apiUrl);
  const pages = data?.query?.pages || {};
  const page = Object.values(pages)[0];
  const info = page?.imageinfo?.[0];
  if (!info) {
    throw new Error(`Wikimedia file not found: ${fileTitle}`);
  }
  const url = info.thumburl || info.url;
  const bytes = await downloadFile(url, destPath);
  console.log(`[wiki] ${destRelPath} (${Math.round(bytes / 1024)} KB) <- ${fileTitle}`);
  return { status: "downloaded", path: destRelPath, bytes, fileTitle, url };
}

async function fetchDirect(url, destRelPath) {
  const destPath = path.join(ROOT, "public", destRelPath);
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 8000) {
    console.log(`[skip] ${destRelPath} (exists)`);
    return { status: "skipped", path: destRelPath };
  }
  const bytes = await downloadFile(url, destPath);
  console.log(`[direct] ${destRelPath} (${Math.round(bytes / 1024)} KB)`);
  return { status: "downloaded", path: destRelPath, bytes, url };
}

async function run() {
  const results = [];
  const tasks = [
    // Deep Space imagery (NASA Image and Video Library / Public Domain)
    () => fetchWikimediaFile("File:Milky_Way_Arch.jpg", "images/deep-space/milky-way.jpg", 1280),
    () => fetchNasaImage("Andromeda Galaxy GALEX Spitzer M31", "images/deep-space/andromeda.jpg", "Andromeda"),
    () => fetchNasaImage("Orion Nebula Hubble mosaic", "images/deep-space/orion-nebula.jpg", "Orion"),
    () => fetchNasaImage("Crab Nebula Hubble mosaic", "images/deep-space/crab-nebula.jpg", "Crab"),
    () => fetchNasaImage("Pillars of Creation JWST NIRCam", "images/deep-space/pillars-of-creation.jpg", "Pillars"),
    () => fetchNasaImage("Eagle Nebula spire Hubble", "images/deep-space/eagle-nebula.jpg", "Eagle"),
    () => fetchWikimediaFile("File:Sagittarius_A*_EHT_black_hole.jpg", "images/deep-space/sagittarius-a.jpg", 1280),
    () => fetchNasaImage("Cassiopeia A supernova remnant Webb", "images/deep-space/supernova-remnant.jpg", "Cassiopeia"),
    () => fetchNasaImage("Chandra Vela pulsar jet neutron star", "images/deep-space/neutron-star.jpg", "Vela"),
    () => fetchNasaImage("TRAPPIST-1 exoplanet artist concept", "images/deep-space/exoplanet.jpg", "TRAPPIST"),
    () => fetchNasaImage("SMACS 0723 Webb deep field galaxy cluster", "images/deep-space/galaxy-cluster.jpg", "SMACS"),

    // Hero Earth static fallback (NASA Blue Marble)
    () => fetchNasaImage("Blue Marble 2012 Earth", "images/hero/earth-hero.jpg", "Marble"),

    // Missions imagery
    () => fetchNasaImage("Apollo 11 Buzz Aldrin Moon AS11-40-5903", "images/missions/apollo-11.jpg", "Aldrin"),
    () => fetchNasaImage("Voyager 1 Pale Blue Dot Earth", "images/missions/voyager-1.jpg", "Pale Blue Dot"),
    () => fetchNasaImage("Voyager 2 Neptune 1989", "images/missions/voyager-2.jpg", "Neptune"),
    () => fetchNasaImage("Hubble Space Telescope servicing mission orbit", "images/missions/hubble.jpg", "Hubble"),
    () => fetchNasaImage("James Webb Space Telescope sunshield mirror", "images/missions/jwst.jpg", "Webb"),
    () => fetchNasaImage("Curiosity rover selfie Mars Gale crater", "images/missions/curiosity.jpg", "Curiosity"),
    () => fetchNasaImage("Perseverance rover selfie Jezero crater Ingenuity", "images/missions/perseverance.jpg", "Perseverance"),
    () => fetchWikimediaFile("File:Chandrayaan_3_lander.jpg", "images/missions/chandrayaan-3.jpg", 1280),
    () => fetchWikimediaFile("File:Mars_Orbiter_Mission_-_India_-_ArtistsConcept.jpg", "images/missions/mangalyaan.jpg", 1280),
    () => fetchWikimediaFile("File:Aditya-L1.jpg", "images/missions/aditya-l1.jpg", 1280),
    () => fetchNasaImage("Cassini Saturn eclipse mosaic", "images/missions/cassini.jpg", "Saturn"),
    () => fetchNasaImage("New Horizons Pluto global color view", "images/missions/new-horizons.jpg", "Pluto"),

    // High-resolution equirectangular planet textures (Solar System Scope CC BY 4.0)
    () => fetchDirect("https://www.solarsystemscope.com/textures/download/2k_earth_daymap.jpg", "textures/earth_day.jpg"),
    () => fetchDirect("https://www.solarsystemscope.com/textures/download/2k_earth_clouds.jpg", "textures/earth_clouds.jpg"),
    () => fetchDirect("https://www.solarsystemscope.com/textures/download/2k_earth_nightmap.jpg", "textures/earth_night.jpg"),
    () => fetchDirect("https://www.solarsystemscope.com/textures/download/2k_sun.jpg", "textures/sun.jpg"),
    () => fetchDirect("https://www.solarsystemscope.com/textures/download/2k_mercury.jpg", "textures/mercury.jpg"),
    () => fetchDirect("https://www.solarsystemscope.com/textures/download/2k_venus_atmosphere.jpg", "textures/venus.jpg"),
    () => fetchDirect("https://www.solarsystemscope.com/textures/download/2k_mars.jpg", "textures/mars.jpg"),
    () => fetchDirect("https://www.solarsystemscope.com/textures/download/2k_jupiter.jpg", "textures/jupiter.jpg"),
    () => fetchDirect("https://www.solarsystemscope.com/textures/download/2k_saturn.jpg", "textures/saturn.jpg"),
    () => fetchDirect("https://www.solarsystemscope.com/textures/download/2k_saturn_ring_alpha.png", "textures/saturn_ring.png"),
    () => fetchDirect("https://www.solarsystemscope.com/textures/download/2k_uranus.jpg", "textures/uranus.jpg"),
    () => fetchDirect("https://www.solarsystemscope.com/textures/download/2k_neptune.jpg", "textures/neptune.jpg"),
    () => fetchDirect("https://www.solarsystemscope.com/textures/download/2k_moon.jpg", "textures/moon.jpg"),
  ];

  // Fetch in small batches of 4 to be polite to public APIs
  for (let i = 0; i < tasks.length; i += 4) {
    const batch = tasks.slice(i, i + 4);
    const settled = await Promise.allSettled(batch.map((fn) => fn()));
    for (const s of settled) {
      if (s.status === "fulfilled") {
        results.push(s.value);
      } else {
        console.error(`[fail] ${s.reason?.message || s.reason}`);
        results.push({ status: "failed", error: String(s.reason?.message || s.reason) });
      }
    }
  }

  const failed = results.filter((r) => r.status === "failed");
  console.log(`\nDone. Total: ${results.length}, Failed: ${failed.length}`);
  if (failed.length > 0) {
    console.log("Failed items:", failed);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
