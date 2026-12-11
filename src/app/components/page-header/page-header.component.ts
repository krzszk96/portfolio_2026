import { Component, ChangeDetectionStrategy, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { GlowField } from '../../shared/components/glow-field/glow-field.component';
import { Prompt } from '../../shared/components/prompt/prompt.component';
import { PortfolioService } from '../../shared/services/portfolio.service';

export type HeaderPage = 'experience' | 'projects';

@Component({
  selector: 'app-page-header',
  imports: [GlowField, Prompt],
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHeader {
  page = input.required<HeaderPage>();

  private data = toSignal(inject(PortfolioService).load());

  readonly header = computed(() => this.data()?.pages[this.page()]);
}
