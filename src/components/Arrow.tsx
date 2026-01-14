import './Arrow.css';

interface ArrowProps {
  type: 'horizontal' | 'vertical' | 'down-turn';
  color?: string;
}

export function Arrow({ type, color = '#94a3b8' }: ArrowProps) {
  if (type === 'horizontal') {
    return (
      <svg className="arrow arrow-horizontal" viewBox="0 0 40 20" fill="none">
        <path
          d="M0 10 L30 10 M25 5 L30 10 L25 15"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === 'vertical') {
    return (
      <svg className="arrow arrow-vertical" viewBox="0 0 20 40" fill="none">
        <path
          d="M10 0 L10 30 M5 25 L10 30 L15 25"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === 'down-turn') {
    return (
      <svg className="arrow arrow-down-turn" viewBox="0 0 60 60" fill="none">
        <path
          d="M5 5 L5 45 Q5 55 15 55 L50 55 M45 50 L50 55 L45 60"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  return null;
}
