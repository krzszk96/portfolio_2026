import { describe, it, expect } from 'vitest';
import { Project } from './portfolio.model';
import { projectGroups, projectHref } from './project-groups.helper';

const project = (id: string, extra: Partial<Project> = {}) =>
  ({ id, webLink: `https://${id}.example`, ...extra }) as Project;

describe('projectGroups', () => {
  it('should list work before personal, with folder-style labels', () => {
    const groups = projectGroups({ work: [project('a')], personal: [project('b'), project('c')] });

    expect(groups.map((g) => [g.key, g.label, g.projects.length])).toEqual([
      ['work', 'work/', 1],
      ['personal', 'personal/', 2],
    ]);
  });
});

describe('projectHref', () => {
  it('should prefer the source link over the live site', () => {
    expect(projectHref(project('a', { sourceLink: 'https://github.com/a' }))).toBe(
      'https://github.com/a',
    );
    expect(projectHref(project('b'))).toBe('https://b.example');
  });
});
