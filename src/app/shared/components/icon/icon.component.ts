import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';

@Component({
  selector: 'app-icon',
  template: '',
  styleUrl: './icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'icon',
    'aria-hidden': 'true',
    '[style.--icon-url]': 'url()',
  },
})
export class Icon {
  name = input.required<string>();

  protected readonly url = computed<string>(() => `url('/assets/icons/${this.name()}.svg')`);
}
