import { describe, it, expect } from 'vitest';
import { buildProfileCode, lineText } from './about.helper';
import { AboutProfile } from '../../shared/data/portfolio.model';

const profile: AboutProfile = {
  role: 'Front-end developer',
  based: 'Warsaw, Poland',
  experience: '4+ years',
  focus: { frontend: ['Angular', 'NgRx'], ai: ['Claude Code'] },
  accessibility: 'WCAG 2.1 AA'
};

describe('about.helper', () => {
  it('should render the profile as a TypeScript object literal', () => {
    const lines = buildProfileCode(profile).map(lineText);

    expect(lines).toEqual([
      'export const krzysztof = {',
      "  role: 'Front-end developer',",
      "  based: 'Warsaw, Poland',",
      "  experience: '4+ years',",
      '  focus: {',
      "    frontend: ['Angular', 'NgRx'],",
      "    ai: ['Claude Code'],",
      '  },',
      "  accessibility: 'WCAG 2.1 AA', // by default",
      '} satisfies Developer;'
    ]);
  });

  it('should highlight only the accessibility line', () => {
    const lines = buildProfileCode(profile);
    const highlighted = lines.filter(l => l.highlight).map(lineText);

    expect(highlighted).toEqual(["  accessibility: 'WCAG 2.1 AA', // by default"]);
  });

  it('should tag strings and keys for syntax colours', () => {
    const role = buildProfileCode(profile)[1].tokens;

    expect(role.find(token => token.kind === 'property')?.text).toBe('role');
    expect(role.find(token => token.kind === 'string')?.text).toBe("'Front-end developer'");
  });
});
