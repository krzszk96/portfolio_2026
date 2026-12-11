import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Icon } from '../../shared/components/icon/icon.component';
import { Prompt } from '../../shared/components/prompt/prompt.component';
import { Window } from '../../shared/components/window/window.component';
import { Portfolio } from '../../shared/data/portfolio.model';
import { PortfolioService } from '../../shared/services/portfolio.service';
import { CodeLine, buildProfileCode } from './about.helper';

@Component({
  selector: 'app-about',
  imports: [Icon, Prompt, Window],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  private data = toSignal(inject(PortfolioService).load());

  readonly about = computed<Portfolio['about'] | undefined>(() => this.data()?.about);
  readonly code = computed<CodeLine[]>(() => {
    const about = this.about();
    return about ? buildProfileCode(about.profile) : [];
  });
}
