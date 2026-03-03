const NEWS_SOURCES = [
  "https://feeds.bbci.co.uk/news/world/rss.xml",
  "https://www.aljazeera.com/xml/rss/all.xml",
  "https://foreignpolicy.com/feed/",
  "https://www.theguardian.com/world/rss",
  "https://feeds.a.dj.com/rss/RSSWorldNews.xml",
  "https://www.wired.com/feed/rss",
  "https://www.theverge.com/rss/index.xml",
  "https://www.technologyreview.com/feed/",
  "https://marginalrevolution.com/feed",
  "https://worksinprogress.co/feed.xml",
];

const DEEP_DIVE_SOURCES = [
  "https://lexfridman.com/feed/podcast/",
  "https://tim.blog/feed/",
  "https://www.econtalk.org/feed.xml",
  "https://80000hours.org/podcast/feed.xml",
  "https://warontherocks.com/feed/",
  "https://aeon.co/feed.rss",
  "https://longreads.com/feed/",
];

export interface RSSItem {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  source: string;
}

export async function fetchRSSItems(urls: string[]): Promise<RSSItem[]> {
  const results: RSSItem[] = [];

  await Promise.allSettled(
    urls.map(async (url) => {
      try {
        const res = await fetch(url, {
          headers: {
            "User-Agent": "Mozilla/5.0 (compatible; DailySignal/1.0)",
          },
          signal: AbortSignal.timeout(5000),
          cache: "no-store",
        });
        const xml = await res.text();
        const items = parseRSSXML(xml, url);
        results.push(...items);
      } catch (e) {
        console.warn(`RSS fetch failed: ${url}`, e);
      }
    })
  );

  return results
    .filter((item) => item.title && item.link)
    .sort(
      (a, b) =>
        new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
    );
}

function parseRSSXML(xml: string, sourceUrl: string): RSSItem[] {
  const items: RSSItem[] = [];
  const sourceName = new URL(sourceUrl).hostname
    .replace("www.", "")
    .replace("feeds.", "");

  const itemRegex = /<(?:item|entry)>([\s\S]*?)<\/(?:item|entry)>/g;
  let match: RegExpExecArray | null;

  while ((match = itemRegex.exec(xml)) !== null) {
    const block = match[1];
    const title = extractTag(block, "title");
    const link =
      extractTag(block, "link") || extractAttr(block, "link", "href");
    const description =
      extractTag(block, "description") ||
      extractTag(block, "summary") ||
      extractTag(block, "content");
    const pubDate =
      extractTag(block, "pubDate") ||
      extractTag(block, "published") ||
      extractTag(block, "updated");

    if (title && link) {
      items.push({
        title: stripHTML(title).trim(),
        link: link.trim(),
        description: stripHTML(description || "").slice(0, 500),
        pubDate: pubDate || new Date().toISOString(),
        source: sourceName,
      });
    }
  }
  return items;
}

function extractTag(xml: string, tag: string): string {
  const match = xml.match(
    new RegExp(
      `<${tag}[^>]*>(?:<!\\[CDATA\\[)?(.*?)(?:\\]\\]>)?<\\/${tag}>`,
      "s"
    )
  );
  return match?.[1] ?? "";
}

function extractAttr(xml: string, tag: string, attr: string): string {
  const match = xml.match(
    new RegExp(`<${tag}[^>]*${attr}="([^"]+)"`)
  );
  return match?.[1] ?? "";
}

function stripHTML(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

export { NEWS_SOURCES, DEEP_DIVE_SOURCES };
