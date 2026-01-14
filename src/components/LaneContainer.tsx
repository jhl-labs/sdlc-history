import type { ReactNode } from 'react';
import './LaneContainer.css';

interface LaneContainerProps {
  children: ReactNode;
  type: 'developer' | 'infrastructure';
  color: string;
}

export function LaneContainer({ children, type, color }: LaneContainerProps) {
  const config = {
    developer: {
      icon: '💻',
      title: 'Developer',
      subtitle: 'Local Environment'
    },
    infrastructure: {
      icon: '☁️',
      title: 'Infrastructure',
      subtitle: 'CI/CD Pipeline'
    }
  };

  const { icon, title, subtitle } = config[type];

  return (
    <div
      className={`lane lane-${type}`}
      style={{ '--lane-color': color } as React.CSSProperties}
    >
      <div className="lane-label">
        <span className="lane-icon">{icon}</span>
        <div className="lane-text">
          <span className="lane-title">{title}</span>
          <span className="lane-subtitle">{subtitle}</span>
        </div>
      </div>
      <div className="lane-stages">
        {children}
      </div>
    </div>
  );
}
