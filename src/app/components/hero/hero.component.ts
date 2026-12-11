import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { GlowField } from '../../shared/components/glow-field/glow-field.component';
import { Icon } from '../../shared/components/icon/icon.component';
import { PortfolioService } from '../../shared/services/portfolio.service';

@Component({
  selector: 'app-hero',
  imports: [GlowField, Icon],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  private data = toSignal(inject(PortfolioService).load());

  readonly hero = computed(() => this.data()?.hero);
  readonly contact = computed(() => this.data()?.contact);
  readonly socials = computed(() => [...(this.contact()?.socials ?? [])].reverse());
}
