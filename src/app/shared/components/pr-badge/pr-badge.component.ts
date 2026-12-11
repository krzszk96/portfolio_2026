import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { Icon } from '../icon/icon.component';
import { PullRequestState } from '../../data/portfolio.model';

@Component({
  selector: 'app-pr-badge',
  imports: [Icon],
  templateUrl: './pr-badge.component.html',
  styleUrl: './pr-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.pr-badge--open]': "state() === 'open'",
  },
})
export class PrBadge {
  label = input.required<string>();
  state = input<PullRequestState>('merged');
}
