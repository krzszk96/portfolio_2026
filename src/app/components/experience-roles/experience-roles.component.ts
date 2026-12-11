import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BranchPill } from '../../shared/components/branch-pill/branch-pill.component';
import { Dependencies } from '../../shared/components/dependencies/dependencies.component';
import { Icon } from '../../shared/components/icon/icon.component';
import { PrBadge } from '../../shared/components/pr-badge/pr-badge.component';
import { Spinner } from '../../shared/components/spinner/spinner.component';
import { Window } from '../../shared/components/window/window.component';
import { ExperienceItem } from '../../shared/data/portfolio.model';
import { PortfolioService } from '../../shared/services/portfolio.service';

@Component({
  selector: 'app-experience-roles',
  imports: [BranchPill, Dependencies, Icon, PrBadge, Spinner, Window],
  templateUrl: './experience-roles.component.html',
  styleUrl: './experience-roles.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceRoles {
  private data = toSignal(inject(PortfolioService).load());

  readonly loading = computed<boolean>(() => this.data() === undefined);
  readonly experience = computed<ExperienceItem[]>(() => this.data()?.experience ?? []);
}
