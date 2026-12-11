import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Portfolio } from '../data/portfolio.model';
import { PORTFOLIO_DATA } from '../data/portfolio.data';

// Swap `of(...)` for HttpClient with a backend, and add error handling: consumers read undefined as loading.
@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly portfolio$: Observable<Portfolio> = of(PORTFOLIO_DATA);

  load(): Observable<Portfolio> {
    return this.portfolio$;
  }
}
