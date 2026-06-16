import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { AuditResponse } from './types';

interface Props {
  data: AuditResponse;
}

function AuditResults({ data }: Props) {
  const chartData = [
    { name: 'SEO Score', value: data.pageSpeed.seoScore },
    { name: 'Performance', value: data.pageSpeed.performanceScore },
  ];

  const passedCount = data.checks.filter(c => c.passed).length;
  const checksScore = Math.round((passedCount / data.checks.length) * 100);

  const overallScore = Math.round(
    (data.pageSpeed.seoScore + data.pageSpeed.performanceScore + checksScore) / 3
  );

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#22c55e'; // green
    if (score >= 50) return '#f59e0b'; // orange
    return '#ef4444'; // red
  };

  return (
    <div className="results">
      <h2>Audit Results for {data.url}</h2>

      {/* Overall Score Gauge */}
      <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
        <div
          style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            border: `8px solid ${getScoreColor(overallScore)}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ fontSize: '32px', fontWeight: 'bold', color: getScoreColor(overallScore) }}>
            {overallScore}
          </span>
          <span style={{ fontSize: '12px', color: '#888' }}>Overall</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData}>
          <XAxis dataKey="name" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Bar dataKey="value" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>

      <h3>Checks</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {data.checks.map(check => {
          const color = check.passed
            ? '#22c55e'
            : check.severity === 'high'
            ? '#ef4444'
            : check.severity === 'medium'
            ? '#f59e0b'
            : '#eab308';

          return (
            <li
              key={check.name}
              style={{
                color,
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                marginBottom: '8px',
                padding: '8px',
                borderLeft: `3px solid ${color}`,
                background: 'rgba(255,255,255,0.03)',
              }}
            >
              <span>{check.passed ? '✅' : '⚠️'}</span>
              <span>
                <strong>{check.name}:</strong> {check.message}
              </span>
            </li>
          );
        })}
      </ul>

      <h3>AI Recommendations</h3>
      <p style={{ whiteSpace: 'pre-wrap' }}>{data.aiReport}</p>
    </div>
  );
}

export default AuditResults;