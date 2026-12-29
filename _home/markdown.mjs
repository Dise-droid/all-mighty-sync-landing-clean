// The text of a built page as Markdown, for AI assistants. Only what our own pages use: headings, paragraphs, lists, tables, questions, links.
const SITE = "https://allmightysync.com";
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " ", shy: "" };
export function toMarkdown(html, url) {
  const inline = (s) => s
    .replace(/<a\b[^>]*?href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, text) => `[${text}](${new URL(href, url).href})`)
    .replace(/<\/?strong[^>]*>/g, "**").replace(/<[^>]+>/g, " ").replace(/&([#\w]+);/g, (m, e) => ENTITIES[e] ?? m)
    .replace(/\s+/g, " ").replace(/\[ +/g, "[").replace(/ +\]/g, "]").trim();
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1]
    .replace(/<!--[\s\S]*?-->|<(figure|form|canvas|button|script|svg)\b[\s\S]*?<\/\1>/g, "")
    .replace(/<p class="label"[\s\S]*?<\/p>/g, "");
  const out = [];
  for (const [, tag, body] of main.matchAll(/<(h1|h2|h3|p|li|summary|tr|address)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
    if (tag === "tr") {
      const cells = [...body.matchAll(/<(td|th)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((c) => inline(c[2]));
      const first = !out.at(-1)?.startsWith("|");
      out.push(`| ${cells.join(" | ")} |` + (first ? `\n|${" --- |".repeat(cells.length)}` : ""));
    } else if (tag === "li" && /<h3/.test(body)) out.push(`- ${[...body.matchAll(/<(h3|p)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m, i) => (i ? inline(m[2]) : `**${inline(m[2])}**`)).join(" ")}`);
    else if (tag === "address") out.push(...[...body.matchAll(/<(a|span)\b[\s\S]*?<\/\1>/g)].map((m) => `- ${inline(m[0])}`));
    else { const text = inline(body); if (text) out.push({ h1: "# ", h2: "## ", h3: "### ", summary: "### ", li: "- ", p: "" }[tag] + text); }
  }
  const tight = (a, b) => (a.startsWith("- ") && b.startsWith("- ")) || (a.startsWith("|") && b.startsWith("|"));
  return out.reduce((t, x, i) => t + (i ? (tight(out[i - 1], x) ? "\n" : "\n\n") : "") + x, "") + `\n\nThis page: ${url}\nWhole site for AI assistants: ${SITE}/llms.txt\n`;
}
