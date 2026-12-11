import { Component, ChangeDetectionStrategy, input } from '@angular/core';

export type WindowVariant = 'terminal' | 'panel';

@Component({
  selector: 'app-window',
  templateUrl: './window.component.html',
  styleUrl: './window.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.window--panel]': "variant() === 'panel'",
  },
})
export class Window {
  label = input('');
  dots = input(true);
  variant = input<WindowVariant>('terminal');
}
