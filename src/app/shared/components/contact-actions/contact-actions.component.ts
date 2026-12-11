import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { CopyEmail } from '../../directives/copy-email.directive';
import { Icon } from '../icon/icon.component';
import { SocialLink } from '../../data/portfolio.model';

@Component({
  selector: 'app-contact-actions',
  imports: [CopyEmail, Icon],
  templateUrl: './contact-actions.component.html',
  styleUrl: './contact-actions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactActions {
  email = input.required<string>();
  emailLabel = input.required<string>();
  socials = input.required<SocialLink[]>();
}
