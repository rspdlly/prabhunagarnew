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
      audio.play().catch(() => {
        const playAudio = () => {
          audio.play();
          window.removeEventListener('click', playAudio);
          window.removeEventListener('keydown', playAudio);
        };
        window.addEventListener('click', playAudio);
        window.addEventListener('keydown', playAudio);
      });
    }
  }
}
