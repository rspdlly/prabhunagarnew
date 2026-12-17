import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponent } from './home.component';

declare const describe: (description: string, specDefinitions: () => void) => void;
declare const beforeEach: (callback: () => void) => void;
declare const it: (description: string, assertion: () => void) => void;
declare function expect<T>(actual: T): { toBeTruthy(): void };

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HomeComponent]
    });
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

