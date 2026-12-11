export type SectionId =
  | 'programming-languages'
  | 'core-subjects'
  | 'dsa'
  | 'aiml-data-science'
  | 'aptitude'
  | 'projects'
  | 'web-development'
  | 'group-discussion'
  | 'hr-round';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type ContentBlock =
  | {
      type: 'heading';
      text: string;
    }
  | {
      type: 'paragraph';
      text: string;
    }
  | {
      type: 'list';
      ordered?: boolean;
      title?: string;
      items: string[];
    }
  | {
      type: 'callout';
      variant: 'note' | 'tip' | 'important' | 'warning';
      title?: string;
      text: string;
    }
  | {
      type: 'code';
      language: string;
      filename?: string;
      code: string;
      caption?: string;
    }
  | {
      type: 'table';
      title?: string;
      headers: string[];
      rows: string[][];
    }
  | {
      type: 'formula';
      label: string;
      expression: string;
      explanation?: string;
    }
  | {
      type: 'complexity';
      timeBest?: string;
      timeAvg?: string;
      timeWorst: string;
      space: string;
      note?: string;
    }
  | {
      type: 'flashcard';
      question: string;
      answer: string;
    }
  | {
      type: 'problem';
      number: string;
      question: string;
      steps: string[];
      answer: string;
    }
  | {
      type: 'keyTakeaways';
      title?: string;
      points: string[];
    }
  | {
      type: 'projectMeta';
      stack: string[];
      role?: string;
      status?: string;
      repoUrl?: string;
      liveUrl?: string;
      highlights?: string[];
    }
  | {
      type: 'image';
      src: string;
      alt: string;
      title?: string;
      caption?: string;
    };

export interface Concept {
  id: string;
  title: string;
  summary: string;
  difficulty?: Difficulty;
  estimatedMinutes?: number;
  tags?: string[];
  blocks: ContentBlock[];
  subConcepts?: Concept[];
}

export interface SubTopic {
  id: string;
  title: string;
  description: string;
  tags?: string[];
  concepts: Concept[];
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  icon?: string;
  tags?: string[];
  concepts: Concept[];
  subTopics?: SubTopic[];
}

export interface Section {
  id: SectionId;
  order: number;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  accentColor: string;
  accentSoft: string;
  iconName:
    | 'Code2'
    | 'Cpu'
    | 'GitBranch'
    | 'BrainCircuit'
    | 'Calculator'
    | 'FolderGit2'
    | 'Globe'
    | 'Users'
    | 'Briefcase';
  suggestedTopics: string[];
  topics: Topic[];
}

export type ActiveRoute =
  | { view: 'dashboard' }
  | { view: 'section'; sectionId: SectionId }
  | {
      view: 'topic';
      sectionId: SectionId;
      topicId: string;
      subTopicId?: string;
      conceptId?: string;
    };
