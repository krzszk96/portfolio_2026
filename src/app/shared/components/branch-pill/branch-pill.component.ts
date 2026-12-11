import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { Icon } from '../icon/icon.component';
import { BranchVariant } from '../../data/portfolio.model';

@Component({
  selector: 'app-branch-pill',
  imports: [Icon],
  template: '<app-icon name="git-branch" />{{ label() }}',
  styleUrl: './branch-pill.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.branch-pill--amber]': "variant() === 'amber'",
  },
})
export class BranchPill {
  label = input.required<string>();
  variant = input<BranchVariant>('blue');
}
