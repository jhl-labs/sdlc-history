import type { Stage } from '../types/sdlc';
import './PipelineStage.css';

interface PipelineStageProps {
  stage: Stage;
  color: string;
  isLast?: boolean;
}

type DomainType = 'human' | 'auto' | 'ai' | 'agent';

function getDomainType(stage: Stage): DomainType {
  if (stage.agentDriven) return 'agent';
  if (stage.aiEnhanced) return 'ai';
  if (stage.automationLevel >= 50) return 'auto';
  return 'human';
}

const domainConfig: Record<DomainType, { badge: string; label: string }> = {
  human: { badge: '👤', label: 'Human' },
  auto: { badge: '⚙️', label: 'Auto' },
  ai: { badge: '🤖', label: 'AI' },
  agent: { badge: '🦾', label: 'Agent' },
};

export function PipelineStage({ stage, color, isLast }: PipelineStageProps) {
  const displayTools = stage.tools.slice(0, 2);
  const displayKeywords = stage.keywords.slice(0, 2);
  const moreTools = stage.tools.length - 2;

  const domain = getDomainType(stage);
  const { badge, label } = domainConfig[domain];

  return (
    <div className="stage-wrapper">
      <div
        className={`stage domain-${domain}`}
        style={{ '--stage-color': color } as React.CSSProperties}
        title={`${stage.name}\n영역: ${label}\n자동화: ${stage.automationLevel}%\n도구: ${stage.tools.join(', ')}`}
      >
        {/* Domain Badge */}
        <div className="stage-badge-row">
          <span className={`badge badge-${domain}`}>{badge} {label}</span>
        </div>

        {/* Stage Name */}
        <div className="stage-name">{stage.name}</div>
        {stage.subLabel && <div className="stage-sublabel">{stage.subLabel}</div>}

        {/* Automation Bar */}
        <div className="auto-bar-wrap">
          <div className="auto-bar">
            <div className="auto-fill" style={{ width: `${stage.automationLevel}%` }} />
          </div>
          <span className="auto-pct">{stage.automationLevel}%</span>
        </div>

        {/* Tools - 2개만 표시 */}
        <div className="stage-tools">
          {displayTools.map((tool) => (
            <span key={tool} className="tool-tag">{tool}</span>
          ))}
          {moreTools > 0 && <span className="tool-more">+{moreTools}</span>}
        </div>

        {/* Keywords - 2개만 표시 */}
        <div className="stage-keywords">
          {displayKeywords.map((kw) => (
            <span key={kw} className="kw-tag">{kw}</span>
          ))}
        </div>
      </div>

      {!isLast && (
        <svg className="stage-arrow" viewBox="0 0 24 24">
          <path
            d="M5 12h14M13 5l7 7-7 7"
            stroke={color}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
