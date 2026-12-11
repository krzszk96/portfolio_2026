import { SkillCategory } from '../../shared/data/portfolio.model';

export interface PackageTree {
  name: string;
  version: string;
  packages: { name: string; label: string; dot: string }[];
}

export function toPackageName(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function toPackageTree(category: SkillCategory): PackageTree {
  return {
    name: category.pkg,
    version: `${category.skills.length}.0.0`,
    packages: category.skills.map((skill) => ({
      name: skill.pkg ?? toPackageName(skill.label),
      label: skill.label,
      dot: skill.dot,
    })),
  };
}
