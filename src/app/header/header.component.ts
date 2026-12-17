import { Component, OnDestroy, OnInit } from '@angular/core';
import { AppLanguage, LanguageService } from '../language.service';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css'],
    standalone: false
})
export class HeaderComponent implements OnInit, OnDestroy {
  readonly photos = [
    { src: 'assets/img1.jpg.jpeg', alt: 'Temple decorated with flower garlands' },
    { src: 'assets/img2.jpg.jpeg', alt: 'Temple shrine decorated for worship' },
    { src: 'assets/img3.jpg.jpeg', alt: 'Flower-adorned shrine' },
    { src: 'assets/img4.jpg.jpeg', alt: 'Temple deity decorated with flowers' },
    { src: 'assets/dattatreya_img.jpeg', alt: 'Dattatreya deity decorated with flowers' }
  ];

  activeSlide = 0;
  private carouselInterval: ReturnType<typeof setInterval> | undefined;

  constructor(readonly languageService: LanguageService) {}

  get currentLanguage(): AppLanguage {
    return this.languageService.currentLanguage;
  }

  changeLanguage(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.languageService.setLanguage(select.value as AppLanguage);
  }

  ngOnInit(): void {
    this.resumeCarousel();
  }

  ngOnDestroy(): void {
    this.pauseCarousel();
  }

  pauseCarousel(): void {
    if (this.carouselInterval !== undefined) {
      clearInterval(this.carouselInterval);
      this.carouselInterval = undefined;
    }
  }

  resumeCarousel(): void {
    if (this.carouselInterval !== undefined || this.prefersReducedMotion()) {
      return;
    }

    this.carouselInterval = setInterval(() => this.showNext(), 5000);
  }

  showNext(): void {
    this.activeSlide = (this.activeSlide + 1) % this.photos.length;
  }

  showPrevious(): void {
    this.activeSlide = (this.activeSlide - 1 + this.photos.length) % this.photos.length;
  }

  showSlide(index: number): void {
    this.activeSlide = index;
  }

  scrollToPage(): void {
    window.setTimeout(() => {
      const pageContent = document.getElementById('page-content');
      const behavior: ScrollBehavior = this.prefersReducedMotion() ? 'auto' : 'smooth';

      pageContent?.scrollIntoView({ behavior, block: 'start' });
    });
  }

  private prefersReducedMotion(): boolean {
    return typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}
