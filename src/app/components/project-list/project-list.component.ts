import { Component, ChangeDetectionStrategy, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Spinner } from '../../shared/components/spinner/spinner.component';
import { Project } from '../../shared/data/portfolio.model';
import { PortfolioService } from '../../shared/services/portfolio.service';
import { ProjectCase } from '../project-case/project-case.component';

export type ProjectFilter = 'all' | 'work' | 'personal';

interface ProjectGroup {
  key: Exclude<ProjectFilter, 'all'>;
  label: string;
  projects: Project[];
}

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
    if (!projects) return [];
    return [
      { key: 'work', label: 'work/', projects: projects.work },
      { key: 'personal', label: 'personal/', projects: projects.personal },
    ];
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
