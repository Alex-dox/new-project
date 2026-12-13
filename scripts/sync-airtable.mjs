import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { readFile, rename, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const tableUrl = "https://api.airtable.com/v0/appwkIprRtZWkDldP/tbleu9cMzwlJOVQuO";
const projectsViewId = "viwoBXzZ6RN55dFMV";
const catalogPath = fileURLToPath(new URL("../data/videos.json", import.meta.url));
const languages = ["en", "fr"];
const localizedFields = ["title", "shortDescription", "fullDescription", "role", "pipelineNote"];
const reviewedCopy = JSON.parse(readFileSync(new URL("./reviewed-project-copy.json", import.meta.url), "utf8"));
const techniques = { Motion: ["motion"], AI: ["ai"], Hybrid: ["motion", "ai"] };
const formats = { Advertising: "advertising", Explainer: "explainer", Guide: "guide", Film: "film" };

function localized(fields, prefix) {
  return Object.fromEntries(languages.flatMap((language) => {
    const value = fields[`${prefix} ${language.toUpperCase()}`]?.trim();
    return value ? [[language, value]] : [];
  }));
}

function vimeoUrl(value) {
  const url = new URL(value);
  const match = url.hostname === "player.vimeo.com"
    ? url.pathname.match(/^\/video\/(\d+)\/?$/)
    : ["vimeo.com", "www.vimeo.com"].includes(url.hostname)
      && url.pathname.match(/^\/(\d+)(?:\/([a-z0-9]+))?\/?$/i);
  if (url.protocol !== "https:" || !match) throw new Error("Use a Vimeo watch or embed URL.");
  const hash = url.searchParams.get("h") || match[2];
  if (hash && !/^[a-z0-9]+$/i.test(hash)) throw new Error("Invalid Vimeo privacy hash.");
  return `https://vimeo.com/${match[1]}${hash ? `/${hash}` : ""}`;
}

export function preparePublicCopy(video) {
  const edits = reviewedCopy[new URL(video.vimeoUrl).pathname.split("/")[1]] || {};
  const prepared = { ...video };
  for (const field of localizedFields) {
    const entries = languages.flatMap((language) => {
      const original = video[field]?.[language];
      if (!original) return [];
      const review = edits[`${field}.${language}`];
      // Airtable remains authoritative: a later change or deletion always wins.
      const matchesReview = review && createHash("sha256").update(original).digest("hex") === review[0];
      return [[language, matchesReview ? review[1] : original]];
    });
    prepared[field] = Object.fromEntries(entries);
  }
  return prepared;
}

export function makeCatalog(records, existing) {
  const thumbnails = new Map(
    existing.filter((video) => video.thumbnail && video.vimeoUrl)
      .map((video) => [vimeoUrl(video.vimeoUrl), video.thumbnail])
  );
  const published = records.filter(({ fields }) => fields.Published === true);
  const seen = new Set();
  return published.map(({ id, fields }) => {
    try {
      const url = vimeoUrl(fields["Vimeo URL"]);
      if (seen.has(url.split("/")[3])) throw new Error("Duplicate Vimeo video.");
      seen.add(url.split("/")[3]);
      const reel = fields["Content Type"] === "Showreel";
      if (reel && seen.has("showreel")) throw new Error("Only one showreel can be published.");
      if (reel) seen.add("showreel");
      const title = localized(fields, "Title");
      const videoTechniques = techniques[fields.Technique];
      if (!reel && !title.en) throw new Error("Title EN is required.");
      if (!reel && !videoTechniques) throw new Error("Select Motion, AI or Hybrid.");
      return preparePublicCopy({
        vimeoUrl: url,
        thumbnail: thumbnails.get(url),
        order: Number.isFinite(fields.Order) ? fields.Order : undefined,
        title,
        shortDescription: localized(fields, "Short Description"),
        fullDescription: localized(fields, "Full Description"),
        techniques: reel ? [] : videoTechniques,
        format: formats[fields.Format],
        role: localized(fields, "Role"),
        pipeline: fields["Own Pipeline"] === true,
        pipelineNote: localized(fields, "Pipeline Note"),
        aspectRatio: fields["Aspect Ratio"],
        year: fields.Year == null ? undefined : String(fields.Year),
        featured: fields.Featured === true,
        published: true,
        contentType: reel ? "showreel" : "project"
      });
    } catch (error) {
      throw new Error(`Airtable record ${id}: ${error.message}`);
    }
  });
}

async function fetchRecords(token) {
  const records = [];
  let offset;
  do {
    const url = new URL(tableUrl);
    url.searchParams.set("view", projectsViewId);
    url.searchParams.set("filterByFormula", "{Published}=TRUE()");
    if (offset) url.searchParams.set("offset", offset);
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) throw new Error(`Airtable returned HTTP ${response.status}.`);
    const page = await response.json();
    if (!Array.isArray(page.records)) throw new Error("Unexpected Airtable response.");
    records.push(...page.records);
    offset = page.offset;
  } while (offset);
  return records;
}

async function sync() {
  const token = process.env.AIRTABLE_TOKEN;
  if (!token) throw new Error("AIRTABLE_TOKEN is missing.");
  const existing = JSON.parse(await readFile(catalogPath, "utf8"));
  const catalog = makeCatalog(await fetchRecords(token), existing);
  if (process.argv.includes("--check")) {
    console.log(`Validated ${catalog.length} published records. No files written.`);
    return;
  }
  const temporaryPath = `${catalogPath}.tmp`;
  await writeFile(temporaryPath, `${JSON.stringify(catalog, null, 2)}\n`);
  await rename(temporaryPath, catalogPath);
  console.log(`Synced ${catalog.length} published records.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  sync().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
