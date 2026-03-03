'use client';

import { useState } from 'react';
import type { TeaserData } from '@/app/page';

type Props = { data: TeaserData; done: boolean; onDone: () => void };

export default function TeaserCard({ data, done, onDone }: Props) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className={`card${done ? ' completed' : ''}`}>
      <div className="card-header">
        <span className="card-icon">🧩</span>
        <span className="card-label">每日一梗</span>
      </div>
      <div className="card-body">
        <div className="teaser-question">
          {data.question.split('\n').map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
        {!revealed ? (
          <button
            type="button"
            className="reveal-btn"
            onClick={() => setRevealed(true)}
          >
            👆 点击揭晓
          </button>
        ) : (
          <div className="answer-box">
            <div className="answer-label">答案</div>
            <div className="answer-main">{data.answer}</div>
            <div className="answer-knowledge">{data.knowledge}</div>
          </div>
        )}
      </div>
      <div className="card-hr" />
      <div className="card-footer">
        {revealed && (
          <button
            className={`btn btn-primary${done ? ' done' : ''}`}
            onClick={onDone}
            disabled={done}
          >
            {done ? '✓ 完成' : '✓ 今日已解锁'}
          </button>
        )}
      </div>
    </div>
  );
}
