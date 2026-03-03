'use client';

import { useEffect, useState } from 'react';
import ProgressBar from '@/components/ProgressBar';
import NewsCard from '@/components/NewsCard';
import DeepDiveCard from '@/components/DeepDiveCard';
import VocabCard from '@/components/VocabCard';
import TeaserCard from '@/components/TeaserCard';

export type DailyData = {
  date: string;
  news: NewsData;
  deepDive: DeepDiveData;
  vocab: VocabData;
  teaser: TeaserData;
};

export type NewsData = {
  noiseLevel: 'high' | 'low';
  summary: string;
  items: { title: string; source: string; body: string }[];
};

export type DeepDiveData = {
  contentType: 'interview' | 'essay' | 'podcast';
  title: string;
  source: string;
  duration: string;
  tags: string[];
  oneLiner: string;
  insights: string[];
  relevance: string;
  worthReading: boolean;
  link: string;
};

export type VocabData = {
  story: string;
  storyCN: string;
  words: {
    word: string;
    phonetic: string;
    pos: string;
    meaningCN: string;
    root: string;
    example: string;
    confusion?: string;
  }[];
};

export type TeaserData = {
  question: string;
  answer: string;
  knowledge: string;
  topic: string;
};

const DONE_KEY = () => `done_${new Date().toISOString().split('T')[0]}`;

export default function Home() {
  const [data, setData] = useState<DailyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [done, setDone] = useState<Record<number, boolean>>({});
  const [allDone, setAllDone] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(DONE_KEY());
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Record<number, boolean>;
        setDone(parsed);
        if (Object.keys(parsed).length === 4) setAllDone(true);
      } catch {
        // ignore invalid saved state
      }
    }
    fetchToday();
  }, []);

  async function fetchToday() {
    setLoading(true);
    const res = await fetch('/api/get-today');
    const json = await res.json();
    if (json.ready) {
      setData(json.data);
      setLoading(false);
    } else {
      setGenerating(true);
      const genRes = await fetch('/api/generate-daily', {
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_CRON_SECRET ?? ''}`,
        },
      });
      const genJson = await genRes.json();
      // mock 或 KV 未配置时，接口直接返回 data
      if (genJson.data) {
        setData(genJson.data);
        setGenerating(false);
        setLoading(false);
        return;
      }
      if (!genRes.ok) {
        setGenerating(false);
        setLoading(false);
        return;
      }
      await new Promise((r) => setTimeout(r, 2000));
      const res2 = await fetch('/api/get-today');
      const json2 = await res2.json();
      if (json2.ready) setData(json2.data);
      setGenerating(false);
      setLoading(false);
    }
  }

  function markDone(n: number) {
    const next = { ...done, [n]: true };
    setDone(next);
    localStorage.setItem(DONE_KEY(), JSON.stringify(next));
    if (Object.keys(next).length === 4) setAllDone(true);
  }

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).toUpperCase();

  return (
    <main
      className="min-h-screen"
      style={{
        background: 'var(--bg)',
        maxWidth: 480,
        margin: '0 auto',
        paddingBottom: 56,
      }}
    >
      <header className="header">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: 14,
          }}
        >
          <div className="logo">
            Daily <em>Signal</em>
          </div>
          <div className="date-label">{today}</div>
        </div>
        <ProgressBar done={done} />
        {allDone && (
          <div className="all-done show" style={{ marginTop: 12 }}>
            🎯 今日全部完成，收工！
          </div>
        )}
      </header>

      <div
        style={{
          padding: '18px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {loading ? (
          <div
            className="card"
            style={{
              padding: 36,
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                border: '3px solid var(--border)',
                borderTopColor: 'var(--accent)',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite',
              }}
            />
            <div style={{ color: 'var(--text-dim)', fontSize: 14, fontWeight: 500 }}>
              {generating
                ? '⚡ 正在为你生成今日内容…'
                : '加载中…'}
            </div>
          </div>
        ) : data ? (
          <>
            <NewsCard
              data={data.news}
              done={!!done[1]}
              onDone={() => markDone(1)}
            />
            <DeepDiveCard
              data={data.deepDive}
              done={!!done[2]}
              onDone={() => markDone(2)}
            />
            <VocabCard
              data={data.vocab}
              done={!!done[3]}
              onDone={() => markDone(3)}
            />
            <TeaserCard
              data={data.teaser}
              done={!!done[4]}
              onDone={() => markDone(4)}
            />
          </>
        ) : (
          <div
            className="card"
            style={{
              padding: 36,
              textAlign: 'center',
              color: 'var(--text-dim)',
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            内容生成失败，请刷新重试
          </div>
        )}
      </div>
    </main>
  );
}
