import {
  Component,
  ChangeDetectionStrategy,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { NEVER, catchError, map, of } from 'rxjs';
import { GithubService } from '../../shared/services/github.service';
import { HttpStatus } from '../../shared/components/http-status/http-status.component';
import { Icon } from '../../shared/components/icon/icon.component';
import { SectionHeading } from '../../shared/components/section-heading/section-heading.component';
import { Spinner } from '../../shared/components/spinner/spinner.component';
import { Window } from '../../shared/components/window/window.component';
import {
  ContributionDay,
  ContributionGraph,
  ContributionWeek,
  MonthLabel,
  MonthTotal,
  describeContributionDay,
  mapContributionResponse,
} from './github-activity.helper';
import { environment } from '../../../environments/environment';

// Tooltips on the first and last weeks are pinned to one side so they stay inside the graph.
const EDGE_WEEKS = 5;

interface GraphState {
  graph: ContributionGraph | null;
}

@Component({
  selector: 'app-github-activity',
  imports: [HttpStatus, Icon, SectionHeading, Spinner, Window],
  templateUrl: './github-activity.component.html',
  styleUrl: './github-activity.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GithubActivity {
  readonly username = environment.githubUsername;

  // Prerendering leaves the spinner in place, so the build never bakes in stale contributions.
  private state = toSignal<GraphState>(
    isPlatformBrowser(inject(PLATFORM_ID))
      ? inject(GithubService)
          .getContributions(this.username)
          .pipe(
            map((data) => ({ graph: mapContributionResponse(data) })),
            catchError(() => of({ graph: null })),
          )
      : NEVER,
  );
  private graph = computed<ContributionGraph | null>(() => this.state()?.graph ?? null);

  readonly loading = computed<boolean>(() => this.state() === undefined);
  readonly error = computed<boolean>(() => this.state() !== undefined && this.graph() === null);
  readonly weeks = computed<ContributionWeek[]>(() => this.graph()?.weeks ?? []);
  readonly months = computed<MonthLabel[]>(() => this.graph()?.months ?? []);
  readonly monthTotals = computed<MonthTotal[]>(() => this.graph()?.monthTotals ?? []);
  readonly totalContributions = computed<number>(() => this.graph()?.totalContributions ?? 0);
  readonly selectedDay = signal<ContributionDay | null>(null);
  readonly tooltip = computed<string>(() => {
    const day = this.selectedDay();
    return day ? describeContributionDay(day) : '';
  });

  readonly dayLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];
  readonly levels = [0, 1, 2, 3, 4];

  selectDay(day: ContributionDay | null) {
    this.selectedDay.set(day);
  }

  isStart(week: number): boolean {
    return week < EDGE_WEEKS;
  }

  isEnd(week: number): boolean {
    return week >= this.weeks().length - EDGE_WEEKS;
  }
}
