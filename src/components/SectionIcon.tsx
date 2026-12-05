import React from 'react';
import {
  BrainCircuit,
  Briefcase,
  Calculator,
  Code2,
  Cpu,
  FolderGit2,
  GitBranch,
  Globe,
  Users,
} from 'lucide-react';
import { Section } from '../types/study';

interface SectionIconProps {
  name: Section['iconName'];
  size?: number;
  className?: string;
}

export const SectionIcon: React.FC<SectionIconProps> = ({
  name,
  size = 20,
  className,
}) => {
  switch (name) {
    case 'Code2':
      return <Code2 size={size} className={className} />;
    case 'Cpu':
      return <Cpu size={size} className={className} />;
    case 'GitBranch':
      return <GitBranch size={size} className={className} />;
    case 'BrainCircuit':
      return <BrainCircuit size={size} className={className} />;
    case 'Calculator':
      return <Calculator size={size} className={className} />;
    case 'FolderGit2':
      return <FolderGit2 size={size} className={className} />;
    case 'Globe':
      return <Globe size={size} className={className} />;
    case 'Users':
      return <Users size={size} className={className} />;
    case 'Briefcase':
      return <Briefcase size={size} className={className} />;
  }
};
