import { Component } from '@angular/core';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css'],
    standalone: false
})
export class HomeComponent {
  ngAfterViewInit() {
    const audio: HTMLAudioElement | null = document.getElementById('mahamantram') as HTMLAudioElement;
    if (audio) {
      void audio.play().catch(() => undefined);

      const enableSound = () => {
        audio.muted = false;
        void audio.play().catch(() => undefined);
        window.removeEventListener('pointerdown', enableSound);
        window.removeEventListener('keydown', enableSound);
      };

      window.addEventListener('pointerdown', enableSound, { once: true });
      window.addEventListener('keydown', enableSound, { once: true });
    }
  }
}
