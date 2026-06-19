// Shared generators for /llms.txt and /llms-full.txt (see https://llmstxt.org).
//
// buildLlmsTxt()      -> concise markdown index of the whole site.
// buildLlmsFullTxt()  -> same structure but with full nugget bodies inlined.
//
// Both build absolute URLs from siteConfig.siteUrl and pull content from the
// existing Sanity-backed fetch layer (which falls back to seed data offline).

import { siteConfig } from "./siteConfig";
import { getAllPosts, getPostBySlug } from "../sanity/fetch";

// ---------- URL + text helpers ----------

/** Absolute URL from a site-root path. */
function abs(path: string): string {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
}

/** Strip a trailing " | Brand" / " - Brand" / " · Brand" suffix off meta titles. */
export function cleanTitle(title: string): string {
  return title.replace(/\s+[|·\-–—]\s+[^|·\-–—]*$/, "").trim() || title.trim();
}

// ---------- Portable Text -> markdown ----------
// Generic serializer for Sanity Portable Text. Handles headings, lists,
// blockquotes and paragraphs with bold/italic marks; images and embeds are
// skipped. `headingOffset` demotes body headings so they nest under the
// article title (pass 2 to push h1->h3, h2->h4, ...).

type PTSpan = { _type?: string; text?: string; marks?: string[] };
type PTBlock = {
  _type?: string;
  style?: string;
  listItem?: string;
  level?: number;
  children?: PTSpan[];
};

function serializeSpans(children: PTSpan[] | undefined): string {
  if (!Array.isArray(children)) return "";
  return children
    .map((span) => {
      let text = span?.text ?? "";
      if (!text) return "";
      const marks = span.marks ?? [];
      if (marks.includes("strong")) text = `**${text}**`;
      if (marks.includes("em")) text = `*${text}*`;
      return text;
    })
    .join("");
}

export function portableTextToMarkdown(blocks: unknown, headingOffset = 0): string {
  if (!Array.isArray(blocks)) return "";
  const out: string[] = [];

  for (const block of blocks as PTBlock[]) {
    if (!block || block._type !== "block") continue; // skip images/embeds/etc.
    const text = serializeSpans(block.children).trim();
    if (!text) continue;

    const style = block.style ?? "normal";

    if (/^h[1-6]$/.test(style)) {
      const level = Math.min(6, parseInt(style.slice(1), 10) + headingOffset);
      out.push(`${"#".repeat(level)} ${text}`);
    } else if (style === "blockquote") {
      out.push(`> ${text}`);
    } else if (block.listItem === "bullet") {
      out.push(`- ${text}`);
    } else if (block.listItem === "number") {
      out.push(`1. ${text}`);
    } else {
      out.push(text);
    }
  }

  return out.join("\n\n");
}

// ---------- date helper ----------

const monthLongFmt = new Intl.DateTimeFormat("en-GB", { month: "long" });

/** Human-readable date from an ISO string, or "" when missing/invalid. */
function formatDate(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getDate()} ${monthLongFmt.format(d)} ${d.getFullYear()}`;
}

// ---------- llms.txt (concise index) ----------

export async function buildLlmsTxt(): Promise<string> {
  const posts = await getAllPosts();

  const lines: string[] = [];
  lines.push(`# ${siteConfig.siteName}`);
  lines.push("");
  lines.push(`> ${siteConfig.description}`);
  lines.push("");

  lines.push("## Key Pages");
  lines.push(`- [Home](${abs("/")}): Byte-sized genomic wellness nuggets you can finish in 60 seconds.`);
  lines.push("");

  if (posts.length) {
    lines.push("## Nuggets");
    for (const p of posts) {
      const title = cleanTitle(p.title);
      const excerpt = p.excerpt?.trim() ?? "";
      lines.push(`- [${title}](${abs(`/nuggets/${p.slug}`)}): ${excerpt}`);
    }
    lines.push("");
  }

  return lines.join("\n").trim() + "\n";
}

// ---------- llms-full.txt (full content inlined) ----------

export async function buildLlmsFullTxt(): Promise<string> {
  const posts = await getAllPosts();

  const lines: string[] = [];
  lines.push(`# ${siteConfig.siteName}`);
  lines.push("");
  lines.push(`> ${siteConfig.description}`);
  lines.push("");

  lines.push("## Key Pages");
  lines.push(`- [Home](${abs("/")})`);
  lines.push("");

  // Full nugget bodies. Each post is re-fetched by slug to pull `body` (the
  // list query only carries metadata); fetched in parallel, kept in list order.
  if (posts.length) {
    lines.push("## Nuggets");
    lines.push("");
    const full = await Promise.all(posts.map((p) => getPostBySlug(p.slug)));
    for (const item of full) {
      if (!item) continue;
      lines.push(`### ${cleanTitle(item.title)}`);
      lines.push(`URL: ${abs(`/nuggets/${item.slug}`)}`);
      if (item.category) lines.push(`Category: ${item.category}`);
      if (item.author?.name) lines.push(`Author: ${item.author.name}`);
      const published = formatDate(item.publishedAt);
      if (published) lines.push(`Published: ${published}`);
      lines.push("");
      if (item.excerpt?.trim()) {
        lines.push(item.excerpt.trim());
        lines.push("");
      }
      const body = portableTextToMarkdown(item.body, 2);
      if (body) {
        lines.push(body);
        lines.push("");
      }
    }
  }

  return lines.join("\n").trim() + "\n";
}
