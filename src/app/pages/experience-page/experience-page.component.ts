import { Component, ChangeDetectionStrategy } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header.component';
import { ExperienceRoles } from '../../components/experience-roles/experience-roles.component';
import { Contact } from '../../components/contact/contact.component';

@Component({
  selector: 'app-experience-page',
  imports: [PageHeader, ExperienceRoles, Contact],
  templateUrl: './experience-page.component.html',
  styleUrl: './experience-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperiencePage {}
