import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Language } from '../../../core/models/profile.model';

@Component({
  selector: 'app-language-ring',
  templateUrl: './language-ring.component.html',
  styleUrl: './language-ring.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'ring',
    '[style.--arc-target]': 'arcTarget()',
    '[style.--ring-delay]': 'delay() + "ms"'
  }
})
export class LanguageRingComponent {
  readonly language = input.required<Language>();
  readonly delay = input(0);

  // Offset de fin du trace, calcule ici pour rester un nombre brut cote CSS.
  readonly arcTarget = computed(() => Math.round((1 - this.language().ratio) * 1000) / 1000);
}
