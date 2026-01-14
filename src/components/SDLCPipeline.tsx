import { useState, useEffect } from 'react';
import { eras } from '../data/eras';
import { EraSlide } from './EraSlide';
import './SDLCPipeline.css';

export function SDLCPipeline() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % eras.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + eras.length) % eras.length);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="ppt-container">
      <div className="slide-wrapper">
        <EraSlide era={eras[currentSlide]} index={currentSlide} total={eras.length} />
      </div>

      {/* Navigation */}
      <button className="nav-btn nav-prev" onClick={prevSlide}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button className="nav-btn nav-next" onClick={nextSlide}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Slide Indicators */}
      <div className="slide-indicators">
        {eras.map((era, i) => (
          <button
            key={era.id}
            className={`indicator ${i === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(i)}
            style={{ '--indicator-color': era.color } as React.CSSProperties}
          >
            <span className="indicator-tooltip">{era.name}</span>
          </button>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${((currentSlide + 1) / eras.length) * 100}%`,
            background: eras[currentSlide].color
          }}
        />
      </div>

      {/* Keyboard Hint */}
      <div className="keyboard-hint">
        <span>← →</span> or <span>Space</span> to navigate
      </div>
    </div>
  );
}
