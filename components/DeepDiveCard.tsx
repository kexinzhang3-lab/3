import type { DeepDiveData } from '@/app/page';

type Props = { data: DeepDiveData; done: boolean; onDone: () => void };

const typeConfig = {
  interview: { label: '🎤 访谈', cls: 'dd-badge-interview' },
  essay: { label: '📑 长文', cls: 'dd-badge-essay' },
  podcast: { label: '🎧 播客', cls: 'dd-badge-podcast' },
};

export default function DeepDiveCard({ data, done, onDone }: Props) {
  const tc = typeConfig[data.contentType] ?? typeConfig.essay;
  return (
    <div className={`card${done ? ' completed' : ''}`}>
      <div className="card-header">
        <span className="card-icon">🎙️</span>
        <span className="card-label">深度内容</span>
      </div>
      <div className="card-body">
        <div className={`dd-type-badge ${tc.cls}`}>{tc.label}</div>
        <div className="article-meta">
          <span className="source-name">{data.source}</span>
          {data.duration && (
            <>
              <span style={{ color: 'var(--border)' }}>·</span>
              <span className="source-name">{data.duration}</span>
            </>
          )}
          {data.tags.map((t) => (
            <span key={t} className="tag t1">
              #{t}
            </span>
          ))}
        </div>
        <div className="article-title">{data.title}</div>
        {data.oneLiner && (
          <div
            style={{
              fontSize: 13,
              color: 'var(--muted)',
              marginBottom: 13,
              lineHeight: 1.5,
            }}
          >
            {data.oneLiner}
          </div>
        )}
        <div className="card-hr" style={{ margin: '12px 0' }} />
        <div className="dd-section-label">
          核心洞察 · {data.insights.length}条
        </div>
        {data.insights.map((ins, i) => (
          <div key={i} className="insight-item">
            <span className="insight-dot">·</span>
            <span>{ins}</span>
          </div>
        ))}
        {data.relevance && (
          <div className="relevance-box">
            <div className="relevance-label">💡 和你有什么关系</div>
            <div className="relevance-body">{data.relevance}</div>
          </div>
        )}
      </div>
      <div className="card-hr" />
      <div className="card-footer">
        {data.link && (
          <a href={data.link} target="_blank" rel="noopener noreferrer">
            <button type="button" className="btn btn-secondary">
              原链接 ↗
            </button>
          </a>
        )}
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
