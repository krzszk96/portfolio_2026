import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, take } from 'rxjs';
import { Navbar } from './components/navbar/navbar.component';
import { StatusBar } from './components/status-bar/status-bar.component';
import { ScrollService } from './shared/services/scroll.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, StatusBar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  // The footer waits for the first page, so the lazy route doesn't push it down after paint (CLS).
  readonly routeReady = toSignal(
    inject(Router).events.pipe(
      filter(e => e instanceof NavigationEnd),
      take(1),
      map(() => true)
    ),
    { initialValue: false }
  );

  constructor() {
    inject(ScrollService).init();
  }
}
