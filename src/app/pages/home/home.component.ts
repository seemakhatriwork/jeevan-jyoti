import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, PLATFORM_ID, ViewChild } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements AfterViewInit {
  @ViewChild('heroVideo', {static:true}) private readonly heroVideo!: ElementRef<HTMLVideoElement>;
  playing = false;

  constructor(@Inject(PLATFORM_ID) private readonly platformId: object, @Inject(DOCUMENT) private readonly document: Document) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId) && this.document.defaultView?.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      this.playFilm();
    }
  }

  toggleFilm(): void {
    if (this.heroVideo.nativeElement.paused) this.playFilm();
    else this.heroVideo.nativeElement.pause();
  }

  private playFilm(): void {
    const video = this.heroVideo.nativeElement;
    video.muted = true;
    void video.play().catch(() => {
      // Keep the poster and manual controls available if playback is blocked.
    });
  }
}
