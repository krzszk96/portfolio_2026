import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { BrowserWindow } from '../../shared/components/browser-window/browser-window.component';
import { Dependencies } from '../../shared/components/dependencies/dependencies.component';
import { Icon } from '../../shared/components/icon/icon.component';
import { ProjectCover } from '../../shared/components/project-cover/project-cover.component';
import { Window } from '../../shared/components/window/window.component';
import { Project } from '../../shared/data/portfolio.model';

@Component({
  selector: 'app-project-case',
  imports: [BrowserWindow, Dependencies, Icon, ProjectCover, Window],
  templateUrl: './project-case.component.html',
  styleUrl: './project-case.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCase {
  project = input.required<Project>();

  readonly url = computed<string>(() => this.project().webLink.replace(/\/$/, ''));
  readonly href = computed<string>(() => this.project().sourceLink ?? this.project().webLink);
}
