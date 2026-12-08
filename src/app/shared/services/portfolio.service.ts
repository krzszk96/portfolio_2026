import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Portfolio } from '../data/portfolio.model';
import { PORTFOLIO_DATA } from '../data/portfolio.data';

/**
 * Serves portfolio content as an Observable so components don't depend on where it comes from.
 * Swap to `HttpClient.get<Portfolio>(...)` for a live backend.
 *
 * TODO: when swapped for a real endpoint, add error handling — consumers treat
 * `undefined` as "loading", so a failed request would leave the spinner hanging.
 */
@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly portfolio$: Observable<Portfolio> = of(PORTFOLIO_DATA);

  load(): Observable<Portfolio> {
    return this.portfolio$;
  }
}
