import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'gatsby';
import PropTypes from 'prop-types';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import sr from '@utils/sr';
import { srConfig } from '@config';
import { FormattedIcon } from '@components/icons';
import { BorderBeam, tilt, trackSpotlight } from '../magiui/effects';
import styled from 'styled-components';
import { theme, mixins, media, Section, Button } from '@styles';

const { colors, fontSizes, fonts } = theme;

// --- Styled Components ---
const StyledContainer = styled(Section)`
  ${mixins.flexCenter};
  flex-direction: column;
  align-items: center; /* Center everything inside */
  padding: 80px 0;
`;

const StyledTitle = styled.h4`
  margin: 0 auto;
  font-size: ${fontSizes.h3};
  ${media.tablet`font-size: 24px;`};

  a {
    display: block;
  }
`;

const StyledArchiveLink = styled(Link)`
  ${mixins.inlineLink};
  text-align: center;
  margin: 0 auto;
  font-family: ${fonts.SFMono};
  font-size: ${fontSizes.sm};

  &:after {
    bottom: 0.1em;
  }
`;

const StyledGrid = styled.div`
  margin-top: 50px;

  .projects {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 15px;
    position: relative;

    ${media.desktop`grid-template-columns: repeat(3, 1fr);`}
    ${media.tablet`grid-template-columns: repeat(2, 1fr);`}
    ${media.phablet`grid-template-columns: repeat(1, 1fr);`}
  }
`;

const StyledProjectInner = styled.div`
  ${mixins.boxShadow};
  ${mixins.flexBetween};
  flex-direction: column;
  align-items: flex-start;
  position: relative;
  padding: 2rem 1.75rem;
  height: 100%;
  border-radius: ${theme.borderRadius};
  transition: ${theme.transition};
  background-color: ${colors.lightNavy};
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: inherit;
    background: radial-gradient(
      260px circle at var(--x, 50%) var(--y, 50%),
      rgba(100, 255, 218, 0.12),
      transparent 70%
    );
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
  }
  &:hover:before,
  &:hover > ${BorderBeam}, &:focus-within > ${BorderBeam} {
    opacity: 1;
  }
`;

const StyledProject = styled.div`
  transition: ${theme.transition};
  cursor: default;

  &:hover,
  &:focus {
    outline: 0;
    ${StyledProjectInner} {
      transform: translateY(-5px);
      ${tilt};
    }
  }
`;

const StyledProjectHeader = styled.div`
  ${mixins.flexBetween};
  margin-bottom: 30px;
`;

const StyledFolder = styled.div`
  color: ${colors.green};

  svg {
    width: 40px;
    height: 40px;
  }
`;

const StyledProjectLinks = styled.div`
  margin-right: -10px;
  color: ${colors.lightSlate};
`;

const StyledIconLink = styled.a`
  position: relative;
  top: -10px;
  padding: 10px;
  svg {
    width: 20px;
    height: 20px;
  }
`;

const StyledProjectName = styled.h5`
  margin: 0 0 10px;
  font-size: ${fontSizes.xxl};
  color: ${colors.lightestSlate};
`;

const StyledProjectDescription = styled.div`
  font-size: 17px;
  color: ${colors.lightSlate};

  a {
    ${mixins.inlineLink};
  }
`;

const StyledTechList = styled.ul`
  display: flex;
  align-items: flex-end;
  flex-grow: 1;
  flex-wrap: wrap;
  padding: 0;
  margin: 20px 0 0 0;
  list-style: none;

  li {
    font-family: ${fonts.SFMono};
    font-size: ${fontSizes.xs};
    color: ${colors.green};
    line-height: 1.75;
    margin-right: 15px;

    &:last-of-type {
      margin-right: 0;
    }
  }
`;

const StyledMoreButton = styled(Button)`
  margin: 0;
`;

