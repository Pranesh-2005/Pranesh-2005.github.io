import React, { useEffect, useRef } from 'react';
import sr from '@utils/sr';
import { srConfig } from '@config';
import styled, { keyframes } from 'styled-components';
import { theme, mixins, media, Section, Heading } from '@styles';
const { colors, fontSizes, fonts } = theme;

const ALL_PRS =
  'https://github.com/search?q=is%3Apr+author%3APranesh-2005+is%3Amerged+repo%3Ahuggingface%2Ftransformers+repo%3Aggml-org%2Fllama.cpp+repo%3Apipecat-ai%2Fpipecat+repo%3Aneuml%2Ftxtai+repo%3AArize-ai%2Fopeninference+repo%3AStarTrail-org%2FPixelRAG+repo%3Adocling-project%2Fdocling+repo%3ASignificant-Gravitas%2FAutoGPT+repo%3Aassafelovic%2Fgpt-researcher+repo%3Ahome-assistant%2Fcore&type=pullrequests';

// x/y: node centre in the 1000x480 diagram (left column x=100, right column x=900).
const REPOS = [
  {
    name: 'Home Assistant',
    meta: '★93k · 1 PR',
    url: 'https://github.com/home-assistant/core/pull/200344',
    x: 100,
    y: 60,
  },
  {
    name: 'AutoGPT',
    meta: '★188k · 1 PR',
    url: 'https://github.com/Significant-Gravitas/AutoGPT/pull/18465',
    x: 100,
    y: 150,
  },
  {
    name: 'Transformers',
    meta: '★169k · 1 PR',
    url: 'https://github.com/huggingface/transformers/pull/51761',
    x: 100,
    y: 240,
  },
  {
    name: 'llama.cpp',
    meta: '★137k · 1 PR',
    url: 'https://github.com/ggml-org/llama.cpp/pull/33548',
    x: 100,
    y: 330,
  },
  {
    name: 'IBM Docling',
    meta: '★72k · 2 PRs',
    url: 'https://github.com/docling-project/docling/pulls?q=is%3Apr+author%3APranesh-2005+is%3Amerged',
    x: 100,
    y: 420,
  },
  {
    name: 'Pipecat',
    meta: '★17.6k · 2 PRs',
    url: 'https://github.com/pipecat-ai/pipecat/pulls?q=is%3Apr+author%3APranesh-2005+is%3Amerged',
    x: 100,
    y: 510,
  },
  {
    name: 'GPT Researcher',
    meta: '★31k · 1 PR',
    url: 'https://github.com/assafelovic/gpt-researcher/pull/2475',
    x: 900,
    y: 105,
  },
  {
    name: 'Google ADK',
    meta: '★22.8k · 1 PR',
    url: 'https://github.com/google/adk-python/commit/3a4b783ab',
    x: 900,
    y: 195,
  },
  {
    name: 'txtai',
    meta: '★13.7k · 2 PRs',
    url: 'https://github.com/neuml/txtai/pulls?q=is%3Apr+author%3APranesh-2005+is%3Amerged',
    x: 900,
    y: 285,
  },
  {
    name: 'PixelRAG',
    meta: '★11k · 1 PR',
    url: 'https://github.com/StarTrail-org/PixelRAG/pull/224',
    x: 900,
    y: 375,
  },
  {
    name: 'OpenInference',
    meta: 'Arize · 2 PRs',
    url: 'https://github.com/Arize-ai/openinference/pulls?q=is%3Apr+author%3APranesh-2005+is%3Amerged',
    x: 900,
    y: 465,
  },
];
const CX = 500;
const CY = 285;
// Beams run centre to centre; the opaque boxes sit on top, so ends stay joined at any width.
const beam = ({ x, y }) => {
  const mx = (x + CX) / 2;
  return `M${x} ${y} C ${mx} ${y}, ${mx} ${CY}, ${CX} ${CY}`;
};

const flow = keyframes`
  from { stroke-dashoffset: 600; }
  to { stroke-dashoffset: 0; }
`;

const StyledContainer = styled(Section)`
  ${mixins.flexCenter};
  flex-direction: column;
  align-items: flex-start;
`;
const StyledIntro = styled.p`
  font-size: ${fontSizes.xl};
  margin: 0 0 40px;
  a {
    ${mixins.inlineLink};
  }
`;
const StyledDiagram = styled.div`
  position: relative;
  width: 100%;
  max-width: 1000px;
  height: 570px;
  margin: 0 auto;
  svg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
  .track {
    stroke: ${colors.lightestNavy};
  }
  .flow {
    stroke: ${colors.green};
    stroke-dasharray: 60 540;
    animation: ${flow} 3s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .flow {
      display: none;
    }
  }
  ${media.tablet`
    height: auto;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    svg { display: none; }
  `};
`;
const StyledNode = styled.a`
  position: absolute;
  width: 180px;
  height: 64px;
  margin: -32px 0 0 -90px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: ${theme.borderRadius};
  background-color: ${colors.lightNavy};
  border: 1px solid ${colors.lightestNavy};
  transition: ${theme.transition};
  &:hover,
  &:focus {
    border-color: ${colors.green};
    transform: translateY(-2px);
  }
  &:after {
    display: none !important;
  }
  strong {
    font-size: ${fontSizes.lg};
    color: ${colors.lightestSlate};
    font-weight: 600;
  }
  span {
    font-family: ${fonts.SFMono};
    font-size: ${fontSizes.xs};
    color: ${colors.green};
  }
  ${media.tablet`
    position: static;
    width: auto;
    margin: 0;
  `};
`;
const StyledHub = styled(StyledNode)`
  width: 160px;
  height: 80px;
  margin: -40px 0 0 -80px;
  border: 2px solid ${colors.green};
  box-shadow: 0 0 40px -8px rgba(100, 255, 218, 0.45);
  ${media.tablet`
    grid-column: 1 / -1;
    order: -1;
  `};
`;

const OpenSource = () => {
  const revealContainer = useRef(null);
  useEffect(() => sr.reveal(revealContainer.current, srConfig()), []);

  return (
    <StyledContainer id="opensource" ref={revealContainer}>
      <Heading>Open Source</Heading>
      <StyledIntro>
        15 merged pull requests in the libraries AI runs on.{' '}
        <a href={ALL_PRS} target="_blank" rel="nofollow noopener noreferrer">
          Browse the PRs on GitHub
        </a>
      </StyledIntro>
      <StyledDiagram>
        <svg viewBox="0 0 1000 570" preserveAspectRatio="none" aria-hidden="true">
          {REPOS.map((r, i) => (
            <g key={r.name}>
              <path
                className="track"
                d={beam(r)}
                fill="none"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <path
                className="flow"
                d={beam(r)}
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{ animationDelay: `${-i * 0.45}s` }}
              />
            </g>
          ))}
        </svg>
        <StyledHub as="div" style={{ left: '50%', top: `${(CY / 570) * 100}%` }}>
          <strong>Pranesh</strong>
          <span>15 merged PRs</span>
        </StyledHub>
        {REPOS.map(r => (
          <StyledNode
            key={r.name}
            href={r.url}
            target="_blank"
            rel="nofollow noopener noreferrer"
            style={{ left: `${r.x / 10}%`, top: `${(r.y / 570) * 100}%` }}
          >
            <strong>{r.name}</strong>
            <span>{r.meta}</span>
          </StyledNode>
        ))}
      </StyledDiagram>
    </StyledContainer>
  );
};

export default OpenSource;
