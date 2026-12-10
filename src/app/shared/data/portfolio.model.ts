export type LangDot = 'angular' | 'typescript' | 'aws' | 'stripe';

export interface ProjectLang {
  label: string;
  dot: LangDot;
}

export type ProjectState = 'live' | 'building';

export type TerminalLineKind = 'command' | 'output' | 'success';

export interface TerminalLine {
  kind: TerminalLineKind;
  text: string;
}

export interface Terminal {
  title: string;
  lines: TerminalLine[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  state: ProjectState;
  description: string;
  cardDescription: string;
  features: string[];
  webLink: string;
  linkLabel: string;
  sourceLink?: string;
  shortUrl: string;
  cover: string;
  accentColor: string;
  role: string;
  stack: string;
  tech: string[];
  langs: ProjectLang[];
  terminal?: Terminal;
}

export type BranchVariant = 'blue' | 'amber';

export type PullRequestState = 'merged' | 'open';

export interface PullRequestBadge {
  label: string;
  state: PullRequestState;
}

export interface PullRequest {
  title: string;
  text: string;
  state: PullRequestState;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyShort: string;
  logo: string;
  branch: string;
  branchVariant: BranchVariant;
  repo: string;
  startDate: string;
  dateRange: string;
  employmentType: string;
  commitment: string;
  location: string;
  accentColor: string;
  project: string;
  summary: string;
  badges: PullRequestBadge[];
  highlights: PullRequest[];
  commits: string[];
  tech: string[];
}

export interface CommitCard {
  branch: string;
  repo: string;
  message: string;
  tags: string[];
}

export interface DownloadLink {
  href: string;
  label: string;
  ariaLabel: string;
}

export interface Hero {
  name: string;
  tagline: string;
  availability: string;
  avatar: string;
  headline: string;
  headlineDim: string;
  intro: string;
  commitCard: CommitCard;
}

export interface AboutHighlight {
  title: string;
  detail: string;
}

export interface AboutProfile {
  role: string;
  based: string;
  experience: string;
  focus: Record<string, string[]>;
  accessibility: string;
}

export interface About {
  statement: string;
  statementDim: string;
  highlights: AboutHighlight[];
  profile: AboutProfile;
}

export type SocialPlatform = 'github' | 'linkedin';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  handle: string;
  href: string;
  ariaLabel: string;
}

export interface Contact {
  name: string;
  role: string;
  email: string;
  heading: string;
  headingDim: string;
  note: string;
  socials: SocialLink[];
  cv: DownloadLink;
}

export interface SkillTag {
  label: string;
  dot: string;
  pkg?: string;
}

export interface SkillCategory {
  title: string;
  pkg: string;
  skills: SkillTag[];
}


export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  image?: string;
}

export type EducationIcon = 'degree' | 'language';

export interface EducationItem {
  heading: string;
  icon: EducationIcon;
  title: string;
  subtitle: string;
  detail?: string;
}

export interface PageStat {
  value: string;
  label: string;
}

export interface PageHeader {
  command: string;
  title: string;
  intro: string;
  stats: PageStat[];
}

export interface StatusBar {
  branch: string;
  status: string;
  items: string[];
  region: string;
  copyright: string;
}

export interface PortfolioProjects {
  work: Project[];
  personal: Project[];
}

export interface Portfolio {
  hero: Hero;
  about: About;
  contact: Contact;
  skills: SkillCategory[];
  certificates: Certificate[];
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: PortfolioProjects;
  pages: {
    experience: PageHeader;
    projects: PageHeader;
  };
  statusBar: StatusBar;
}