const StyledButtonGroup = styled.div`
  ${mixins.flexBetween};
  gap: 15px;
  margin-top: 100px;
  justify-content: center; /* Center horizontally */
  flex-wrap: wrap;

  ${media.phablet`
    flex-direction: column;
    align-items: center;
    button {
      width: 100%;
    }
  `};
`;
// --- Component Definition ---
const Projects = ({ data }) => {
  const [limit, setLimit] = useState(3); // Show 3 projects initially
  const revealTitle = useRef(null);
  const revealArchiveLink = useRef(null);
  const revealProjects = useRef([]);

  useEffect(() => {
    sr.reveal(revealTitle.current, srConfig());
    sr.reveal(revealArchiveLink.current, srConfig());
    revealProjects.current.forEach((ref, i) => sr.reveal(ref, srConfig(i * 100)));
  }, []);

  const projects = data.filter(({ node }) => node);
  const projectsToShow = projects.slice(0, limit);

  const handleShowMoreClick = () => {
    const newLimit = Math.min(limit + 3, projects.length);
    setLimit(newLimit);
  };

  return (
    <StyledContainer>
      <StyledTitle ref={revealTitle}>Other Noteworthy and Current Projects</StyledTitle>
      <StyledArchiveLink to="/archive" ref={revealArchiveLink}>
        View Complete List of Projects/Codes
      </StyledArchiveLink>

      <StyledGrid>
        <TransitionGroup className="projects">
          {projectsToShow.map(({ node }, i) => {
            const { frontmatter, html } = node;
            const { github, external, title, tech } = frontmatter;

            return (
              <CSSTransition
                key={i}
                classNames="fadeup"
                timeout={i >= 3 ? (i - 3) * 300 : 300}
                exit={false}
              >
                <StyledProject
                  ref={el => (revealProjects.current[i] = el)}
                  tabIndex="0"
                  onMouseMove={trackSpotlight}
                  style={{
                    transitionDelay: `${i >= 3 ? (i - 3) * 100 : 0}ms`,
                  }}
                >
                  <StyledProjectInner>
                    <BorderBeam aria-hidden="true" />
                    <header>
                      <StyledProjectHeader>
                        <StyledFolder>
                          <FormattedIcon name="Folder" />
                        </StyledFolder>
                        <StyledProjectLinks>
                          {github && (
                            <StyledIconLink
                              href={github}
                              target="_blank"
                              rel="nofollow noopener noreferrer"
                              aria-label="GitHub Link"
                            >
                              <FormattedIcon name="GitHub" />
                            </StyledIconLink>
                          )}
                          {external && (
                            <StyledIconLink
                              href={external}
                              target="_blank"
                              rel="nofollow noopener noreferrer"
                              aria-label="External Link"
                            >
                              <FormattedIcon name="External" />
                            </StyledIconLink>
                          )}
                        </StyledProjectLinks>
                      </StyledProjectHeader>
                      <StyledProjectName>{title}</StyledProjectName>
                      <StyledProjectDescription dangerouslySetInnerHTML={{ __html: html }} />
                    </header>
                    <footer>
                      {tech && (
                        <StyledTechList>
                          {tech.map((techItem, idx) => (
                            <li key={idx}>{techItem}</li>
                          ))}
                        </StyledTechList>
                      )}
                    </footer>
                  </StyledProjectInner>
                </StyledProject>
              </CSSTransition>
            );
          })}
        </TransitionGroup>
      </StyledGrid>

      {/* Buttons Side by Side */}
      <StyledButtonGroup>
        {limit < projects.length && (
          <StyledMoreButton onClick={handleShowMoreClick}>Show More</StyledMoreButton>
        )}

        {limit > 3 && (
          <StyledMoreButton onClick={() => setLimit(3)}>Show Less</StyledMoreButton>
        )}
      </StyledButtonGroup>
    </StyledContainer>
  );
};

Projects.propTypes = {
  data: PropTypes.array.isRequired,
};

export default Projects;