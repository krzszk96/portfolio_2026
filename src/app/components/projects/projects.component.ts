import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BrowserWindow } from '../../shared/components/browser-window/browser-window.component';
import { ProjectCover } from '../../shared/components/project-cover/project-cover.component';
import { SectionHeading } from '../../shared/components/section-heading/section-heading.component';
import { Spinner } from '../../shared/components/spinner/spinner.component';
import { Project } from '../../shared/data/portfolio.model';
import { PortfolioService } from '../../shared/services/portfolio.service';

interface ProjectGroup {
  label: string;
  projects: Project[];
}

@Component({
  selector: 'app-projects',
  imports: [BrowserWindow, ProjectCover, SectionHeading, Spinner],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  private data = toSignal(inject(PortfolioService).load());

  readonly loading = computed<boolean>(() => this.data() === undefined);
  readonly groups = computed<ProjectGroup[]>(() => {
    const projects = this.data()?.projects;
    if (!projects) return [];
    return [
      { label: 'work/', projects: projects.work },
      { label: 'personal/', projects: projects.personal },
    ];
  });
}
