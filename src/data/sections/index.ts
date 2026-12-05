import { Section, SectionId } from '../../types/study';
import { programmingLanguagesSection } from './programmingLanguages';
import { coreSubjectsSection } from './coreSubjects';
import { dsaSection } from './dsa';
import { aimlDataScienceSection } from './aimlDataScience';
import { aptitudeSection } from './aptitude';
import { projectsSection } from './projects';
import { webDevelopmentSection } from './webDevelopment';
import { groupDiscussionSection } from './groupDiscussion';
import { hrRoundSection } from './hrRound';

export const SECTIONS: Section[] = [
  programmingLanguagesSection,
  coreSubjectsSection,
  dsaSection,
  aimlDataScienceSection,
  aptitudeSection,
  projectsSection,
  webDevelopmentSection,
  groupDiscussionSection,
  hrRoundSection,
];

export const SECTION_MAP: Record<SectionId, Section> = SECTIONS.reduce(
  (acc, section) => {
    acc[section.id] = section;
    return acc;
  },
  {} as Record<SectionId, Section>
);
