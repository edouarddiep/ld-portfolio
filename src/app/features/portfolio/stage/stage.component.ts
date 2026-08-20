import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { PROFILE } from '../../../core/data/profile.data';

@Component({
  selector: 'app-stage',
  templateUrl: './stage.component.html',
  styleUrl: './stage.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'stage' }
})
export class StageComponent {
  readonly profile = PROFILE;

  readonly nameLines = computed(() =>
    [PROFILE.firstName, PROFILE.lastName].map((line) => Array.from(line))
  );

  readonly fullName = `${PROFILE.firstName} ${PROFILE.lastName}`;

  charDelay(lineIndex: number, charIndex: number): number {
    return lineIndex * 7 + charIndex;
  }
}
