import { Component, ChangeDetectionStrategy, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { GithubService } from '../../shared/services/github.service';
import { HttpStatus } from '../../shared/components/http-status/http-status.component';
import { Icon } from '../../shared/components/icon/icon.component';
import { SectionHeading } from '../../shared/components/section-heading/section-heading.component';
import { Spinner } from '../../shared/components/spinner/spinner.component';
import { Window } from '../../shared/components/window/window.component';
import {
  ContributionDay,
  ContributionWeek,
  MonthLabel,
  MonthTotal,
  describeContributionDay,
  mapContributionResponse
} from './github-activity.helper';
import { environment } from '../../../environments/environment';

// Tooltips on the first and last weeks are pinned to one side so they stay inside the graph.
const EDGE_WEEKS = 5;

@Component({
  selector: 'app-github-activity',
  imports: [HttpStatus, Icon, SectionHeading, Spinner, Window],
  templateUrl: './github-activity.component.html',
  styleUrl: './github-activity.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GithubActivity implements OnInit {
  private githubService = inject(GithubService);
  private destroyRef = inject(DestroyRef);

  readonly username = environment.githubUsername;
  readonly weeks = signal<ContributionWeek[]>([]);
  readonly totalContributions = signal(0);
  readonly loading = signal(true);
  readonly error = signal(false);
  readonly months = signal<MonthLabel[]>([]);
  readonly monthTotals = signal<MonthTotal[]>([]);
  readonly selectedDay = signal<ContributionDay | null>(null);
  readonly tooltip = computed(() => {
    const day = this.selectedDay();
    return day ? describeContributionDay(day) : '';
  });

  readonly dayLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];
  readonly levels = [0, 1, 2, 3, 4];

  ngOnInit() {
    this.githubService.getContributions(this.username)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          const graph = mapContributionResponse(data);
          this.weeks.set(graph.weeks);
          this.months.set(graph.months);
          this.monthTotals.set(graph.monthTotals);
          this.totalContributions.set(graph.totalContributions);
          this.loading.set(false);
        },
        error: () => {
          this.error.set(true);
          this.loading.set(false);
        }
      });
  }

  selectDay(day: ContributionDay | null) {
    if (day) this.selectedDay.set(day);
  }

  isStart(week: number): boolean {
    return week < EDGE_WEEKS;
  }

  isEnd(week: number): boolean {
    return week >= this.weeks().length - EDGE_WEEKS;
  }
}
