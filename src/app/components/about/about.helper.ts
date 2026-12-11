import { AboutProfile } from '../../shared/data/portfolio.model';

export type CodeTokenKind = 'keyword' | 'string' | 'property' | 'function' | 'comment' | 'plain';

export interface CodeToken {
  kind: CodeTokenKind;
  text: string;
}

export interface CodeLine {
  tokens: CodeToken[];
  highlight: boolean;
}

const t = (kind: CodeTokenKind, text: string): CodeToken => ({ kind, text });
const indent = (level: number) => t('plain', '  '.repeat(level));
const str = (value: string) => t('string', `'${value.replace(/[\\']/g, '\\$&')}'`);

function property(level: number, key: string, value: CodeToken[]): CodeToken[] {
  return [indent(level), t('property', key), t('plain', ': '), ...value];
}

function list(values: string[]): CodeToken[] {
  const items = values.flatMap((v, i) => (i === 0 ? [str(v)] : [t('plain', ', '), str(v)]));
  return [t('plain', '['), ...items, t('plain', ']')];
}

const line = (tokens: CodeToken[], highlight = false): CodeLine => ({ tokens, highlight });

export function buildProfileCode(profile: AboutProfile, name = 'krzysztof'): CodeLine[] {
  const focus = Object.entries(profile.focus).map(([key, values]) =>
    line([...property(2, key, list(values)), t('plain', ',')]),
  );

  return [
    line([t('keyword', 'export const'), t('plain', ' '), t('function', name), t('plain', ' = {')]),
    line([...property(1, 'role', [str(profile.role)]), t('plain', ',')]),
    line([...property(1, 'based', [str(profile.based)]), t('plain', ',')]),
    line([...property(1, 'experience', [str(profile.experience)]), t('plain', ',')]),
    line([...property(1, 'focus', [t('plain', '{')])]),
    ...focus,
    line([indent(1), t('plain', '},')]),
    line(
      [
        ...property(1, 'accessibility', [str(profile.accessibility)]),
        t('plain', ', '),
        t('comment', '// by default'),
      ],
      true,
    ),
    line([
      t('plain', '} '),
      t('keyword', 'satisfies'),
      t('plain', ' '),
      t('function', 'Developer'),
      t('plain', ';'),
    ]),
  ];
}

export function lineText(line: CodeLine): string {
  return line.tokens.map((token) => token.text).join('');
}
