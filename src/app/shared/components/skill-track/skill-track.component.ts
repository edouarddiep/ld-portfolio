import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SkillTrack } from '../../../core/models/profile.model';

@Component({
  selector: 'app-skill-track',
  templateUrl: './skill-track.component.html',
  styleUrl: './skill-track.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'track',
    '[style.--ratio]': 'ratio()'
  }
})
export class SkillTrackComponent {
  readonly track = input.required<SkillTrack>();
  readonly ratio = input.required<number>();
}
