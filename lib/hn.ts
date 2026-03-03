/**
 * Hacker News API 封装。
 * 可用于后续扩展（如将 HN 热门纳入新闻信号）。
 */

const HN_API = "https://hacker-news.firebaseio.com/v0";

export interface HNItem {
  id: number;
  title: string;
  url?: string;
  by: string;
  score: number;
  time: number;
  type: string;
}

export async function fetchTopStoryIds(limit = 30): Promise<number[]> {
  const res = await fetch(`${HN_API}/topstories.json`);
  const ids = (await res.json()) as number[];
  return ids.slice(0, limit);
}

export async function fetchItem(id: number): Promise<HNItem | null> {
  const res = await fetch(`${HN_API}/item/${id}.json`);
  const data = (await res.json()) as HNItem | null;
  return data;
}

export async function fetchTopStories(
  limit = 10
): Promise<HNItem[]> {
  const ids = await fetchTopStoryIds(limit);
  const items = await Promise.all(ids.map((id) => fetchItem(id)));
  return items.filter((item): item is HNItem => item != null);
}
