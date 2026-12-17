import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AppLanguage = 'te' | 'en' | 'hi';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly storageKey = 'prabhunagar-language';
  private readonly languageSubject: BehaviorSubject<AppLanguage>;

  readonly language$;

  constructor() {
    const savedLanguage = this.getSavedLanguage();
    this.languageSubject = new BehaviorSubject<AppLanguage>(savedLanguage);
    this.language$ = this.languageSubject.asObservable();
    this.applyDocumentLanguage(savedLanguage);
  }

  get currentLanguage(): AppLanguage {
    return this.languageSubject.value;
  }

  setLanguage(language: AppLanguage): void {
    if (language === this.currentLanguage) {
      return;
    }

    localStorage.setItem(this.storageKey, language);
    this.languageSubject.next(language);
    this.applyDocumentLanguage(language);
  }

  private getSavedLanguage(): AppLanguage {
    const savedLanguage = localStorage.getItem(this.storageKey);
    return savedLanguage === 'en' || savedLanguage === 'hi' ? savedLanguage : 'te';
  }

  private applyDocumentLanguage(language: AppLanguage): void {
    document.documentElement.lang = language;
  }
}
