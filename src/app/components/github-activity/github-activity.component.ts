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
import { ContributionDay, GithubService } from '../../shared/services/github.service';
import { HttpStatus } from '../../shared/components/http-status/http-status.component';
import { Icon } from '../../shared/components/icon/icon.component';
import { SectionHeading } from '../../shared/components/section-heading/section-heading.component';
import { Spinner } from '../../shared/components/spinner/spinner.component';
import { Window } from '../../shared/components/window/window.component';
import {
  ContributionGraph,
  describeContributionDay,
  mapContributionResponse,
} from './github-activity.helper';
import { environment } from '../../../environments/environment';

// Tooltips on the first and last weeks are pinned to one side so they stay inside the graph.
const EDGE_WEEKS = 5;

@Component({
  selector: 'app-github-activity',
  imports: [HttpStatus, Icon, SectionHeading, Spinner, Window],
  templateUrl: './github-activity.component.html',
  styleUrl: './github-activity.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GithubActivity {
  readonly username = environment.githubUsername;

  // undefined while loading, null when the request failed. Prerendering never resolves, so the
  // build keeps the spinner instead of baking in stale contributions.
  readonly graph = toSignal<ContributionGraph | null>(
    isPlatformBrowser(inject(PLATFORM_ID))
      ? inject(GithubService)
          .getContributions(this.username)
          .pipe(
            map(mapContributionResponse),
            catchError((error) => {
              console.error('[GithubActivity]', error);
              return of(null);
            }),
          )
      : NEVER,
  );
  readonly selectedDay = signal<ContributionDay | null>(null);
  readonly tooltip = computed<string>(() => {
    const day = this.selectedDay();
    return day ? describeContributionDay(day) : '';
  });

  readonly dayLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];
  readonly levels = [0, 1, 2, 3, 4];

  isStart(week: number): boolean {
    return week < EDGE_WEEKS;
  }

  isEnd(week: number, weekCount: number): boolean {
    return week >= weekCount - EDGE_WEEKS;
  }
}
