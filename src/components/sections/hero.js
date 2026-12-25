import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { email } from '@config';
import styled, { keyframes } from 'styled-components';
import { HyperText, WordRotate, NumberTicker, Particles } from '../magiui/effects';
import { theme, mixins, media, Section } from '@styles';
const { colors, fontSizes, fonts, navDelay, loaderDelay } = theme;

const StyledContainer = styled(Section)`
  ${mixins.flexCenter};
  flex-direction: column;
  align-items: flex-start;
  position: relative;
  z-index: 0;
  min-height: 100vh;
  ${media.tablet`padding-top: 150px;`};
  div {
    width: 100%;
  }
`;
const StyledOverline = styled.h1`
  color: ${colors.green};
  margin: 0 0 20px 3px;
  font-size: ${fontSizes.md};
  font-family: ${fonts.SFMono};
  font-weight: normal;
  ${media.desktop`font-size: ${fontSizes.sm};`};
  ${media.tablet`font-size: ${fontSizes.smish};`};
`;
const StyledPraise = styled.h1`
  font-size: 30px;
  line-height: 1.5;
  margin: 0 2 20px 10px;
  ${media.desktop`font-size: 20px;`};
  ${media.tablet`font-size: 25px;`};
  ${media.phablet`font-size: 30px;`};
  ${media.phone`font-size: 20px;`};
`;
const StyledTitle = styled.h2`
  font-size: 80px;
  line-height: 1.1;
  margin: 0;
  ${media.desktop`font-size: 70px;`};
  ${media.tablet`font-size: 60px;`};
  ${media.phablet`font-size: 50px;`};
  ${media.phone`font-size: 40px;`};
`;
const StyledSubtitle = styled.h3`
  font-size: 54px;
  line-height: 1.15;
  max-width: 900px;
  color: ${colors.slate};
  ${media.desktop`font-size: 48px;`};
  ${media.tablet`font-size: 40px;`};
  ${media.phablet`font-size: 34px;`};
  ${media.phone`font-size: 28px;`};
`;
const StyledDescription = styled.div`
  margin-top: 25px;
  width: 50%;
  max-width: 500px;
  a {
    ${mixins.inlineLink};
  }
`;
const shine = keyframes`
  60%, 100% { transform: translateX(100%); }
`;
const StyledEmailLink = styled.a`
  ${mixins.bigButton};
  margin-top: 50px;
  display: inline-block;
  position: relative;
  overflow: hidden;
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(110deg, transparent 35%, rgba(100, 255, 218, 0.3) 50%, transparent 65%);
    transform: translateX(-100%);
    animation: ${shine} 2.8s ease-in-out infinite;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    &:before {
      animation: none;
      display: none;
    }
  }
`;
const StyledStats = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  margin-top: 35px;
  div {
    display: flex;
    flex-direction: column;
    width: auto;
  }
  strong {
    font-family: ${fonts.SFMono};
    font-size: 32px;
    font-weight: normal;
    color: ${colors.green};
    ${media.phone`font-size: 26px;`};
  }
  div > span {
    font-size: ${fontSizes.md};
    color: ${colors.lightSlate};
  }
`;
const STATS = [
  [12, '', 'merged OSS PRs'],
  [600, '+', 'GitHub stars'],
  [3600, '+', 'PyPI downloads'],
];

const Hero = ({ data }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setIsMounted(true), navDelay);
    return () => clearTimeout(timeout);
  }, []);

  const { frontmatter, html } = data[0].node;
  const zero = () => (
    <StyledPraise style={{ transitionDelay: '50ms' }}>{frontmatter.praise}</StyledPraise>
  );
  const one = () => (
    <StyledOverline style={{ transitionDelay: '100ms' }}>{frontmatter.title}</StyledOverline>
  );
  const two = () => (
    <StyledTitle style={{ transitionDelay: '200ms' }}>
      <HyperText text={`${frontmatter.name}.`} />
    </StyledTitle>
  );
  const three = () => (
    <StyledSubtitle style={{ transitionDelay: '300ms' }}>
      <WordRotate words={frontmatter.subtitles || [frontmatter.subtitle]} />
    </StyledSubtitle>
  );
  const four = () => (
    <StyledDescription
      style={{ transitionDelay: '400ms' }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
  const five = () => (
    <div style={{ transitionDelay: '500ms' }}>
      <StyledStats>
        {STATS.map(([value, suffix, label]) => (
          <div key={label}>
            <strong>
              <NumberTicker value={value} />
              {suffix}
            </strong>
            <span>{label}</span>
          </div>
        ))}
      </StyledStats>
      <StyledEmailLink href={`mailto:${email}`}>Get In Touch</StyledEmailLink>
    </div>
  );

  const items = [zero, one, two, three, four, five];

  return (
    <StyledContainer>
      <Particles />
      <TransitionGroup component={null}>
        {isMounted &&
          items.map((item, i) => (
            <CSSTransition key={i} classNames="fadeup" timeout={loaderDelay}>
              {item}
            </CSSTransition>
          ))}
      </TransitionGroup>
    </StyledContainer>
  );
};

Hero.propTypes = {
  data: PropTypes.array.isRequired,
};

export default Hero;
