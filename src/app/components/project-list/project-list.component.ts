import { Component, ChangeDetectionStrategy, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Spinner } from '../../shared/components/spinner/spinner.component';
import {
  ProjectGroup,
  ProjectGroupKey,
  projectGroups,
} from '../../shared/data/project-groups.helper';
import { PortfolioService } from '../../shared/services/portfolio.service';
import { ProjectCase } from '../project-case/project-case.component';

export type ProjectFilter = 'all' | ProjectGroupKey;

interface FilterOption {
  key: ProjectFilter;
  label: string;
  count: number;
}

@Component({
  selector: 'app-project-list',
  imports: [ProjectCase, Spinner],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectList {
  private data = toSignal(inject(PortfolioService).load());

  readonly filter = signal<ProjectFilter>('all');
  readonly loading = computed<boolean>(() => this.data() === undefined);

  private readonly allGroups = computed<ProjectGroup[]>(() => {
    const projects = this.data()?.projects;
    return projects ? projectGroups(projects) : [];
  });

  readonly filters = computed<FilterOption[]>(() => {
    const groups = this.allGroups();
    const count = (key: ProjectFilter) =>
      groups
        .filter((g) => key === 'all' || g.key === key)
        .reduce((sum, g) => sum + g.projects.length, 0);
    return [
      { key: 'all', label: 'All', count: count('all') },
      { key: 'work', label: 'Work', count: count('work') },
      { key: 'personal', label: 'Personal', count: count('personal') },
    ];
  });

  readonly groups = computed<ProjectGroup[]>(() => {
    const filter = this.filter();
    return this.allGroups().filter((g) => filter === 'all' || g.key === filter);
  });
}
