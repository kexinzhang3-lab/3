type Props = { done: Record<number, boolean> };

const labels = ['今日信号', '深度内容', '词汇', '每日一梗'];

export default function ProgressBar({ done }: Props) {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {labels.map((label, i) => {
        const n = i + 1;
        const isDone = !!done[n];
        return (
          <div key={n} className={`prog-pill${isDone ? ' done' : ''}`}>
            <div className="prog-dot" />
            <span className="prog-num">{n}/4</span>
            <div className="prog-text">{label}</div>
            {isDone && <div className="prog-check">✓</div>}
          </div>
        );
      })}
    </div>
  );
}
