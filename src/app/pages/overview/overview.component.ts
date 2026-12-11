import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Hero } from '../../components/hero/hero.component';
import { About } from '../../components/about/about.component';
import { Experience } from '../../components/experience/experience.component';
import { Projects } from '../../components/projects/projects.component';
import { Skills } from '../../components/skills/skills.component';
import { GithubActivity } from '../../components/github-activity/github-activity.component';
import { Qualifications } from '../../components/qualifications/qualifications.component';
import { Contact } from '../../components/contact/contact.component';

@Component({
  selector: 'app-overview',
  imports: [Hero, About, Experience, Projects, Skills, GithubActivity, Qualifications, Contact],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Overview {}
