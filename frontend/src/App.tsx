import { useState } from 'react';
import axios from 'axios';
import AuditResults from './AuditResults';
import type { AuditResponse } from './types';
import './App.css';

function App() {
  const [url, setUrl] = useState('');
  const [data, setData] = useState<AuditResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const runAudit = async () => {
    setLoading(true);
    try {
      const res = await axios.post<AuditResponse>('http://localhost:3001/api/audit', { url });
      setData(res.data);
    } catch (err) {
      alert('Audit failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>AI SEO Audit Tool</h1>
      <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com" />
      <button onClick={runAudit} disabled={loading}>{loading ? 'Auditing...' : 'Run Audit'}</button>
     {loading && (
  <div className="skeleton-loader">
    <p style={{ color: '#888', marginBottom: '12px' }}>
      This can take 15-30 seconds — Google is running a full speed test on the page...
    </p>
    <div className="skeleton-bar" style={{ width: '60%' }} />
    <div className="skeleton-bar" style={{ width: '80%' }} />
    <div className="skeleton-bar" style={{ width: '45%' }} />
    <div className="skeleton-bar" style={{ width: '90%' }} />
  </div>
)}
{data && !loading && <AuditResults data={data} />}
    </div>
  );
}

export default App;