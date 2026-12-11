import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Icon } from '../../shared/components/icon/icon.component';
import { Portfolio } from '../../shared/data/portfolio.model';
import { PortfolioService } from '../../shared/services/portfolio.service';

@Component({
  selector: 'app-status-bar',
  imports: [Icon],
  templateUrl: './status-bar.component.html',
  styleUrl: './status-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatusBar {
  private data = toSignal(inject(PortfolioService).load());

  readonly bar = computed<Portfolio['statusBar'] | undefined>(() => this.data()?.statusBar);
}
