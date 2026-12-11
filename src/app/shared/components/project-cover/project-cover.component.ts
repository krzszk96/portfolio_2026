import { Component, ChangeDetectionStrategy, input } from '@angular/core';

export type ProjectCoverVariant = 'card' | 'case';

@Component({
  selector: 'app-project-cover',
  templateUrl: './project-cover.component.html',
  styleUrl: './project-cover.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.project-cover--case]': "variant() === 'case'",
    '[style.--accent]': 'accent()',
  },
})
export class ProjectCover {
  image = input.required<string>();
  accent = input.required<string>();
  variant = input<ProjectCoverVariant>('card');
}
