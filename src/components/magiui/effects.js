import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import styled, { css, keyframes } from 'styled-components';

// Small React 16 ports of Magic UI effects. All of them respect prefers-reduced-motion.
const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// Hyper Text: letters scramble, then settle left to right.
export const HyperText = ({ text, duration = 900 }) => {
  const [shown, setShown] = useState(text);
  useEffect(() => {
    if (reduced()) {
      return undefined;
    }
    let raf;
    const start = performance.now();
    const step = now => {
      const p = Math.min(1, (now - start) / duration);
      const fixed = Math.floor(p * text.length);
      setShown(
        text
          .split('')
          .map((c, i) =>
            i < fixed || !/[a-z]/i.test(c) ? c : LETTERS[Math.floor(Math.random() * 26)],
          )
          .join(''),
      );
      if (p < 1) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [text, duration]);
  return <span aria-label={text}>{shown}</span>;
};

const rotateIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
`;
const RotateItem = styled.span`
  display: inline-block;
  animation: ${rotateIn} 0.5s ease-out;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

// Word Rotate: cycles through lines; shows the first one when motion is reduced.
export const WordRotate = ({ words, interval = 3500 }) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced() || words.length < 2) {
      return undefined;
    }
    const id = setInterval(() => setI(n => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words, interval]);
  return <RotateItem key={i}>{words[i]}</RotateItem>;
};

// Number Ticker: counts up once when it scrolls into view.
export const NumberTicker = ({ value, duration = 1600 }) => {
  const [n, setN] = useState(reduced() ? value : 0);
  const [el, setEl] = useState(null);
  useEffect(() => {
    if (!el || reduced()) {
      return undefined;
    }
    let raf;
    const run = () => {
      const start = performance.now();
      const step = now => {
        const p = Math.min(1, (now - start) / duration);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) {
          raf = requestAnimationFrame(step);
        }
      };
      raf = requestAnimationFrame(step);
    };
    if (!('IntersectionObserver' in window)) {
      run();
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        run();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [el, value, duration]);
  return <span ref={setEl}>{n.toLocaleString('en-US')}</span>;
};

const drift = keyframes`
  to { transform: translate(18px, -26px); }
`;
const Dot = styled.span`
  position: absolute;
  border-radius: 50%;
  background: #64ffda;
  animation: ${drift} 9s ease-in-out infinite alternate;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
const DotLayer = styled.div`
  position: absolute;
  inset: 0;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: -1;
`;
const DOTS = Array.from({ length: 40 }, (_, k) => ({
  left: `${(k * 37) % 100}%`,
  top: `${(k * 53) % 100}%`,
  size: 2 + (k % 3),
  opacity: 0.15 + (k % 4) * 0.08,
  delay: `-${k % 9}s`,
}));

// Particles: faint drifting dots behind a section (CSS only).
export const Particles = () => (
  <DotLayer aria-hidden="true">
    {DOTS.map((d, k) => (
      <Dot
        key={k}
        style={{
          left: d.left,
          top: d.top,
          width: d.size,
          height: d.size,
          opacity: d.opacity,
          animationDelay: d.delay,
        }}
      />
    ))}
  </DotLayer>
);

const Bar = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  width: 100%;
  background: #64ffda;
  transform-origin: 0 50%;
  z-index: 100;
  pointer-events: none;
`;

// Scroll Progress: teal bar at the top of the page.
export const ScrollProgress = () => {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <Bar style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
};

const spin = keyframes`
  to { transform: rotate(1turn); }
`;
// Border Beam (Magic UI): light running round the edge of a position: relative card.
// The parent sets its opacity, so it only shows on hover or focus.
export const BorderBeam = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 1.5px;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s ease;
  -webkit-mask: linear-gradient(#000, #000) content-box, linear-gradient(#000, #000);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  &:before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 1000px;
    height: 1000px;
    margin: -500px 0 0 -500px;
    background: conic-gradient(transparent 0 65%, #64ffda 95%, transparent);
    animation: ${spin} 4s linear infinite;
    animation-play-state: paused;
  }
  *:hover > &:before,
  *:focus-within > &:before {
    animation-play-state: running;
  }
  @media (prefers-reduced-motion: reduce) {
    &:before {
      animation: none;
      background: #64ffda;
    }
  }
`;

// 3D Card (Aceternity UI): tilt towards the cursor, using --rx/--ry from trackSpotlight.
export const tilt = css`
  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))
      translateY(-5px);
  }
`;

// Magic Card: call on mouse move; the card's CSS reads --x/--y for its spotlight
// and --rx/--ry (at most 4deg) for its tilt.
export const trackSpotlight = e => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  e.currentTarget.style.setProperty('--rx', `${4 - (8 * (e.clientY - r.top)) / r.height}deg`);
  e.currentTarget.style.setProperty('--ry', `${(8 * (e.clientX - r.left)) / r.width - 4}deg`);
};

HyperText.propTypes = { text: PropTypes.string.isRequired, duration: PropTypes.number };
WordRotate.propTypes = {
  words: PropTypes.arrayOf(PropTypes.string).isRequired,
  interval: PropTypes.number,
};
NumberTicker.propTypes = { value: PropTypes.number.isRequired, duration: PropTypes.number };
