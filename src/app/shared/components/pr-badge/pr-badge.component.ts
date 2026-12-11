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
    '[class.pr-badge--round]': '!label()',
  },
})
export class PrBadge {
  // Without a label the badge is a round icon.
  label = input<string>('');
  state = input<PullRequestState>('merged');
}
