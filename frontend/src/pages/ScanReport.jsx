import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { scansApi } from '../services/api';

const SEVERITY_ORDER = ['critical', 'high', 'medium', 'low', 'info'];

const SEVERITY_CONFIG = {
  critical: { label: 'Critical', color: '#dc2626', bg: '#fef2f2', priority: 1 },
  high: { label: 'High', color: '#ea580c', bg: '#fff7ed', priority: 2 },
  medium: { label: 'Medium', color: '#ca8a04', bg: '#fefce8', priority: 3 },
  low: { label: 'Low', color: '#2563eb', bg: '#eff6ff', priority: 4 },
  info: { label: 'Info', color: '#6b7280', bg: '#f9fafb', priority: 5 }
};

const getSeverityLabel = (severity) => SEVERITY_CONFIG[severity?.toLowerCase()] || { label: 'Unknown', color: '#6b7280', bg: '#f9fafb', priority: 6 };

export const ScanReport = () => {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedTool, setExpandedTool] = useState(null);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const { data } = await scansApi.getReport(id);
        setReport(data);
      } catch (err) {
        setError('Failed to load report');
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [id]);

  const exportReport = (format) => {
    if (!report) return;
    
    let content = '';
    const filename = `security-report-${id}-${new Date().toISOString().split('T')[0]}`;
    
    if (format === 'json') {
      content = JSON.stringify(report, null, 2);
    } else if (format === 'markdown') {
      content = `# Security Scan Report\n\n`;
      content += `**Target:** ${report.target}\n`;
      content += `**Scan ID:** ${id}\n`;
      content += `**Date:** ${new Date(report.created_at).toLocaleString()}\n\n`;
      
      const summary = getSummary();
      content += `## Summary\n\n`;
      content += `- Total Findings: ${summary.total}\n`;
      Object.entries(summary.bySeverity).forEach(([sev, count]) => {
        content += `- ${sev}: ${count}\n`;
      });
      content += `\n## Detailed Findings\n\n`;
      
      Object.entries(report.results || {}).forEach(([tool, result]) => {
        content += `### ${tool}\n`;
        if (!result.findings?.length) {
          content += `- No issues found\n\n`;
        } else {
          result.findings.forEach((finding, idx) => {
            content += `#### ${idx + 1}. ${finding.title || 'Untitled'}\n`;
            content += `- Severity: ${finding.severity || 'Unknown'}\n`;
            if (finding.description) content += `- ${finding.description}\n`;
            if (finding.remediation) content += `- Recommendation: ${finding.remediation}\n`;
            content += '\n';
          });
        }
      });
    } else if (format === 'html') {
      content = generateHTMLReport();
    }
    
    const blob = new Blob([content], { type: format === 'html' ? 'text/html' : format === 'json' ? 'application/json' : 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.${format === 'markdown' ? 'md' : format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateHTMLReport = () => {
    const summary = getSummary();
    let html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Security Report - ${id}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 900px; margin: 0 auto; padding: 2rem; }
    h1 { color: #1e293b; }
    h2 { color: #334155; margin-top: 2rem; }
    .summary { display: flex; gap: 1rem; flex-wrap: wrap; margin: 1rem 0 2rem; }
    .card { padding: 1rem; border-radius: 8px; min-width: 100px; text-align: center; }
    .card.critical { background: #fef2f2; border: 2px solid #dc2626; }
    .card.high { background: #fff7ed; border: 2px solid #ea580c; }
    .card.medium { background: #fefce8; border: 2px solid #ca8a04; }
    .card.low { background: #eff6ff; border: 2px solid #2563eb; }
    .card.total { background: linear-gradient(135deg, #2563eb, #7c3aed); color: white; border: none; }
    .finding { background: #f9fafb; padding: 1rem; margin-bottom: 1rem; border-radius: 8px; border-left: 4px solid; }
    .severity { font-size: 0.75rem; padding: 0.25rem 0.5rem; border-radius: 4px; font-weight: 600; }
    .severity.critical { background: #fef2f2; color: #dc2626; }
    .severity.high { background: #fff7ed; color: #ea580c; }
    .severity.medium { background: #fefce8; color: #ca8a04; }
    .severity.low { background: #eff6ff; color: #2563eb; }
    .remediation { background: #f0fdf4; padding: 1rem; border-radius: 8px; margin-top: 1rem; }
  </style>
</head>
<body>
  <h1>Security Scan Report</h1>
  <p><strong>Target:</strong> ${report.target}</p>
  <p><strong>Scan ID:</strong> ${id}</p>
  <p><strong>Date:</strong> ${new Date(report.created_at).toLocaleString()}</p>
  
  <h2>Summary</h2>
  <div class="summary">
    <div class="card total"><strong>${summary.total}</strong><br>Total</div>
    ${SEVERITY_ORDER.map(sev => {
      const count = summary.bySeverity[sev] || 0;
      if (count === 0) return '';
      return `<div class="card ${sev}"><strong>${count}</strong><br>${sev}</div>`;
    }).join('')}
  </div>
  
  <h2>Findings</h2>`;

    Object.entries(report.results || {}).forEach(([tool, result]) => {
      if (!result.findings?.length) return;
      html += `<h3>${tool}</h3>`;
      result.findings.forEach((finding, idx) => {
        const sev = finding.severity?.toLowerCase() || 'info';
        html += `<div class="finding" style="border-left-color: ${SEVERITY_CONFIG[sev]?.color || '#6b7280'}">
          <span class="severity ${sev}">${SEVERITY_CONFIG[sev]?.label || 'Unknown'}</span>
          <h4>${idx + 1}. ${finding.title || 'Untitled'}</h4>
          ${finding.description ? `<p>${finding.description}</p>` : ''}
          ${finding.remediation ? `<div class="remediation"><strong>Recommendation:</strong><p>${finding.remediation}</p></div>` : ''}
        </div>`;
      });
    });

    html += `</body></html>`;
    return html;
  };

  const getSummary = () => {
    if (!report?.results) return { total: 0, bySeverity: {} };
    
    let totalFindings = 0;
    const bySeverity = {};
    
    Object.values(report.results).forEach(tool => {
      if (tool.findings?.length) {
        totalFindings += tool.findings.length;
        tool.findings.forEach(finding => {
          const severity = finding.severity?.toLowerCase() || 'info';
          bySeverity[severity] = (bySeverity[severity] || 0) + 1;
        });
      }
    });
    
    return { total: totalFindings, bySeverity };
  };

  const summary = report ? getSummary() : { total: 0, bySeverity: {} };

  if (loading) {
    return (
      <div className="report-page">
        <div className="report-loading">
          <div className="loading-spinner"></div>
          <p>Loading report...</p>
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="report-page">
        <div className="report-error">
          <h2>Report Not Found</h2>
          <p>{error || 'Unable to load scan report'}</p>
          <Link to="/history" className="btn-primary">Back to Scans</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="report-page">
      <div className="report-header">
        <div className="report-title">
          <h1>Security Scan Report</h1>
          <p className="report-subtitle">
            Target: <strong>{report.target}</strong> • Scan ID: #{id}
          </p>
        </div>
        <div className="report-actions">
          <button className="btn-export" onClick={() => exportReport('html')}>HTML</button>
          <button className="btn-export" onClick={() => exportReport('markdown')}>Markdown</button>
          <button className="btn-export" onClick={() => exportReport('json')}>JSON</button>
        </div>
      </div>

      <div className="report-meta">
        <span className="scan-date">
          Scanned on: {new Date(report.created_at).toLocaleDateString()}
        </span>
      </div>

      {summary.total === 0 ? (
        <div className="report-clean">
          <div className="clean-icon">✓</div>
          <h2>No Security Issues Found</h2>
          <p>Your code passed all security checks.</p>
        </div>
      ) : (
        <>
          <div className="report-summary">
            <div className="summary-overview">
              <div className="overview-card total">
                <span className="overview-number">{summary.total}</span>
                <span className="overview-label">Total Findings</span>
              </div>
              {SEVERITY_ORDER.map(severity => {
                const count = summary.bySeverity[severity] || 0;
                if (count === 0) return null;
                const config = SEVERITY_CONFIG[severity];
                return (
                  <div key={severity} className="overview-card" style={{ borderColor: config.color, background: config.bg }}>
                    <span className="overview-number" style={{ color: config.color }}>{count}</span>
                    <span className="overview-label">{config.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="report-findings">
            <h2>Security Findings</h2>
            
            {Object.entries(report.results || {}).map(([tool, result]) => {
              const findingsCount = result.findings?.length || 0;
              if (findingsCount === 0) return null;
              
              const isExpanded = expandedTool === tool;
              
              return (
                <div key={tool} className={`finding-tool ${isExpanded ? 'expanded' : ''}`}>
                  <div 
                    className="tool-header"
                    onClick={() => setExpandedTool(isExpanded ? null : tool)}
                  >
                    <div className="tool-info">
                      <span className="tool-name">{tool}</span>
                      <span className="tool-badge has-findings">
                        {findingsCount} finding(s)
                      </span>
                    </div>
                    <span className="expand-icon">{isExpanded ? '−' : '+'}</span>
                  </div>
                  
                  {isExpanded && (
                    <div className="tool-findings">
                      {result.findings.map((finding, idx) => {
                        const severity = getSeverityLabel(finding.severity);
                        return (
                          <div key={idx} className="finding-item" style={{ borderLeftColor: severity.color }}>
                            <div className="finding-header">
                              <span className="severity-badge" style={{ color: severity.color, background: severity.bg }}>
                                {severity.label}
                              </span>
                              <span className="finding-file">{finding.file || finding.location || 'N/A'}</span>
                            </div>
                            <div className="finding-title">{finding.title || finding.message}</div>
                            {finding.description && (
                              <p className="finding-description">{finding.description}</p>
                            )}
                            {finding.code && (
                              <div className="finding-code">
                                <code>{finding.code}</code>
                              </div>
                            )}
                            {finding.remediation && (
                              <div className="finding-remediation">
                                <h4>Recommendation</h4>
                                <p>{finding.remediation}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      <div className="report-footer">
        <p>This report was generated by Zodd Security Platform.</p>
      </div>
    </div>
  );
};

export default ScanReport;