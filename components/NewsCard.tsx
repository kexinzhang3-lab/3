import type { NewsData } from '@/app/page';

type Props = { data: NewsData; done: boolean; onDone: () => void };

export default function NewsCard({ data, done, onDone }: Props) {
  function renderBody(text: string) {
    const parts = text.split(/(\【[^\】]+\】)/g);
    return parts.map((p, i) => {
      if (p.startsWith('【') && p.endsWith('】')) {
        const inner = p.slice(1, -1);
        const cls =
          inner.startsWith('+') ? 'dp up'
          : inner.startsWith('-') ? 'dp dn'
          : 'dp';
        return (
          <span key={i} className={cls}>
            {inner}
          </span>
        );
      }
      return <span key={i}>{p}</span>;
    });
  }

  return (
    <div className={`card${done ? ' completed' : ''}`}>
      <div className="card-header">
        <span className="card-icon">📡</span>
        <span className="card-label">今日信号</span>
      </div>
      <div className="card-body">
        <div className={`badge ${data.noiseLevel === 'high' ? 'hot' : 'calm'}`}>
          {data.noiseLevel === 'high' ? '⚡' : '🌊'} {data.summary}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {data.items.map((item, i) => (
            <div
              key={i}
              className={`news-item${i < data.items.length - 1 ? ' has-border' : ''}`}
            >
              <div className="news-item-head">
                <div className="news-item-title">{item.title}</div>
                <div className="news-item-src">{item.source}</div>
              </div>
              <div className="news-item-body">
                {item.body
                  .split('\n')
                  .filter(Boolean)
                  .map((para, j) => (
                    <p key={j}>{renderBody(para)}</p>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="card-hr" />
      <div className="card-footer">
        <button
          className={`btn btn-primary${done ? ' done' : ''}`}
          onClick={onDone}
          disabled={done}
        >
          {done ? '✓ 完成' : '✓ 已读'}
        </button>
      </div>
    </div>
  );
}
