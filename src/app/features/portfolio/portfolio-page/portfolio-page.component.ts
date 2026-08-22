import { ChangeDetectionStrategy, Component, afterNextRender, computed, inject } from '@angular/core';
import { ChapterSpyDirective } from '../../../core/directives/chapter-spy.directive';
import { RevealDirective } from '../../../core/directives/reveal.directive';
import {
  CERTIFICATES,
  CERTIFICATIONS,
  CHAPTERS,
  EDUCATION,
  EXPERIENCES,
  HIGHLIGHTS,
  HOBBIES,
  LANGUAGES,
  PROFILE,
  SOFT_SKILLS,
  SKILL_TRACKS,
  TOOL_FAMILIES
} from '../../../core/data/profile.data';
import { SkillTrack } from '../../../core/models/profile.model';
import { ScrollStageService } from '../../../core/services/scroll-stage.service';
import { LanguageRingComponent } from '../../../shared/components/language-ring/language-ring.component';
import { PictoComponent } from '../../../shared/components/picto/picto.component';
import { ScrollRailComponent } from '../../../shared/components/scroll-rail/scroll-rail.component';
import { SkillTrackComponent } from '../../../shared/components/skill-track/skill-track.component';
import { ChapterComponent } from '../chapter/chapter.component';
import { StageComponent } from '../stage/stage.component';

@Component({
  selector: 'app-portfolio-page',
  imports: [
    StageComponent,
    ChapterComponent,
    ScrollRailComponent,
    LanguageRingComponent,
    PictoComponent,
    SkillTrackComponent,
    RevealDirective,
    ChapterSpyDirective
  ],
  templateUrl: './portfolio-page.component.html',
  styleUrl: './portfolio-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PortfolioPageComponent {
  private readonly stage = inject(ScrollStageService);

  protected readonly profile = PROFILE;
  protected readonly chapters = CHAPTERS;
  protected readonly highlights = HIGHLIGHTS;
  protected readonly skillTracks = SKILL_TRACKS;
  protected readonly experiences = EXPERIENCES;
  protected readonly toolFamilies = TOOL_FAMILIES;
  protected readonly softSkills = SOFT_SKILLS;
  protected readonly education = EDUCATION;
  protected readonly certifications = CERTIFICATIONS;
  protected readonly languages = LANGUAGES;
  protected readonly certificates = CERTIFICATES;
  protected readonly hobbies = HOBBIES;

  protected readonly introWords = computed(() => PROFILE.intro.split(' '));
  protected readonly currentYear = new Date().getFullYear();

  private readonly longestTrack = Math.max(...SKILL_TRACKS.map((track) => track.years));

  constructor() {
    afterNextRender(() => this.stage.start());
  }

  protected ratioOf(track: SkillTrack): number {
    return track.years / this.longestTrack;
  }
}
