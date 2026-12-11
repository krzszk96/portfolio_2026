import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BranchPill } from '../../shared/components/branch-pill/branch-pill.component';
import { PrBadge } from '../../shared/components/pr-badge/pr-badge.component';
import { SectionHeading } from '../../shared/components/section-heading/section-heading.component';
import { Spinner } from '../../shared/components/spinner/spinner.component';
import { Window } from '../../shared/components/window/window.component';
import { ExperienceItem } from '../../shared/data/portfolio.model';
import { PortfolioService } from '../../shared/services/portfolio.service';

@Component({
  selector: 'app-experience',
  imports: [BranchPill, PrBadge, SectionHeading, Spinner, Window],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  private data = toSignal(inject(PortfolioService).load());

  readonly loading = computed<boolean>(() => this.data() === undefined);
  readonly experience = computed<ExperienceItem[]>(() => this.data()?.experience ?? []);
}
