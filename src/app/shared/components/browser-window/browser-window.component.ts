import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { Window } from '../window/window.component';
import { Icon } from '../icon/icon.component';
import { HttpStatus } from '../http-status/http-status.component';
import { ProjectState } from '../../data/portfolio.model';

@Component({
  selector: 'app-browser-window',
  imports: [Window, Icon, HttpStatus],
  templateUrl: './browser-window.component.html',
  styleUrl: './browser-window.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrowserWindow {
  url = input.required<string>();
  state = input<ProjectState>('live');
  longStatus = input(false);
}
