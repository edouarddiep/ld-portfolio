import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PROFILE } from '../../../core/data/profile.data';
import { ScrollStageService } from '../../../core/services/scroll-stage.service';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'masthead',
    '[class.is-lifted]': 'stage.lifted()'
  }
})
export class HeaderComponent {
  protected readonly theme = inject(ThemeService);
  protected readonly stage = inject(ScrollStageService);
  protected readonly profile = PROFILE;
}
