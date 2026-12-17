import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UtsavasComponent } from './utsavas.component';

describe('UtsavasComponent', () => {
  let component: UtsavasComponent;
  let fixture: ComponentFixture<UtsavasComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UtsavasComponent]
    });
    fixture = TestBed.createComponent(UtsavasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
