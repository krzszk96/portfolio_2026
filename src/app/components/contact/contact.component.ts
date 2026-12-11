import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ContactActions } from '../../shared/components/contact-actions/contact-actions.component';
import { Prompt } from '../../shared/components/prompt/prompt.component';
import { Window } from '../../shared/components/window/window.component';
import { Portfolio } from '../../shared/data/portfolio.model';
import { PortfolioService } from '../../shared/services/portfolio.service';

@Component({
  selector: 'app-contact',
  imports: [ContactActions, Prompt, Window],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private data = toSignal(inject(PortfolioService).load());

  readonly contact = computed<Portfolio['contact'] | undefined>(() => this.data()?.contact);
}
