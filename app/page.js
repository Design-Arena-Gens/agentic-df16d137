'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [systemInfo, setSystemInfo] = useState(null);
  const [selectedWorkflow, setSelectedWorkflow] = useState('auto');
  const [sessionId, setSessionId] = useState(null);

  useEffect(() => {
    loadSystemInfo();
    setSessionId(`session_${Date.now()}`);
  }, []);

  const loadSystemInfo = async () => {
    try {
      const response = await fetch('/api/system-info');
      const data = await response.json();
      setSystemInfo(data);
    } catch (error) {
      console.error('Failed to load system info:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResults(null);

    try {
      const response = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          sessionId,
          workflow: selectedWorkflow === 'auto' ? null : selectedWorkflow,
        }),
      });

      const data = await response.json();
      setResults(data);
    } catch (error) {
      setResults({ error: error.message });
    } finally {
      setLoading(false);
    }
  };

  const renderResult = (result) => {
    if (!result) return null;

    if (result.error) {
      return <div className={styles.error}>Error: {result.error}</div>;
    }

    return (
      <div className={styles.results}>
        <div className={styles.resultSection}>
          <h3>Analysis Complete</h3>
          <div className={styles.metadata}>
            <span>Session: {result.sessionId}</span>
            <span>Time: {new Date(result.timestamp).toLocaleTimeString()}</span>
          </div>
        </div>

        {result.result && result.result.workflow && (
          <div className={styles.workflow}>
            <h4>Workflow Steps</h4>
            {result.result.workflow.map((step, idx) => (
              <div key={idx} className={styles.workflowStep}>
                <div className={styles.stepHeader}>
                  <strong>{step.agent}</strong>
                  <span className={styles.stepAction}>{step.action}</span>
                </div>
                <div className={styles.stepResult}>
                  {typeof step.result.response === 'string'
                    ? step.result.response
                    : JSON.stringify(step.result.response, null, 2)}
                </div>
              </div>
            ))}
          </div>
        )}

        {result.result && result.result.primaryResult && (
          <div className={styles.primaryResult}>
            <h4>Primary Analysis</h4>
            <div className={styles.resultContent}>
              {result.result.primaryResult.response}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Legal AI Agent System</h1>
        <p className={styles.subtitle}>
          Production-Quality Multi-Agent Legal Analysis Platform
        </p>
      </header>

      {systemInfo && (
        <div className={styles.systemInfo}>
          <h3>System Capabilities</h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <strong>Version</strong>
              <span>{systemInfo.version}</span>
            </div>
            <div className={styles.infoCard}>
              <strong>Agents</strong>
              <span>{systemInfo.agents?.length || 0}</span>
            </div>
            <div className={styles.infoCard}>
              <strong>Workflows</strong>
              <span>{systemInfo.workflows?.length || 0}</span>
            </div>
          </div>
          <div className={styles.capabilities}>
            <strong>Available Agents:</strong>
            <div className={styles.agentList}>
              {systemInfo.agents?.map((agent) => (
                <span key={agent} className={styles.agentBadge}>
                  {agent}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <main className={styles.main}>
        <div className={styles.inputSection}>
          <form onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="workflow">Workflow Type</label>
              <select
                id="workflow"
                value={selectedWorkflow}
                onChange={(e) => setSelectedWorkflow(e.target.value)}
                className={styles.select}
              >
                <option value="auto">Auto-Detect</option>
                <option value="contractReview">Contract Review</option>
                <option value="legalResearch">Legal Research</option>
                <option value="clauseDrafting">Clause Drafting</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="query">Legal Query or Document</label>
              <textarea
                id="query"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter your legal question, paste a contract for review, or describe what you need..."
                className={styles.textarea}
                rows={8}
              />
            </div>

            <button
              type="submit"
              disabled={loading || !query.trim()}
              className={styles.submitButton}
            >
              {loading ? 'Processing...' : 'Analyze'}
            </button>
          </form>
        </div>

        {renderResult(results)}
      </main>

      <footer className={styles.footer}>
        <div className={styles.disclaimer}>
          <strong>⚠️ Important Disclaimer:</strong> This system provides legal
          information and analysis for educational purposes only. It does not
          constitute legal advice. Always consult with a licensed attorney for
          legal matters.
        </div>
        <div className={styles.ethics}>
          <h4>Ethics & Safety Principles</h4>
          <ul>
            <li>All outputs are informational only, not legal advice</li>
            <li>Recommends professional legal counsel for important matters</li>
            <li>Maintains confidentiality awareness and data protection</li>
            <li>Flags potential illegality or ethical concerns</li>
            <li>Promotes access to justice while respecting professional boundaries</li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
