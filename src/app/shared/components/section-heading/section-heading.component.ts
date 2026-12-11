import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Prompt } from '../prompt/prompt.component';

@Component({
  selector: 'app-section-heading',
  imports: [RouterLink, Prompt],
  templateUrl: './section-heading.component.html',
  styleUrl: './section-heading.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeading {
  index = input.required<string>();
  command = input.required<string>();
  heading = input.required<string>();
  headingId = input.required<string>();
  link = input<string>();
  linkLabel = input<string>();
}
