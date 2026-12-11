import { Component, ChangeDetectionStrategy } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header.component';
import { ProjectList } from '../../components/project-list/project-list.component';
import { Contact } from '../../components/contact/contact.component';

@Component({
  selector: 'app-projects-page',
  imports: [PageHeader, ProjectList, Contact],
  templateUrl: './projects-page.component.html',
  styleUrl: './projects-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsPage {}
