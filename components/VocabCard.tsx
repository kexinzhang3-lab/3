'use client';

import { useState } from 'react';
import type { VocabData } from '@/app/page';

type Props = { data: VocabData; done: boolean; onDone: () => void };

export default function VocabCard({ data, done, onDone }: Props) {
  const [openWord, setOpenWord] = useState<string | null>(null);

  if (!data || !data.words || !Array.isArray(data.words) || data.words.length === 0) {
    return (
      <div className="card">
        <div className="card-header">
          <span className="card-icon">📒</span>
          <span className="card-label">今日词汇</span>
        </div>
        <div className="card-body" style={{ color: "var(--muted)", fontSize: 14 }}>
          词汇加载失败，请刷新重试
        </div>
      </div>
    );
  }

  function handleDone() {
    const existing: string[] = JSON.parse(
      localStorage.getItem('learned_words') || '[]'
    );
    const newWords = data.words.map((w) => w.word);
    const merged = Array.from(new Set([...existing, ...newWords]));
    localStorage.setItem('learned_words', JSON.stringify(merged));
    onDone();
  }

  function renderStory(text: string) {
    const wordList = data.words.map((w) => w.word);
    const regex = new RegExp(`\\b(${wordList.join('|')})\\b`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) => {
      if (
        wordList.map((w) => w.toLowerCase()).includes(part.toLowerCase())
      ) {
        const isOpen = openWord === part.toLowerCase();
        return (
          <span
            key={i}
            className={`vocab-highlight${isOpen ? ' active' : ''}`}
            onClick={() =>
              setOpenWord(isOpen ? null : part.toLowerCase())
            }
          >
            {part}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  }

  return (
    <div className={`card${done ? ' completed' : ''}`}>
      <div className="card-header">
        <span className="card-icon">📒</span>
        <span className="card-label">今日词汇 · {data.words.length}词</span>
      </div>
      <div className="card-body">
        <div className="story-block">{renderStory(data.story)}</div>
        <div
          style={{
            fontSize: 12,
            color: 'var(--muted)',
            marginBottom: 10,
          }}
        >
          点击高亮词查看释义 ↓
        </div>
        <div>
          {data.words.map((w) => {
            const isOpen = openWord === w.word.toLowerCase();
            return (
              <div
                key={w.word}
                className={`word-card${isOpen ? ' open' : ''}`}
              >
                <div
                  className="word-header"
                  onClick={() =>
                    setOpenWord(isOpen ? null : w.word.toLowerCase())
                  }
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: 8,
                    }}
                  >
                    <span className="word-en">{w.word}</span>
                    <span className="word-phonetic">{w.phonetic}</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span className="word-cn">{w.meaningCN}</span>
                    <span className="word-arrow">▾</span>
                  </div>
                </div>
                {isOpen && (
                  <div className="word-body">
                    <div className="word-root">🧩 {w.root}</div>
                    <div>
                      {w.pos} {w.meaningCN}
                    </div>
                    {w.confusion && (
                      <div
                        style={{
                          color: 'var(--accent2)',
                          fontSize: 12,
                          marginTop: 4,
                        }}
                      >
                        ⚠️ {w.confusion}
                      </div>
                    )}
                    <div className="word-example">{w.example}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="card-hr" />
      <div className="card-footer">
        <button
          className={`btn btn-primary${done ? ' done' : ''}`}
          onClick={handleDone}
          disabled={done}
        >
          {done ? '✓ 完成' : '✓ 存入词库'}
        </button>
      </div>
    </div>
  );
}
