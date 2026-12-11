import { describe, it, expect } from 'vitest';
import { toPackageName, toPackageTree } from './skills.helper';

describe('skills.helper', () => {
  it('should turn labels into npm-style package names', () => {
    expect(toPackageName('Angular Material')).toBe('angular-material');
    expect(toPackageName('AWS Lambda')).toBe('aws-lambda');
    expect(toPackageName('Node.js (Express)')).toBe('node-js-express');
    expect(toPackageName('  S3 ')).toBe('s3');
  });

  it('should prefer an explicit package name and version the tree by its size', () => {
    const tree = toPackageTree({
      title: 'Backend & APIs',
      pkg: 'backend-apis',
      skills: [
        { label: 'Python', dot: 'python' },
        { label: 'Node.js (Express)', dot: 'node', pkg: 'node-express' },
      ],
    });

    expect(tree.name).toBe('backend-apis');
    expect(tree.version).toBe('2.0.0');
    expect(tree.packages.map((p) => p.name)).toEqual(['python', 'node-express']);
  });
});
