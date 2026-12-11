import { PortfolioProjects, Project } from './portfolio.model';

export type ProjectGroupKey = keyof PortfolioProjects;

export interface ProjectGroup {
  key: ProjectGroupKey;
  label: string;
  projects: Project[];
}

export function projectGroups(projects: PortfolioProjects): ProjectGroup[] {
  return [
    { key: 'work', label: 'work/', projects: projects.work },
    { key: 'personal', label: 'personal/', projects: projects.personal },
  ];
}

export function projectHref(project: Project): string {
  return project.sourceLink ?? project.webLink;
}
