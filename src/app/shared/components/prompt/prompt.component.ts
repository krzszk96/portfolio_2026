import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-prompt',
  templateUrl: './prompt.component.html',
  styleUrl: './prompt.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Prompt {
  path = input('~/krzszk96');
  command = input.required<string>();
}
