/**
 * Saves the custom hoodie manufacturing articles to Supabase, one week at a time.
 *
 *   node scripts/blog-hoodie-guides/publish.mjs                 -> save live articles as drafts (hidden)
 *   node scripts/blog-hoodie-guides/publish.mjs --publish       -> publish every article whose publishOn
 *                                                                  date has come, and refresh the ones
 *                                                                  already live so their series links
 *                                                                  include the newest article
 *   node scripts/blog-hoodie-guides/publish.mjs --preview [out] -> write a local preview page only
 *   RELEASE_DATE=2027-01-21 node ... --preview                  -> preview the series as it will look then
 *
 * Articles whose publishOn date is still in the future are not saved at all. Publish only after
 * the images in public/images/journal/hoodie-guides/ and the FAQs in src/lib/data/journalFaqs.ts
 * are deployed, or the live pages will show broken images.
 *
 * Published and Updated dates are the article's publishOn date, so running this again does not
 * move them.
 */
import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";
import { SERIES, LIVE, TODAY, KNOWN_ARTICLES, render } from "./series.mjs";

const publish = process.argv.includes("--publish");
const previewOnly = process.argv.includes("--preview");

// Preview shows every article (as it looks on TODAY); saving only touches live ones
const rendered = (previewOnly ? SERIES : LIVE).map((a) => ({ ...a, html: render(a) }));
if (!rendered.length) {
  console.log(`No article is due yet (today is ${TODAY}).`);
  process.exit(0);
}

// Basic checks: every outside link is nofollow, every internal article link exists, every image exists
for (const a of rendered) {
  for (const m of a.html.matchAll(/<a\s[^>]*href="(https?:\/\/[^"]+)"[^>]*>/g)) {
    const href = m[1];
    if (href.startsWith("https://www.glovesstorm.com")) continue;
    if (!/rel="[^"]*nofollow/.test(m[0])) throw new Error(`${a.slug}: outside link without nofollow: ${href}`);
  }
  for (const m of a.html.matchAll(/href="\/journal\/([a-z0-9-]+)/g)) {
    const known = SERIES.some((s) => s.slug === m[1]) || KNOWN_ARTICLES.includes(m[1]);
    if (!known) throw new Error(`${a.slug}: unknown journal link /journal/${m[1]}`);
  }
  for (const m of a.html.matchAll(/src="(\/images\/[^"]+)"/g)) {
    if (!fs.existsSync(path.join("public", m[1]))) throw new Error(`${a.slug}: missing image ${m[1]}`);
  }
  if (!fs.existsSync(path.join("public", a.image))) throw new Error(`${a.slug}: missing featured image ${a.image}`);
  if (a.seoTitle.length > 45) throw new Error(`${a.slug}: seoTitle longer than 45 characters`);
}

if (previewOnly) {
  const out = process.argv[process.argv.indexOf("--preview") + 1] || "hoodie-guides-series-preview.html";
  const imgBase = path.resolve("public").replace(/\\/g, "/");
  const body = rendered
    .map(
      (a) => `<section id="${a.slug}" class="max-w-3xl mx-auto px-4 py-12 border-b-4 border-neutral-900">
  <p class="text-xs text-neutral-500 mb-2">/journal/${a.slug} · goes live ${a.publishOn}</p>
  <h1 class="text-3xl sm:text-4xl font-black tracking-tight text-neutral-900 mb-6">${a.title}</h1>
  <img src="file:///${imgBase}${a.image}" class="w-full rounded-2xl mb-8" alt="">
  <article class="prose-like">${a.html
    .replace(/src="\/images\//g, `src="file:///${imgBase}/images/`)
    .replace(/href="\/journal\/([a-z0-9-]+)/g, 'href="#$1')}</article>
</section>`
    )
    .join("\n");
  fs.writeFileSync(
    out,
    `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hoodie Guides Series Preview</title><script src="https://cdn.tailwindcss.com/3.4.17"></script><style>body{background:#f6f4ef}.prose-like p,.prose-like li{line-height:1.75;color:#262626}</style></head><body>${body}</body></html>`
  );
  console.log("Preview written to", out);
  process.exit(0);
}

const env = {};
for (const line of fs.readFileSync(".env.local", "utf8").split(/\r?\n/)) {
  const i = line.indexOf("=");
  if (i > 0) env[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

for (const a of rendered) {
  const { data: existing } = await supabase.from("blog_posts").select("id").eq("slug", a.slug).maybeSingle();
  const when = new Date(`${a.publishOn}T09:00:00.000Z`).toISOString();
  const row = {
    id: existing?.id || a.id,
    title: a.title,
    slug: a.slug,
    excerpt: a.description,
    content: a.html,
    featured_image: a.image,
    social_image: a.image,
    category: "Buyer Guides",
    author: "Muhammad Arslan — Founder of Gloves Storm",
    published_at: when,
    is_published: publish,
    seo_title: a.seoTitle,
    seo_description: a.description,
    updated_at: when,
  };
  const { data, error } = await supabase.from("blog_posts").upsert(row).select("slug, is_published").single();
  if (error) throw new Error(`${a.slug}: ${error.message}`);
  console.log(`${data.is_published ? "Published" : "Draft"}: /journal/${data.slug}`);
}
