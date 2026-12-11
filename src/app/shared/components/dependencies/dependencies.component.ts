import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { Icon } from '../icon/icon.component';

@Component({
  selector: 'app-dependencies',
  imports: [Icon],
  templateUrl: './dependencies.component.html',
  styleUrl: './dependencies.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dependencies {
  items = input.required<string[]>();
}
