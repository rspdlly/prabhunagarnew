import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';

import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HeaderComponent],
      imports: [CommonModule, RouterTestingModule]
    });
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the upcoming event announcement', () => {
    const announcement = fixture.nativeElement.querySelector('.announcement-strip');

    expect(announcement.textContent).toContain('మాణిక్ ప్రభు జయంతి ఉత్సవాలు');
    expect(announcement.textContent).toContain('20వ డిసెంబర్ నుండి 24వ డిసెంబర్ 2026 వరకు');
  });

  it('should scroll to page content after menu navigation', () => {
    const pageContent = document.createElement('div');
    pageContent.id = 'page-content';
    document.body.appendChild(pageContent);
    spyOn(pageContent, 'scrollIntoView');

    component.scrollToPage();

    return new Promise<void>((resolve) => {
      setTimeout(() => {
        expect(pageContent.scrollIntoView).toHaveBeenCalledWith({
          behavior: 'smooth',
          block: 'start'
        });
        pageContent.remove();
        resolve();
      });
    });
  });
});
