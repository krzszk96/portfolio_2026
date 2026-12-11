import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { retry } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

export interface GitHubContributionResponse {
  total: Record<string, number>;
  contributions: ContributionDay[];
}

@Injectable({ providedIn: 'root' })
export class GithubService {
  private http = inject(HttpClient);

  getContributions(username: string): Observable<GitHubContributionResponse> {
    return this.http
      .get<GitHubContributionResponse>(`${environment.githubApiUrl}/${username}?y=last`)
      .pipe(retry({ count: 2, delay: 1000 }));
  }
}
