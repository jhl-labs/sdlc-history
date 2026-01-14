import type { Era } from '../types/sdlc';
import { PipelineStage } from './PipelineStage';
import './EraSlide.css';

interface EraSlideProps {
  era: Era;
  index: number;
  total: number;
}

export function EraSlide({ era, index, total }: EraSlideProps) {
  const keyMilestones = era.milestones.filter(m => m.isKey).slice(0, 4);

  return (
    <div className="era-slide" style={{ '--era-color': era.color } as React.CSSProperties}>
      {/* ===== HEADER ===== */}
      <header className="slide-header">
        <div className="header-left">
          <div className="era-badge">
            <span className="era-num">{String(index + 1).padStart(2, '0')}</span>
            <span className="era-divider">/</span>
            <span className="era-total">{String(total).padStart(2, '0')}</span>
          </div>
          <div className="era-info">
            <h1 className="era-title">{era.name}</h1>
            <p className="era-subtitle">{era.subtitle}</p>
          </div>
          <span className="era-year">{era.yearRange}</span>
        </div>

        <div className="header-right">
          <div className="metric-group">
            <div className="metric">
              <div className="metric-header">
                <span>🤖 AI 영향도</span>
                <strong>{era.ai.influence}%</strong>
              </div>
              <div className="metric-bar"><div className="metric-fill ai" style={{ width: `${era.ai.influence}%` }} /></div>
            </div>
            <div className="metric">
              <div className="metric-header">
                <span>⚙️ 자동화</span>
                <strong>{era.ai.automation}%</strong>
              </div>
              <div className="metric-bar"><div className="metric-fill auto" style={{ width: `${era.ai.automation}%` }} /></div>
            </div>
            <div className="metric">
              <div className="metric-header">
                <span>🔄 CI/CD</span>
                <strong>{era.cicd.coverage}%</strong>
              </div>
              <div className="metric-bar"><div className="metric-fill cicd" style={{ width: `${era.cicd.coverage}%` }} /></div>
            </div>
            <div className="metric">
              <div className="metric-header">
                <span>🦾 Agent</span>
                <strong>{era.ai.agentCoverage}%</strong>
              </div>
              <div className="metric-bar"><div className="metric-fill agent" style={{ width: `${era.ai.agentCoverage}%` }} /></div>
            </div>
          </div>
        </div>
      </header>

      {/* ===== MAIN PIPELINE ===== */}
      <main className="slide-main">
        {/* Tagline */}
        <div className="tagline-banner">
          <span className="tagline-text">{era.tagline}</span>
        </div>

        {/* CI/CD Info Bar + Domain Legend */}
        <div className="info-row">
          <div className="cicd-bar">
            {era.cicd.enabled ? (
              <>
                <div className="cicd-label">
                  <span className="cicd-badge">{era.cicd.label || era.cicd.type.toUpperCase()}</span>
                  <span className="cicd-coverage">{era.cicd.coverage}% Coverage</span>
                </div>
                <div className="cicd-tools">
                  {era.cicd.tools.map((tool) => (
                    <span key={tool} className="cicd-tool">{tool}</span>
                  ))}
                </div>
              </>
            ) : (
              <span className="cicd-none">CI/CD 미도입 시대</span>
            )}
          </div>
          <div className="domain-legend">
            <span className="legend-item human">👤 Human</span>
            <span className="legend-item auto">⚙️ Auto</span>
            <span className="legend-item ai">🤖 AI</span>
            <span className="legend-item agent">🦾 Agent</span>
          </div>
        </div>

        {/* Developer Lane */}
        <div className="pipeline-lane dev-lane">
          <div className="lane-header">
            <span className="lane-icon">{era.developerLane.icon}</span>
            <div className="lane-info">
              <span className="lane-title">{era.developerLane.title}</span>
              <span className="lane-desc">{era.developerLane.desc}</span>
            </div>
            <span className="lane-executor">{era.developerLane.executor}</span>
          </div>
          <div className="lane-stages">
            {era.developerStages.map((stage, i) => (
              <PipelineStage
                key={stage.id}
                stage={stage}
                color={era.color}
                isLast={i === era.developerStages.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Infrastructure Lane */}
        <div className="pipeline-lane infra-lane">
          <div className="lane-header">
            <span className="lane-icon">{era.infraLane.icon}</span>
            <div className="lane-info">
              <span className="lane-title">{era.infraLane.title}</span>
              <span className="lane-desc">{era.infraLane.desc}</span>
            </div>
            <span className="lane-executor">{era.infraLane.executor}</span>
          </div>
          <div className="lane-stages">
            {era.infraStages.map((stage, i) => (
              <PipelineStage
                key={stage.id}
                stage={stage}
                color={era.color}
                isLast={i === era.infraStages.length - 1}
              />
            ))}
          </div>
        </div>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="slide-footer">
        {/* Role Cards */}
        <div className="footer-section roles-section">
          <div className="role-card human">
            <span className="role-icon">👤</span>
            <span className="role-label">Human</span>
            <p className="role-text">{era.ai.humanRole}</p>
          </div>
          <div className="role-card ai">
            <span className="role-icon">🤖</span>
            <span className="role-label">AI/Agent</span>
            <p className="role-text">{era.ai.aiRole}</p>
          </div>
        </div>

        {/* Key Milestones */}
        <div className="footer-section milestones-section">
          <div className="section-title">📅 Key Milestones</div>
          <div className="milestones-list">
            {keyMilestones.map((m, i) => (
              <div key={i} className="milestone-item">
                <span className="ms-icon">{m.icon}</span>
                <span className="ms-year">{m.year}</span>
                <span className="ms-text">{m.event}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Culture & Characteristics */}
        <div className="footer-section culture-section">
          <div className="section-title">🔄 Culture Shift</div>
          <div className="culture-list">
            {era.cultureChanges.slice(0, 3).map((change, i) => (
              <div key={i} className="culture-item">
                <span className="culture-before">{change.before}</span>
                <span className="culture-arrow">→</span>
                <span className="culture-after">{change.after}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Tools */}
        <div className="footer-section tools-section">
          <div className="section-title">🛠️ Key Tools</div>
          <div className="tools-list">
            {era.keyTools.slice(0, 6).map((tool, i) => (
              <span key={i} className="tool-chip">{tool}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
