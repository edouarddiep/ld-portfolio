import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CertificationIcon, HobbyIcon } from '../../../core/models/profile.model';

export type PictoName = HobbyIcon | CertificationIcon;

@Component({
  selector: 'app-picto',
  templateUrl: './picto.component.html',
  styleUrl: './picto.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'picto', '[attr.data-picto]': 'name()' }
})
export class PictoComponent {
  readonly name = input.required<PictoName>();
}
