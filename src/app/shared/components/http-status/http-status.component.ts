import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { ProjectState } from '../../data/portfolio.model';

@Component({
  selector: 'app-http-status',
  template: '{{ label() }}',
  styleUrl: './http-status.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.http-status--building]': "state() === 'building'",
  },
})
export class HttpStatus {
  state = input<ProjectState>('live');
  long = input(false);

  protected readonly label = computed<string>(() => {
    if (this.state() === 'building') return 'building';
    return this.long() ? '200 OK' : '200';
  });
}
